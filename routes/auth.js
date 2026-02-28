const express = require('express');
const router = express.Router();
const { User } = require('../models/Schemas');

// Login Route
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        // Find user
        const user = await User.findOne({ username });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        // Check password (In real app, use bcrypt)
        if (password !== user.password) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Return success (In real app, return JWT)
        res.json({ message: 'Login successful', user: { username: user.username, role: user.role } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Seed Admin (Run once or check on start)
router.post('/seed', async (req, res) => {
    try {
        const adminExists = await User.findOne({ username: 'bala@bksports' });
        if (adminExists) return res.status(400).json({ message: 'Admin already exists' });

        const newAdmin = new User({
            username: 'bala@bksports',
            password: 'balabarani@2025', // Storing plain text as requested temporarily, but usually hashed
            role: 'admin'
        });
        await newAdmin.save();
        res.json({ message: 'Admin seeded' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
