
const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    species: {
        type: String,
        required: true
    },
    breed: {
        type: String,
        default: "Unknown"
    },
    age: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
        default: "Other"
    },
    weight: {
        type: Number,
        default: 0
    },
    ownerName: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Pet", petSchema);
