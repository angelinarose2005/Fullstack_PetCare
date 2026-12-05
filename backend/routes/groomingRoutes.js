
const express = require("express");
const router = express.Router();

const Grooming = require("../models/Grooming");

// Add grooming record
router.post("/", async (req, res) => {
    try {
        const grooming = new Grooming(req.body);
        await grooming.save();

        res.status(201).json({
            message: "Grooming record added successfully!",
            grooming
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all grooming records
router.get("/", async (req, res) => {
    try {
        const groomings = await Grooming.find()
            .populate("pet", "name species");

        res.json(groomings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete grooming record
router.delete("/:id", async (req, res) => {
    try {
        const grooming = await Grooming.findByIdAndDelete(req.params.id);

        if (!grooming) {
            return res.status(404).json({ message: "Record not found" });
        }

        res.json({ message: "Grooming record deleted!" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
