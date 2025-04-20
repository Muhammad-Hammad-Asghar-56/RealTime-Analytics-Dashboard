const express = require('express');
const ChargingStation = require('../models/EVStations'); // Ensure correct path to your model
const router = express.Router();

// POST /api/chargingstations - Add a new charging station
router.post('/', async (req, res) => {
    const {
        name, location, geoCoordinates, distance_km, availability, details
    } = req.body;

    // Validate the required fields
    if (!name || !location || !geoCoordinates || !details || !details.charger_types || !details.number_of_ports) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    try {
        // Create a new charging station using the model
        const newChargingStation = new ChargingStation({
            name,
            location,
            geoCoordinates,
            distance_km: distance_km || null,  // Optional field
            availability,
            details,
        });

        // Save the new charging station to the database
        await newChargingStation.save();

        // Respond with the created charging station
        res.status(201).json({
            message: 'Charging station created successfully',
            chargingStation: newChargingStation
        });
    } catch (error) {
        // Handle any server errors
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// DELETE /api/chargingstations/:id - Delete a charging station by ID
router.delete('/:id', async (req, res) => {
    const { id } = req.params;

    try {
        // Find and delete the charging station by ID
        const chargingStation = await ChargingStation.findByIdAndDelete(id);

        if (!chargingStation) {
            return res.status(404).json({ message: 'Charging station not found' });
        }

        // Respond with success message and the deleted station
        res.status(200).json({
            message: 'Charging station deleted successfully',
            chargingStation
        });
    } catch (error) {
        // Handle any server errors
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// PUT /api/chargingstations/:id - Update a charging station by ID
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const updateData = req.body;

    try {
        // Find the charging station by ID and update it with the provided data
        const chargingStation = await ChargingStation.findByIdAndUpdate(id, updateData, { new: true });

        if (!chargingStation) {
            return res.status(404).json({ message: 'Charging station not found' });
        }

        // Respond with the updated charging station
        res.status(200).json({
            message: 'Charging station updated successfully',
            chargingStation
        });
    } catch (error) {
        // Handle any server errors
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});


router.get("/", async (req, res) => {
    try {
        // Fetch all charging stations from the database
        const allChargingStations = await ChargingStation.find();

        // Return the list of charging stations
        res.status(200).json(allChargingStations);
    } catch (error) {
        // If an error occurs, return a 500 error
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});
module.exports = router;
