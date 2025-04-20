const express = require('express');
const mongoose = require('mongoose');
const EVRoutes = require("./routes/EVStations");
const UserRoutes = require("./routes/UserRoutes");
const TransactionRoutes = require("./routes/Transaction");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON requests
app.use(express.json()); app.use(cors());

// Connect to MongoDB
const dbURI = 'mongodb://localhost:27017/Blockchain'; // Change this URL if your MongoDB is hosted remotely

mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('Error connecting to MongoDB', err);
    });

// Define a basic route
app.get('/', (req, res) => {
    res.send('Hello, Blockchain!');
});
app.use('/api/evstations', EVRoutes);
app.use('/api/users', UserRoutes);
app.use('/api/payment', TransactionRoutes);
// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
