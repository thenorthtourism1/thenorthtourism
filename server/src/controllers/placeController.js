const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Place = require('../models/Place');
// Escape special characters so user text cannot break the regex
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Read a query value as a trimmed string (empty string if missing)
const readQuery = (value) => (typeof value === 'string' ? value.trim() : '');

const getPlaces = async (req, res) => {
  try {
    await connectDB();
    const filter = { isActive: true };

    // region is another name for area (?region=Skardu works like ?area=Skardu)
    const area = readQuery(req.query.area) || readQuery(req.query.region);
    if (area) {
      filter.area = new RegExp(escapeRegex(area), 'i');
    }

    const category = readQuery(req.query.category);
    if (category) {
      filter.category = new RegExp(escapeRegex(category), 'i');
    }

    // search is another name for q (?search=hunza works like ?q=hunza)
    const text = readQuery(req.query.search) || readQuery(req.query.q);
    if (text) {
      const searchRegex = new RegExp(escapeRegex(text), 'i');
      filter.$or = [
        { name: searchRegex },
        { area: searchRegex },
        { category: searchRegex },
        { description: searchRegex }
      ];
    }

    const places = await Place.find(filter).sort({ createdAt: -1 });
    return res.status(200).json({ count: places.length, places });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch places', error: error.message });
  }
};

const getPlaceById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid place ID' });
    }

    const place = await Place.findById(req.params.id);
    if (!place) {
      return res.status(404).json({ message: 'Place not found' });
    }

    return res.status(200).json({ place });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch place', error: error.message });
  }
};

const createPlace = async (req, res) => {
  try {
    const {
      name,
      area,
      category,
      description,
      elevationMeters,
      bestSeason,
      safetyAdvisory,
      photos,
      coordinates
    } = req.body;

    if (!name || !area || !category) {
      return res.status(400).json({ message: 'Place name, area, and category are required' });
    }

    const place = await Place.create({
      name,
      area,
      category,
      description,
      elevationMeters,
      bestSeason,
      safetyAdvisory,
      photos,
      coordinates
    });

    return res.status(201).json({ place });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create place', error: error.message });
  }
};

module.exports = { getPlaces, getPlaceById, createPlace };