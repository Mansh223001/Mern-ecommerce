import express from "express";
import {addAddress, getAddressesByUserId, deleteAddress} from "../controllers/address.controller.js";

const router = express.Router();

// Route to save a new address
router.post("/add", addAddress);

// Route to get addresses by userId
router.get("/:userId", getAddressesByUserId);

// Route to delete address by id
router.delete("/:id", deleteAddress);

export default router;