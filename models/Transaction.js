const mongoose = require('mongoose');

// Define the schema for the transaction
const transactionSchema = new mongoose.Schema({
    kWh: {
        type: Number,
        required: true
    },
    bill: {
        type: Number,
        required: true
    },
    stationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ChargingStation',  // Referencing the ChargingStation model
        required: true
    },
    stationName: {
        type: String,
        required: true
    },
    truckId: {
        type: String,  // Assuming truckId is a string (adjust type as needed)
        required: true
    },
    date: {
        type: Date,
        default: Date.now  // Automatically set the date when the transaction is created
    }
});

// Create the model for the transaction
const Transaction = mongoose.model('Transaction', transactionSchema);

module.exports = Transaction;
