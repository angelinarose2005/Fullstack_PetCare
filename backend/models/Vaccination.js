
const mongoose = require("mongoose");

const vaccinationSchema = new mongoose.Schema({
    pet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Pet",
        required: true
    },
    vaccineName: {
        type: String,
        required: true
    },
    vaccinationDate: {
        type: Date,
        required: true
    },
    nextDueDate: {
        type: Date
    },
    veterinarian: {
        type: String,
        default: ""
    },
    notes: {
        type: String,
        default: ""
    }
}, { timestamps: true });

module.exports = mongoose.model("Vaccination", vaccinationSchema);
