const mongoose = require('mongoose');
const url = 'mongodb://localhost:27017/Project';  // Change to your MongoDB connection URL

const connectDB = async () => {
    try {
        await mongoose.connect(url);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);  // Exit the process with failure if DB connection fails
    }
};

module.exports = connectDB;

