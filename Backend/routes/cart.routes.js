import express from "express";
import {addItemToCart, removeItem, updateItemQuantity, getCartByUserId} from "../controllers/cartController.js";

const router = express.Router();

// Route to add item to cart
router.post("/add", addItemToCart);

// Route to remove item from cart
router.post("/remove", removeItem);

// Route to update item quantity
router.post("/update", updateItemQuantity);

// Route to get cart by userId
router.get("/:userId", getCartByUserId);

export default router;