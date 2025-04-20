const express = require('express');
const Transaction = require('../models/Transaction');  // Path to your model
const router = express.Router();

// POST /api/transactions - Add a new transaction
router.post('/', async (req, res) => {
    const { kWh, bill, stationId, stationName, truckId } = req.body;

    // Validate the required fields
    if (!kWh || !bill || !stationId || !stationName || !truckId) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    try {
        // Create a new transaction using the model
        const newTransaction = new Transaction({
            kWh,
            bill,
            stationId,
            stationName,
            truckId
        });

        // Save the new transaction to the database
        await newTransaction.save();

        // Respond with the created transaction
        res.status(201).json({
            message: 'Transaction created successfully',
            transaction: newTransaction
        });
    } catch (error) {
        // Handle any errors that may occur
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// GET /api/transactions - Fetch all transactions
router.get('/', async (req, res) => {
    try {
        // Fetch all transactions from the database
        const transactions = await Transaction.find()
            .populate('stationId', 'name')  // Populate the stationId to get station name
            .exec();

        // Respond with the list of transactions
        res.status(200).json(transactions);
    } catch (error) {
        // Handle any errors that may occur
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});


module.exports = router;
