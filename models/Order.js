const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        orderId: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        customerName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100
        },

        customerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true
        },

        productName: {
            type: String,
            required: true,
            trim: true
        },

        quantity: {
            type: Number,
            required: true,
            min: [1, "Quantity must be at least 1"],
            validate: {
                validator: Number.isInteger,
                message: "Quantity must be an integer"
            }
        },

        totalAmount: {
            type: Number,
            required: true,
            min: [0.01, "Invalid order amount"]
        },

        paymentMethod: {
            type: String,
            required: true,
            enum: [
                "UPI",
                "Credit Card",
                "Debit Card",
                "Cash on Delivery",
                "Net Banking"
            ]
        },

        orderStatus: {
            type: String,
            enum: [
                "Pending",
                "Confirmed",
                "Shipped",
                "Delivered",
                "Cancelled"
            ],
            default: "Pending"
        },

        deliveryCity: {
            type: String,
            required: true,
            trim: true
        },

        orderDate: {
            type: Date,
            default: Date.now
        }
    },
    {
        strict: "throw",
        timestamps: true
    }
);

module.exports = mongoose.model("Order", orderSchema);