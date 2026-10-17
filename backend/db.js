const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'local_db.json');

const INITIAL_DATA = {
  users: [
    {
      username: "superadmin@dcplayar.in",
      name: "Master Super Admin",
      password: "Admin@123",
      role: "superadmin",
      canUpload: true,
      subscription: "Studio Unlimited",
      tokens: 9999,
      freeViewsUsed: 0,
      watchHistory: [],
      favorites: [],
      reviews: [],
      createdAt: new Date().toISOString()
    },
    {
      username: "admin@dcplayar.in",
      name: "Studio Admin (Approved)",
      password: "Admin@123",
      role: "admin",
      canUpload: true,
      subscription: "Studio Unlimited",
      tokens: 500,
      freeViewsUsed: 0,
      watchHistory: [],
      favorites: [],
      reviews: [],
      createdAt: new Date().toISOString()
    },
    {
      username: "creator@dcplayar.in",
      name: "New Creator (Pending Approval)",
      password: "Admin@123",
      role: "admin",
      canUpload: false,
      subscription: "Studio Unlimited",
      tokens: 100,
      freeViewsUsed: 0,
      watchHistory: [],
      favorites: [],
      reviews: [],
      createdAt: new Date().toISOString()
    },
    {
      username: "user@dcplayar.in",
      name: "Real Streamer",
      password: "User@123",
      role: "viewer",
      canUpload: false,
      subscription: "Free Plan",
      tokens: 10,
      freeViewsUsed: 0,
      watchHistory: [],
      favorites: [],
      reviews: [],
      createdAt: new Date().toISOString()
    }
  ],
  movies: [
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
      creator: "admin@dcplayar.in",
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
      creator: "creator@dcplayar.in",
      genreName: "Drama"
    }
  ],
  ads: []
};

function readDb() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DATA, null, 2), 'utf-8');
      return INITIAL_DATA;
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading local_db.json, reinitializing:", err);
    fs.writeFileSync(DB_PATH, JSON.stringify(INITIAL_DATA, null, 2), 'utf-8');
    return INITIAL_DATA;
  }
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error("Error writing to local_db.json:", err);
  }
}

