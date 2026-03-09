const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, 'Please provide a password'],
        minlength: 6
    },
    role: {
        type: String,
        enum: ['admin', 'researcher', 'patient'],
        default: 'researcher'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Check if model already exists before creating
const User = mongoose.models.User || mongoose.model('User', userSchema);
module.exports = User;