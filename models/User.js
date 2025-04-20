// models/User.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define the schema for the user
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true, // Convert email to lowercase
        match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address'], // Regex for email validation
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
    }
});

// Middleware to hash the password before saving the user
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) {
        return next(); // Don't hash password if it's not modified
    }

    try {
        const salt = await bcrypt.genSalt(10); // Generate salt
        this.password = await bcrypt.hash(this.password, salt); // Hash the password
        next();
    } catch (error) {
        next(error);
    }
});

// Method to check if password matches during login
userSchema.methods.matchPassword = async function (password) {
    return await bcrypt.compare(password, this.password); // Compare hashed password
};

// Create the User model
const User = mongoose.model('User', userSchema);

module.exports = User;
