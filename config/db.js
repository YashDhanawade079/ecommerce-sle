const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(
            `mongodb://${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`,
            {
                user: process.env.DB_USER,
                pass: process.env.DB_PASSWORD,
                authSource: process.env.DB_NAME
            }
        );

        console.log("MongoDB Connected Successfully");
        console.log("Database:", connection.connection.name);

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;