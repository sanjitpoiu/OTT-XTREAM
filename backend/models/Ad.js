const mongoose = require('mongoose');

const AdSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  videoUrl: {
    type: String,
    required: true
  },
  adType: {
    type: String,
    enum: ['preroll', 'midroll', 'both'],
    default: 'both'
  },
  active: {
    type: Boolean,
    default: true
  },
  uploadedBy: {
    type: String,
    default: 'admin'
  },
  brand: {
    type: String,
    default: 'Sponsored'
  }
}, { timestamps: true });

module.exports = mongoose.model('Ad', AdSchema);
