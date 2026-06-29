import express from "express";
import {createProduct, getAllProducts, getProductById, updateProduct, deleteProduct} from "../controllers/product.controller.js";

const router = express.Router();

// Route to create a new product 
router.post("/add", createProduct);

// Route to get all products
router.get("/", getAllProducts);

// Get single product
router.get("/:id", getProductById);

// Route to update a product
router.put("/update/:id", updateProduct);

// Route to delete a product
router.delete("/delete/:id", deleteProduct);

export default router;