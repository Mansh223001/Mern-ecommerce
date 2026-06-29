import Cart from "../model/Cart.js";

// Add item to cart
export const addItemToCart = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({
                userId,
                items: [
                    {
                        productId,
                        quantity: 1
                    }
                ]
            });
        } else {

            const item = cart.items.find(
                i => i.productId.toString() === productId
            );

            if (item) {
                item.quantity++;
            } else {
                cart.items.push({
                    productId,
                    quantity: 1
                });
            }
        }

        await cart.save();

        res.json({
            message: "Item added to cart successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error
        });
    }
};
// Remove item from cart
export const removeItem = async (req, res) => {
    try {

        const { userId, productId } = req.body;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        cart.items = cart.items.filter(
            i => i.productId.toString() !== productId
        );

        await cart.save();

        res.json({
            message: "Item removed successfully",
            cart
        });

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error
        });

    }
};

// Update item quantity
export const updateItemQuantity = async (req, res) => {

    try {

        const { userId, productId, quantity } = req.body;

        if (quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be greater than 0"
            });
        }

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const item = cart.items.find(
            i => i.productId.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                message: "Item not found"
            });
        }

        item.quantity = quantity;

        await cart.save();

        res.json({
            message: "Quantity updated successfully",
            cart
        });

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error
        });

    }
};

// get cart by userId
export const getCartByUserId = async (req, res) => {

    try {

        const { userId } = req.params;

        const cart = await Cart.findOne({
            userId
        }).populate("items.productId");

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        res.json(cart);

    } catch (error) {

        res.status(500).json({
            message: "Server error",
            error
        });

    }

};