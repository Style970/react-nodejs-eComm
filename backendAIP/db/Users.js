const mongoose = require('mongoose');
const userSchema= new mongoose.Schema({
    name: {
      type: String,
  required: [true, 'Name is required.'], // Required validator with custom message
    trim: true, // Trims whitespace
    },
    email: {
      type: String,
  required: [true, 'Name is required.'], // Required validator with custom message
    trim: true, // Trims whitespace
    },
    password: {
      type: String,
    required: [true, 'Name is required.'], // Required validator with custom message
    trim: true, // Trims whitespace
    },
});
//ye user model hai
module.exports= mongoose.model('users', userSchema);