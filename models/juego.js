// models/Game.js
const mongoose = require('mongoose');

const GameSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true 
  },
  platform: {
    type: [String], 
    default: []
  },
  completed: {
    type: Boolean,
    default: false 
  },
  hoursPlayed: {
    type: Number,
    default: 0
  },
  coverImage: {
    type: String, 
    default: 'no-image.png'
  }
}, {
  timestamps: true 
});

module.exports = mongoose.model('Game', GameSchema);