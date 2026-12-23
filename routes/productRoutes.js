const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

// Authentication required for all routes
router.use(protect);

// Validate Product ID
router.param("id", (req, res, next, id) => {
    if (!mongoose.isObjectIdOrHexString(id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid product ID"
        });
    }
    next();
});

// 1. CREATE PRODUCT - Admin Only
router.post("/", authorize("admin"), async (req, res, next) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });
    } catch (error) {
        next(error);
    }
});

// 2. READ ALL PRODUCTS
router.get("/", async (req, res, next) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            success: true,
            count: products.length,
            products
        });
    } catch (error) {
        next(error);
    }
});

// 3. READ SINGLE PRODUCT
router.get("/:id", async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        next(error);
    }
});

// 4. UPDATE PRODUCT - Admin Only
router.put("/:id", authorize("admin"), async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        const allowedFields = [
            "name", "brand", "category",
            "price", "stock", "description"
        ];

        const fields = Object.keys(req.body || {});

        if (!fields.length ||
            fields.some(field => !allowedFields.includes(field))) {
            return res.status(400).json({
                success: false,
                message: "Invalid product fields"
            });
        }

        product.set(req.body);
        await product.save();

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product
        });
    } catch (error) {
        next(error);
    }
});

// 5. DELETE PRODUCT - Admin Only
router.delete("/:id", authorize("admin"), async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });
    } catch (error) {
        next(error);
    }
});

// Error Handling
router.use((error, req, res, next) => {
    if (["ValidationError", "StrictModeError", "CastError"]
        .includes(error.name)) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});

module.exports = router;