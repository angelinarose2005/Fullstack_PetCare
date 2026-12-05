
const express = require("express");
const router = express.Router();

const Pet = require("../models/pet");

console.log("PET ROUTES LOADED!");

// 1. Add a new pet
router.post("/", async (req, res) => {
    console.log("ADD PET ROUTE HIT!");

    try {
        const pet = new Pet(req.body);
        await pet.save();

        res.status(201).json({
            message: "Pet added successfully!",
            pet
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 2. Get all pets
router.get("/", async (req, res) => {
    try {
        const pets = await Pet.find();
        res.json(pets);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// 3. Update a pet
router.put("/:id", async (req, res) => {
    try {
        const pet = await Pet.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!pet) {
            return res.status(404).json({ message: "Pet not found" });
        }

        res.json({
            message: "Pet updated successfully!",
            pet
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 4. Delete a pet
router.delete("/:id", async (req, res) => {
    try {
        const pet = await Pet.findByIdAndDelete(req.params.id);

        if (!pet) {
            return res.status(404).json({ message: "Pet not found" });
        }

        res.json({ message: "Pet deleted successfully!" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
