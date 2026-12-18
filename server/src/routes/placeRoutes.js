const express = require('express');
const { getPlaces, getPlaceById, createPlace } = require('../controllers/placeController');
const authenticate = require('../middleware/authenticate');
const authorizeRole = require('../middleware/authorizeRole');

const router = express.Router();

router.get('/', getPlaces);
router.get('/:id', getPlaceById);
router.post('/', authenticate, authorizeRole('admin'), createPlace);

module.exports = router;