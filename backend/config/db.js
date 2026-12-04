

const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        console.log("Attempting MongoDB connection...");

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Connected Successfully!");

    } catch (error) {
        console.log("MongoDB Connection Failed!");
        console.error("Full Error:", error);

        if (error.reason) {
            console.dir(error.reason, { depth: 5 });
        }

        process.exit(1);
    }
};

module.exports = connectDB;
