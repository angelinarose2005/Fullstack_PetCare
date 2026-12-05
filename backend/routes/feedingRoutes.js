
const express = require("express");
const router = express.Router();

const Feeding = require("../models/Feeding");

// Add feeding record
router.post("/", async (req, res) => {
    try {
        const feeding = new Feeding(req.body);
        await feeding.save();

        res.status(201).json({
            message: "Feeding record added successfully!",
            feeding
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all feeding records
router.get("/", async (req, res) => {
    try {
        const feedings = await Feeding.find()
            .populate("pet", "name species");

        res.json(feedings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete feeding record
router.delete("/:id", async (req, res) => {
    try {
        const feeding = await Feeding.findByIdAndDelete(req.params.id);

        if (!feeding) {
            return res.status(404).json({ message: "Record not found" });
        }

        res.json({ message: "Feeding record deleted!" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
