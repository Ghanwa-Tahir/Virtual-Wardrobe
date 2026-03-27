const express = require('express');
const cors = require('cors'); // Import the CORS package
const connectDB = require('./db');
const userRoutes = require('./routes/userroutes');
require('dotenv').config();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all routes
app.use(cors());

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'project')));

// Database Connection
connectDB();

// Default Route
app.get('/', (req, res) => {
    res.send('Backend is running!');
});

// Serve the HTML form
app.get('/form', (req, res) => {
    const filePath = path.join(__dirname, '../../../project', 'Form.html');
    console.log(filePath); 
    res.sendFile(filePath);
});

// Register and Login Routes
app.use('/api/users', userRoutes);

app.get('/settings', (req, res) => {
    const filePath = path.join(__dirname, '../../../project', 'settings.html');
    res.sendFile(filePath);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
