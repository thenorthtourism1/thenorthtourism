const mongoose = require('mongoose');
const Hotel = require('../models/Hotel');

const getHotels = async (req, res) => {
  try {
    const filter = {};
    if (req.query.area && req.query.area.trim()) {
      filter.area = new RegExp(req.query.area.trim(), 'i');
    }

    const hotels = await Hotel.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ count: hotels.length, hotels });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch hotels', error: error.message });
  }
};

const getHotelById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid hotel ID' });
    }

    const hotel = await Hotel.findById(req.params.id);
    if (!hotel) {
      return res.status(404).json({ message: 'Hotel not found' });
    }

    return res.status(200).json({ hotel });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch hotel', error: error.message });
  }
};

const createHotel = async (req, res) => {
  try {
    const { name, area, priceRange, facilities, photos, contact } = req.body;
    if (!name || !area) {
      return res.status(400).json({ message: 'Hotel name and area are required' });
    }

    const hotel = await Hotel.create({
      name,
      area,
      priceRange,
      facilities,
      photos,
      contact
    });

    return res.status(201).json({ hotel });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create hotel', error: error.message });
  }
};

module.exports = { getHotels, getHotelById, createHotel };
