const express = require('express');
const router = express.Router();

// Your User Model
const User = require('../models/User');

// Registration Route
router.post('/register', async (req, res) => {
    const { userName, email, password } = req.body;

    // Validation logic for registration (check if user exists, etc.)
    const user = new User({ userName, email, password });
    await user.save();

    res.json({ message: 'User registered successfully!' });
});

// Login Route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // Validation logic for login (check if user exists and passwords match)
    const user = await User.findOne({ email });
    if (!user || user.password !== password) {
        return res.status(400).json({ message: 'Invalid credentials' });
    }

    res.json({ message: 'Login successful!' });
});

// Fetch user details route
router.get('/settings/:email', async (req, res) => {
    const { email } = req.params;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            userName: user.userName,
            email: user.email,
            message: 'User details fetched successfully!',
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router; // Export the routes correctly
