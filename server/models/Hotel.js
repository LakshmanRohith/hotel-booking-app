const mongoose = require('mongoose');

const HotelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    unique: true,
    trim: true,
    maxlength: [50, 'Name can not be more than 50 characters'],
  },
  location: {
    type: String,
    required: [true, 'Please add a location'],
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
  },
  amenities: {
    // Array of strings
    type: [String],
    required: true,
  },
  images: {
    // Array of image URLs
    type: [String],
    required: true,
  },
  // We will link each hotel to the admin who created it
  createdBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Hotel', HotelSchema);
