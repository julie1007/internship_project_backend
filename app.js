const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const authRoutes = require('./routes/authRoutes');
const bugRoutes = require('./routes/bugRoutes');
app.use('/api/auth', authRoutes);
app.use('/api/bugs', bugRoutes);

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Bug Tracking API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'An error occurred',
    error: err.message 
  });
});

module.exports = app;
