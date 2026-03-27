const User = require('../models/user'); // Assuming User model is defined

// Register User
const registerUser = async (req, res) => {
    try {
        const { userName, email, password } = req.body;

        // Check if the user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists. Please log in.' });
        }

        // Create a new user
        const newUser = new User({
            userName,   // Use 'username' instead of 'userName'
            email,
            password,             // You should hash the password before saving (using bcrypt)
        });

        await newUser.save();
        return res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        console.error('Error registering user:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find the user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User not found. Please register.' });
        }

        // Check if the password matches (you should hash the password in a real app)
        if (user.password !== password) {
            return res.status(400).json({ message: 'Incorrect password.' });
        }

        return res.status(200).json({ message: 'Login successful!' });
    } catch (error) {
        console.error('Error logging in user:', error);
        return res.status(500).json({ message: 'Server error' });
    }
};

module.exports = { registerUser, loginUser };
