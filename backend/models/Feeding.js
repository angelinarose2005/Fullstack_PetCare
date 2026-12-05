
const mongoose = require("mongoose");

const feedingSchema = new mongoose.Schema({
    pet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Pet",
        required: true
    },
    foodName: {
        type: String,
        required: true
    },
    quantity: {
        type: String,
        required: true
    },
    feedingTime: {
        type: Date,
        required: true,
        default: Date.now
    },
    notes: {
        type: String,
        default: ""
    }
}, { timestamps: true });

module.exports = mongoose.model("Feeding", feedingSchema);
