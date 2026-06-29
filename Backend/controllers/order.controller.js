import Order from "../model/Order.js";
import Product from "../model/Product.js";
import Cart from "../model/Cart.js";

export const placeOrder = async (req, res) => {
    try {

        const { userId, addressId } = req.body;

        // Get cart
        const cart = await Cart.findOne({ userId })
            .populate("items.productId");

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty"
            });
        }

        // Create order items
        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            price: item.productId.price
        }));

        // Calculate total
        const total = orderItems.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );

        // Deduct stock
        for (let item of cart.items) {

            await Product.findByIdAndUpdate(
                item.productId._id,
                {
                    $inc: {
                        stock: -item.quantity
                    }
                }
            );

        }

        // Create order
        const order = await Order.create({
            userId,
            addressId,
            items: orderItems,
            total,
            paymentMethod: "COD"
        });

        // Clear cart
        await Cart.findOneAndUpdate(
            { userId },
            { items: [] }
        );

        res.json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error",
            error
        });

    }
};