const db = {
  // Users
  getUserByUsername(username) {
    if (!username) return null;
    const data = readDb();
    return data.users.find(u => u.username.toLowerCase() === username.toLowerCase()) || null;
  },

  getAllUsers() {
    const data = readDb();
    const viewers = data.users.filter(u => u.role === 'viewer');
    const admins = data.users.filter(u => u.role === 'admin' || u.role === 'creator');
    const superadmins = data.users.filter(u => u.role === 'superadmin');
    return { viewers, admins, superadmins, all: data.users };
  },

  createUser(userData) {
    const data = readDb();
    const normalizedUsername = userData.username.toLowerCase();
    const existing = data.users.find(u => u.username.toLowerCase() === normalizedUsername);
    if (existing) {
      throw new Error('Email address is already registered');
    }

    const newUser = {
      username: normalizedUsername,
      name: userData.name || normalizedUsername.split('@')[0],
      password: userData.password,
      role: userData.role || 'viewer',
      canUpload: userData.role === 'superadmin' ? true : (userData.role === 'admin' ? false : false), // Admins require Superadmin authorization!
      subscription: (userData.role === 'admin' || userData.role === 'superadmin') ? 'Studio Unlimited' : (userData.subscription || 'Free Plan'),
      tokens: userData.role === 'viewer' ? 10 : 0,
      freeViewsUsed: 0,
      watchHistory: [],
      favorites: [],
      reviews: [],
      kidsMode: false,
      preferredLanguages: ['English', 'Hindi'],
      preferences: {
        genres: ['Action', 'Comedy', 'Drama'],
        actors: ['Ryan Reynolds', 'Emma Stone']
      },
      notifications: [
        {
          id: Date.now(),
          type: 'new_release',
          title: 'Welcome to DCPLAYAR',
          message: userData.role === 'viewer' 
            ? `Welcome ${normalizedUsername}! You have 10 coins for 1 ad-free view.`
            : `Welcome to the DCPLAYAR Studio Hub!`,
          time: 'Just now',
          read: false
        }
      ],
      createdAt: new Date().toISOString()
    };

    data.users.push(newUser);
    writeDb(data);
    return newUser;
  },

  updateUser(username, updateFields) {
    const data = readDb();
    const normalized = username.toLowerCase();
    const index = data.users.findIndex(u => u.username.toLowerCase() === normalized);
    if (index === -1) return null;

    data.users[index] = {
      ...data.users[index],
      ...updateFields
    };
    writeDb(data);
    return data.users[index];
  },

  setAdminUploadPermission(username, canUpload) {
    const data = readDb();
    const normalized = username.toLowerCase();
    const index = data.users.findIndex(u => u.username.toLowerCase() === normalized);
    if (index === -1) {
      throw new Error(`Admin user ${username} not found`);
    }

    data.users[index].canUpload = !!canUpload;
    writeDb(data);
    return data.users[index];
  },

  // Movies
  getMovies(query = {}) {
    const data = readDb();
    let movies = [...data.movies];
    if (query.status) {
      movies = movies.filter(m => m.status === query.status);
    }
    if (query.creator) {
      movies = movies.filter(m => m.creator?.toLowerCase() === query.creator.toLowerCase());
    }
    return movies;
  },

  createMovie(movieData) {
    const data = readDb();
    const newId = movieData.id || Date.now();
    const newMovie = {
      id: newId,
      title: movieData.title,
      genre_ids: movieData.genre_ids || [28],
      genreName: movieData.genreName || "Action",
      overview: movieData.overview || "",
      video_id: movieData.video_id || "",
      poster_path: movieData.poster_path || "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=300&auto=format&fit=crop",
      backdrop_path: movieData.backdrop_path || movieData.poster_path || "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&auto=format&fit=crop",
      vote_average: movieData.vote_average || 8.0,
      release_date: movieData.release_date || new Date().toISOString().split('T')[0],
      popularity: movieData.popularity || 20,
      views: movieData.views || 0,
      likes: movieData.likes || 0,
      status: movieData.status || "approved", // approved by default or pending
      creator: movieData.creator || "admin@dcplayar.in",
      createdAt: new Date().toISOString()
    };

    data.movies.unshift(newMovie);
    writeDb(data);
    return newMovie;
  },

  updateMovie(id, updateFields) {
    const data = readDb();
    const numId = Number(id);
    const index = data.movies.findIndex(m => m.id === numId);
    if (index === -1) return null;

    data.movies[index] = {
      ...data.movies[index],
      ...updateFields
    };
    writeDb(data);
    return data.movies[index];
  },

  deleteMovie(id) {
    const data = readDb();
    const numId = Number(id);
    const initialLen = data.movies.length;
    data.movies = data.movies.filter(m => m.id !== numId);
    if (data.movies.length !== initialLen) {
      writeDb(data);
      return true;
    }
    return false;
  },

  // Ads
  getAds(query = {}) {
    const data = readDb();
    return data.ads || [];
  },

  createAd(adData) {
    const data = readDb();
    const newAd = {
      id: Date.now().toString(),
      title: adData.title,
      videoUrl: adData.videoUrl,
      adType: adData.adType || 'both',
      brand: adData.brand || 'Sponsored',
      active: adData.active !== false,
      uploadedBy: adData.uploadedBy || 'admin',
      createdAt: new Date().toISOString()
    };
    if (!data.ads) data.ads = [];
    data.ads.unshift(newAd);
    writeDb(data);
    return newAd;
  },

  deleteAd(id) {
    const data = readDb();
    if (!data.ads) return false;
    data.ads = data.ads.filter(a => a.id !== id);
    writeDb(data);
    return true;
  },

  getStats() {
    const data = readDb();
    const totalUsers = data.users.length;
    const viewers = data.users.filter(u => u.role === 'viewer');
    const admins = data.users.filter(u => u.role === 'admin' || u.role === 'creator');
    const superadmins = data.users.filter(u => u.role === 'superadmin');
    const authorizedAdmins = admins.filter(a => a.canUpload);
    const pendingAdmins = admins.filter(a => !a.canUpload);
    const totalMovies = data.movies.length;
    const approvedMovies = data.movies.filter(m => m.status === 'approved').length;
    const pendingMovies = data.movies.filter(m => m.status === 'pending').length;

    return {
      totalUsers,
      viewerCount: viewers.length,
      adminCount: admins.length,
      superadminCount: superadmins.length,
      authorizedAdminsCount: authorizedAdmins.length,
      pendingAdminsCount: pendingAdmins.length,
      totalMovies,
      approvedMovies,
      pendingMovies
    };
  }
};

module.exports = db;
