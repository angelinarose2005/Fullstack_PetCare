
const express = require("express");
const router = express.Router();

const VetVisit = require("../models/VetVisit");

// Add veterinary visit
router.post("/", async (req, res) => {
    try {
        const visit = new VetVisit(req.body);
        await visit.save();

        res.status(201).json({
            message: "Vet visit added successfully!",
            visit
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all veterinary visits
router.get("/", async (req, res) => {
    try {
        const visits = await VetVisit.find()
            .populate("pet", "name species");

        res.json(visits);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete veterinary visit
router.delete("/:id", async (req, res) => {
    try {
        await VetVisit.findByIdAndDelete(req.params.id);

        res.json({ message: "Vet visit deleted successfully!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
