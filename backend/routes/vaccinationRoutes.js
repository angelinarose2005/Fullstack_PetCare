
const express = require("express");
const router = express.Router();

const Vaccination = require("../models/Vaccination");

// Add vaccination record
router.post("/", async (req, res) => {
    try {
        const vaccination = new Vaccination(req.body);
        await vaccination.save();

        res.status(201).json({
            message: "Vaccination record added successfully!",
            vaccination
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all vaccination records
router.get("/", async (req, res) => {
    try {
        const vaccinations = await Vaccination.find()
            .populate("pet", "name species");

        res.json(vaccinations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete vaccination record
router.delete("/:id", async (req, res) => {
    try {
        const vaccination = await Vaccination.findByIdAndDelete(req.params.id);

        if (!vaccination) {
            return res.status(404).json({ message: "Record not found" });
        }

        res.json({ message: "Vaccination record deleted!" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
