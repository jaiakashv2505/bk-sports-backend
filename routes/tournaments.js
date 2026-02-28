const express = require('express');
const router = express.Router();
const { Tournament } = require('../models/Schemas');

// Get all tournaments
router.get('/', async (req, res) => {
    try {
        const tournaments = await Tournament.find().sort({ date: 1 });
        res.json(tournaments);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create tournament
router.post('/', async (req, res) => {
    // Add auth middleware check here later
    const tournament = new Tournament(req.body);
    try {
        const newTournament = await tournament.save();
        res.status(201).json(newTournament);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Update tournament
router.put('/:id', async (req, res) => {
    try {
        const updatedTournament = await Tournament.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedTournament);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete tournament
router.delete('/:id', async (req, res) => {
    try {
        await Tournament.findByIdAndDelete(req.params.id);
        res.json({ message: 'Tournament deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
