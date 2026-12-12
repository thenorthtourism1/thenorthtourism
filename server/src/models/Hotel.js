const mongoose = require('mongoose');

const hotelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    area: { type: String, required: true, trim: true },
    priceRange: {
      min: { type: Number },
      max: { type: Number },
      currency: { type: String, default: 'PKR' }
    },
    facilities: [{ type: String, trim: true }],
    photos: [{ type: String, trim: true }],
    contact: {
      phone: { type: String, trim: true },
      email: { type: String, trim: true },
      whatsapp: { type: String, trim: true }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hotel', hotelSchema);
