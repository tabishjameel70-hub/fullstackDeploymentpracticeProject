const mongoose = require('mongoose');
const userModel = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Email address is required'],
        unique: true,
        lowercase: true, // Automatically converts email to lowercase
        trim: true,      // Removes accidental leading/trailing spaces
        match: [
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            'Please enter a valid email address'
        ]
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minLength: 6
    },
    name: {
        type: String,
        required: true,
    }
})
module.exports = mongoose.model('User', userModel)