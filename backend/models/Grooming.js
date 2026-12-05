
const mongoose = require("mongoose");

const groomingSchema = new mongoose.Schema({
    pet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Pet",
        required: true
    },
    service: {
        type: String,
        required: true
    },
    groomingDate: {
        type: Date,
        required: true
    },
    nextGroomingDate: {
        type: Date
    },
    cost: {
        type: Number,
        default: 0
    },
    notes: {
        type: String,
        default: ""
    }
}, { timestamps: true });

module.exports = mongoose.model("Grooming", groomingSchema);
