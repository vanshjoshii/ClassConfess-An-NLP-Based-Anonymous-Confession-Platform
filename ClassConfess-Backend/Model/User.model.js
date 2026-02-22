// models/User.js
const mongoose = require('mongoose');

// Step 1: Define the schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  gender: {
    type: String,
    enum: ['Male','Female','Other'],
    required: true
  },
  password: {
    type: String,
    required: true,
  },
  pseudoUsername: {
    type: String,
    required: false,
    unique: true,
    index: true
  }
 
},{
    timestamps: true,
});

const User = mongoose.model('Users', userSchema);

module.exports = User;
