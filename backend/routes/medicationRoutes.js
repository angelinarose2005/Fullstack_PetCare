
const express = require("express");
const router = express.Router();

const Medication = require("../models/Medication");

// Add medication
router.post("/", async (req, res) => {
    try {
        const medication = new Medication(req.body);
        await medication.save();

        res.status(201).json({
            message: "Medication added successfully!",
            medication
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all medications
router.get("/", async (req, res) => {
    try {
        const medications = await Medication.find()
            .populate("pet", "name species");

        res.json(medications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete medication
router.delete("/:id", async (req, res) => {
    try {
        await Medication.findByIdAndDelete(req.params.id);
        res.json({ message: "Medication deleted successfully!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
