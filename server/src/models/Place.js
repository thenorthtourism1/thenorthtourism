const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    area: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    elevationMeters: { type: Number },
    bestSeason: { type: String, trim: true },
    safetyAdvisory: { type: String, trim: true },
    photos: [{ type: String, trim: true }],
    coordinates: {
      lat: { type: Number },
      lng: { type: Number }
    },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Place', placeSchema);