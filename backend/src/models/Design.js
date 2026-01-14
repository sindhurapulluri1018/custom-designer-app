const mongoose = require('mongoose');

const designSchema = new mongoose.Schema({
  fabric: {
    type: String,
    required: [true, 'Fabric color required'],
    trim: true
  },
  measurements: {
    bust: { type: Number, required: true, min: 30, max: 60 },
    waist: { type: Number, required: true, min: 24, max: 50 },
    hips: { type: Number, required: true, min: 30, max: 60 }
  },
  price: {
    type: Number,
    required: true,
    min: 500,
    max: 10000
  },
  neckStyle: {
    type: String,
    enum: ['round', 'v-neck', 'boat', 'square'],
    default: 'round'
  },
  sleeveStyle: {
    type: String,
    enum: ['sleeveless', 'short', 'three-quarter', 'full'],
    default: 'short'
  },
  userId: {
    type: String,
    default: 'guest'
  }
}, {
  timestamps: true  // Auto createdAt/updatedAt
});

module.exports = mongoose.model('Design', designSchema);
