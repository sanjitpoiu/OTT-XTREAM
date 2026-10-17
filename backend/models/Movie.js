const mongoose = require('mongoose');

const MovieSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  title: {
    type: String,
    required: true
  },
  genre_ids: [Number],
  overview: {
    type: String,
    required: true
  },
  video_id: {
    type: String,
    required: true
  },
  isLocal: {
    type: Boolean,
    default: false
  },
  poster_path: {
    type: String,
    default: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=300&auto=format&fit=crop'
  },
  backdrop_path: {
    type: String,
    default: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1200&auto=format&fit=crop'
  },
  vote_average: {
    type: Number,
    default: 8.0
  },
  release_date: {
    type: String,
    default: () => new Date().toISOString().split('T')[0]
  },
  popularity: {
    type: Number,
    default: 10
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  creator: {
    type: String,
    default: 'Sanjit Kumar Sharma'
  },
  genreName: {
    type: String,
    default: 'Action'
  }
}, { timestamps: true });

module.exports = mongoose.model('Movie', MovieSchema);
