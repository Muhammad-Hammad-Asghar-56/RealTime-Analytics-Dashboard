const mongoose = require('mongoose');

// Define the schema for the charging station's location
const locationSchema = new mongoose.Schema({
    address: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    zip_code: {
        type: String,
        required: true
    }
});

// Define the schema for geo coordinates
const geoCoordinatesSchema = new mongoose.Schema({
    lat: {
        type: Number,
        required: true
    },
    lng: {
        type: Number,
        required: true
    }
});

// Define the schema for pricing
const pricingSchema = new mongoose.Schema({
    per_kWh: {
        type: Number,
        required: true
    },
    time_based: {
        type: String,
        required: true
    }
});

// Define the schema for the details section
const detailsSchema = new mongoose.Schema({
    charger_types: {
        type: [String], // Array of strings
        required: true
    },
    number_of_ports: {
        type: Number,
        required: true
    },
    charging_speed_kW: {
        type: Number,
        required: true
    },
    pricing: pricingSchema, // Reference the pricing schema
    operating_hours: {
        type: String,
        required: true
    },
    amenities: {
        type: [String], // Array of strings
        required: true
    }
});

// Define the main Charging Station schema
const chargingStationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    location: locationSchema, // Embedding the location schema
    geoCoordinates: geoCoordinatesSchema, // Embedding the geoCoordinates schema
    distance_km: {
        type: Number,
        required: false, // Make this field optional
        default: null
    },
    availability: {
        type: Boolean,
        default: true
    },
    details: detailsSchema, // Embedding the details schema
});

// Create the ChargingStation model
const ChargingStation = mongoose.model('ChargingStation', chargingStationSchema);

module.exports = ChargingStation;
