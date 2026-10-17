const mongoose = require('mongoose');

const CreatorSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    default: ''
  },
  age: {
    type: Number,
    default: 18
  },
  photoUrl: {
    type: String,
    default: ''
  },
  bio: {
    type: String,
    default: ''
  },
  password: {
    type: String,
    required: true,
    default: 'password'
  },
  role: {
    type: String,
    enum: ['viewer', 'creator', 'admin'],
    default: 'creator'
  },
  subscription: {
    type: String,
    enum: ['Free Plan', 'Creator Pro', 'Studio Unlimited'],
    default: 'Creator Pro'
  },
  watchHistory: {
    type: Array,
    default: []
  },
  favorites: {
    type: Array,
    default: []
  },
  reviews: {
    type: Array,
    default: []
  },
  preferences: {
    genres: {
      type: [String],
      default: ['Action', 'Comedy', 'Drama']
    },
    actors: {
      type: [String],
      default: ['Ryan Reynolds', 'Emma Stone', 'Robert Downey Jr.']
    }
  },
  kidsMode: {
    type: Boolean,
    default: false
  },
  preferredLanguages: {
    type: [String],
    default: ['English', 'Hindi']
  },
  notifications: [{
    id: {
      type: Number,
      required: true
    },
    type: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    time: {
      type: String,
      required: true
    },
    read: {
      type: Boolean,
      default: false
    }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Creator', CreatorSchema);
