const mongoose = require('mongoose');

// User Schema for MongoDB
const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: true,
        minlength: 4,
        maxlength: 15,
        match: /^[a-zA-Z]+$/,  // Only letters
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,  // Email format validation
    },
    password: {
        type: String,
        required: true,
        minlength: 6,  // Minimum password length
    },
});

module.exports = mongoose.model('User', userSchema);
