import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    addressId: {
        fullName: String,
        phone: String,
        addressLine: String,
        city: String,
        state: String,
        pincode: String,
    },
    items: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "Product"
        },
        quantity: Number,
        price: Number
    }],
    total: Number,
    paymentMethod: {
        type: String,
        default: "COD"
    },

    status: {
        type: String,
        default: "PENDING"
    }
}, {
    timestamps: true
})

export default mongoose.model("Order", OrderSchema);