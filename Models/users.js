const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
        required: true
    },
    hasAdminAccess: {
        type: boolean,
        default: false
    },
    role: {
        type: String,
        enum: ['admin', 'storeKeeper', 'salesRep', 'superAdmin'], // define the roles 
        default: 'user'
    },
    phone: {
        type: String,
        required: true
    },
      // Automatically adds createdAt and updatedAt fields
},
    {timestamps: true}
);

//create model from schema
const User = mongoose.model('User', userSchema);

module.exports = User;
