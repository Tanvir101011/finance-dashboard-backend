const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');

// Load environment variables
dotenv.config();

// Connect to MongoDB Atlas
connectDB();

// Initialize Express
const app = express();

// Middleware to parse JSON data
app.use(express.json());

// Main Routes
app.use('/api/transactions', require('./src/routes/transactionRoutes'));

// Basic health check route
app.get('/', (req, res) => {
    res.send('Finance API is running...');
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});