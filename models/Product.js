const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required"],
            trim: true,
            minlength: 3,
            maxlength: 100
        },

        brand: {
            type: String,
            required: [true, "Brand is required"],
            trim: true
        },

        category: {
            type: String,
            required: true,
            enum: [
                "Electronics",
                "Clothing",
                "Footwear",
                "Accessories",
                "Beauty",
                "Home & Kitchen",
                "Sports"
            ]
        },

        price: {
            type: Number,
            required: [true, "Price is required"],
            min: [0.01, "Price must be greater than zero"]
        },

        stock: {
            type: Number,
            required: true,
            min: [0, "Stock cannot be negative"],
            validate: {
                validator: Number.isInteger,
                message: "Stock must be an integer"
            }
        },

        description: {
            type: String,
            trim: true,
            maxlength: 500
        }
    },
    {
        strict: "throw",
        timestamps: true
    }
);

module.exports = mongoose.model("Product", productSchema);