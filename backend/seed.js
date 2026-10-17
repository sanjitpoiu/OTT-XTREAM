require('dotenv').config();
const mongoose = require('mongoose');
const Movie = require('./models/Movie');
const User = require('./models/User');
const Creator = require('./models/Creator');
const Admin = require('./models/Admin');

const initialMovies = [
  {
    id: 1001,
    title: "The Creator's Spark",
    genre_ids: [28],
    overview: "A short cinematic journey through the mind of digital artists in the 21st century.",
    video_id: "LDU_Txk0EPY",
    poster_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=300&auto=format&fit=crop",
    backdrop_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&auto=format&fit=crop",
    vote_average: 8.5,
    release_date: "2026-06-15",
    popularity: 45,
    views: 124,
    likes: 32,
    status: "approved",
    creator: "creator",
    genreName: "Action"
  },
  {
    id: 1002,
    title: "Obsidian Nights",
    genre_ids: [18],
    overview: "In a world of perpetual dark mode, one developer seeks the ultimate color theme.",
    video_id: "dQw4w9WgXcQ",
    poster_path: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=300&auto=format&fit=crop",
    backdrop_path: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=1200&auto=format&fit=crop",
    vote_average: 7.9,
    release_date: "2026-06-20",
    popularity: 12,
    views: 45,
    likes: 12,
    status: "pending",
    creator: "creator",
    genreName: "Drama"
  }
];

const initialUsers = [
  {
    username: "sanjit",
    password: "password",
    role: "viewer",
    subscription: "Free Plan",
    watchHistory: [],
    favorites: [],
    reviews: [],
    preferences: {
      genres: ['Action', 'Comedy', 'Drama'],
      actors: ['Ryan Reynolds', 'Emma Stone', 'Robert Downey Jr.']
    },
    notifications: [
      {
        id: 1,
        type: 'new_release',
        title: 'New Season Available',
        message: 'Stranger Things Season 5 is now streaming!',
        time: '2 hours ago',
        read: false
      },
      {
        id: 2,
        type: 'recommendation',
        title: 'Perfect Match',
        message: 'Based on your viewing history, you might love "The Witcher"',
        time: '1 day ago',
        read: false
      }
    ]
  },
  {
    username: "creator",
    password: "password",
    role: "creator",
    subscription: "Creator Pro",
    watchHistory: [],
    favorites: [],
    reviews: [],
    preferences: {
      genres: ['Action', 'Sci-Fi'],
      actors: ['Robert Downey Jr.']
    },
    notifications: [
      {
        id: 3,
        type: 'new_release',
        title: 'Creator Dashboard Active',
        message: 'You have Creator Pro access. Start hosting videos!',
        time: 'Just now',
        read: false
      }
    ]
  },
  {
    username: "admin",
    password: "password",
    role: "admin",
    subscription: "Studio Unlimited",
    watchHistory: [],
    favorites: [],
    reviews: [],
    preferences: {
      genres: ['Drama', 'Thriller'],
      actors: ['Ryan Reynolds']
    },
    notifications: [
      {
        id: 4,
        type: 'reminder',
        title: 'System Admin Panel',
        message: 'Review pending content uploads in the moderation queue.',
        time: 'Just now',
        read: false
      }
    ]
  }
];

async function seed() {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/streamfix';
    console.log('Connecting to MongoDB at:', mongoUri);
    await mongoose.connect(mongoUri);
    console.log('Connected successfully!');

    // Clear collections
    await Movie.deleteMany({});
    console.log('Cleared Movies collection.');
    await User.deleteMany({});
    console.log('Cleared Users collection.');
    await Creator.deleteMany({});
    console.log('Cleared Creators collection.');
    await Admin.deleteMany({});
    console.log('Cleared Admins collection.');

    // Seed Movies
    await Movie.insertMany(initialMovies);
    console.log('Seeded initial user-hosted movies.');

    // Seed Users by Role
    const viewers = initialUsers.filter(u => u.role === 'viewer');
    const creators = initialUsers.filter(u => u.role === 'creator');
    const admins = initialUsers.filter(u => u.role === 'admin');

    if (viewers.length > 0) await User.insertMany(viewers);
    if (creators.length > 0) await Creator.insertMany(creators);
    if (admins.length > 0) await Admin.insertMany(admins);

    console.log('Seeded default role-based user profiles into separate collections.');

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error during seeding:', error);
    process.exit(1);
  }
}

seed();
