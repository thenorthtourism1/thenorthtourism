const express = require('express');
const authRoutes = require('./authRoutes');
const hotelRoutes = require('./hotelRoutes');
const placeRoutes = require('./placeRoutes');

const router = express.Router();

router.get('/health', (req, res) => res.json({ ok: true }));
router.use('/auth', authRoutes);
router.use('/hotels', hotelRoutes);
router.use('/places', placeRoutes);

module.exports = router;