
const mongoose = require("mongoose");

const vetVisitSchema = new mongoose.Schema({
    pet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Pet",
        required: true
    },
    vetName: {
        type: String,
        required: true
    },
    visitDate: {
        type: Date,
        required: true
    },
    reason: {
        type: String,
        required: true
    },
    treatment: {
        type: String,
        default: ""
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

module.exports = mongoose.model("VetVisit", vetVisitSchema);
