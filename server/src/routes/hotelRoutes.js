const express = require('express');
const { getHotels, getHotelById, createHotel } = require('../controllers/hotelController');
const authenticate = require('../middleware/authenticate');
const authorizeRole = require('../middleware/authorizeRole');

const router = express.Router();

router.get('/', getHotels);
router.get('/:id', getHotelById);
router.post('/', authenticate, authorizeRole('hotel_partner', 'admin'), createHotel);

module.exports = router;
