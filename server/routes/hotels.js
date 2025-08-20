const express = require('express');
const {
  getHotels,
  getHotel,
  createHotel,
  updateHotel,
  deleteHotel,
} = require('../controllers/hotels');

// Include middleware
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.route('/').get(getHotels);
router.route('/:id').get(getHotel);

// Protected admin routes
router.route('/').post(protect, authorize('admin'), createHotel);
router.route('/:id').put(protect, authorize('admin'), updateHotel);
router.route('/:id').delete(protect, authorize('admin'), deleteHotel);

module.exports = router;