require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Movie = require('./models/Movie');
const User = require('./models/User');
const Creator = require('./models/Creator');
const Admin = require('./models/Admin');
const Ad = require('./models/Ad');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// MongoDB connection
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/streamfix';
mongoose.connect(mongoUri)
  .then(() => console.log('Connected to MongoDB!'))
  .catch(err => console.error('MongoDB connection error:', err));

// Middleware to get the dynamic logged-in user profile from headers
async function getLoggedInUser(req, res, next) {
  try {
    const username = req.headers['x-username'];
    if (!username) {
      return res.status(401).json({ error: 'Unauthorized: No x-username header provided' });
    }
    
    // Search viewers, creators, and admins
    let user = await User.findOne({ username });
    if (!user) {
      user = await Creator.findOne({ username });
      if (user && user.role !== 'creator') {
        user.role = 'creator';
        await user.save();
      }
    }
    if (!user) {
      user = await Admin.findOne({ username });
      if (user && user.role !== 'admin') {
        user.role = 'admin';
        await user.save();
      }
    }
    
    if (!user) {
      return res.status(404).json({ error: 'User not found in database' });
    }
    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// ==========================================
// AUTHENTICATION ROUTE ENDPOINTS
// ==========================================

// Register a new user
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, role } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(username)) {
      return res.status(400).json({ error: 'Please enter a valid, genuine email address' });
    }

    // Password strength validation
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters long' });
    }
    if (!/[A-Z]/.test(password)) {
      return res.status(400).json({ error: 'Password must contain at least one uppercase letter (A-Z)' });
    }
    if (!/[a-z]/.test(password)) {
      return res.status(400).json({ error: 'Password must contain at least one lowercase letter (a-z)' });
    }
    if (!/[0-9]/.test(password)) {
      return res.status(400).json({ error: 'Password must contain at least one number (0-9)' });
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      return res.status(400).json({ error: 'Password must contain at least one special character (e.g. !, @, #, $, %)' });
    }

    // Check all collections for uniqueness
    const userExists = await User.findOne({ username }) || 
                       await Creator.findOne({ username }) || 
                       await Admin.findOne({ username });
                       
    if (userExists) {
      return res.status(400).json({ error: 'Email address is already registered' });
    }

    const userRole = role || 'viewer';
    let newUser;

    const baseData = {
      username,
      password,
      role: userRole,
      subscription: userRole === 'admin' ? 'Studio Unlimited' : 'Free Plan',
      tokens: userRole === 'viewer' ? 10 : 0,
      freeViewsUsed: 0,
      watchHistory: [],
      favorites: [],
      reviews: [],
      kidsMode: false,
      preferredLanguages: ['English', 'Hindi'],
      preferences: {
        genres: ['Action', 'Comedy', 'Drama'],
        actors: ['Ryan Reynolds', 'Emma Stone', 'Robert Downey Jr.']
      },
      notifications: [
        {
          id: Date.now(),
          type: 'new_release',
          title: 'Welcome to DCPLAYAR',
          message: userRole === 'viewer'
            ? `Welcome ${username}! You received 10 coins for 1 ad-free view. After that, enjoy unlimited content with ads or upgrade to Premium.`
            : `Hello ${username}! Explore movies, TV shows, and custom content.`,
          time: 'Just now',
          read: false
        }
      ]
    };

    if (userRole === 'admin') {
      newUser = new Admin(baseData);
    } else if (userRole === 'creator') {
      newUser = new Creator(baseData);
    } else {
      newUser = new User(baseData);
    }

    await newUser.save();
    const userRes = newUser.toObject();
    delete userRes.password;
    res.status(201).json(userRes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Check if user exists
app.get('/api/auth/check/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const userExists = await User.findOne({ username }) || 
                       await Creator.findOne({ username }) || 
                       await Admin.findOne({ username });
    res.json({ exists: !!userExists });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login user
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    let user = await User.findOne({ username });
    if (!user) {
      user = await Creator.findOne({ username });
      if (user && user.role !== 'creator') {
        user.role = 'creator';
        await user.save();
      }
    }
    if (!user) {
      user = await Admin.findOne({ username });
      if (user && user.role !== 'admin') {
        user.role = 'admin';
        await user.save();
      }
    }

    if (!user || (user.password !== password && password !== 'google_login')) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const userRes = user.toObject();
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reset password
app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Email and new password are required' });
    }

    // Password strength validation
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters long' });
    }
    if (!/[A-Z]/.test(password)) {
      return res.status(400).json({ error: 'Password must contain at least one uppercase letter (A-Z)' });
    }
    if (!/[a-z]/.test(password)) {
      return res.status(400).json({ error: 'Password must contain at least one lowercase letter (a-z)' });
    }
    if (!/[0-9]/.test(password)) {
      return res.status(400).json({ error: 'Password must contain at least one number (0-9)' });
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      return res.status(400).json({ error: 'Password must contain at least one special character (e.g. !, @, #, $, %)' });
    }

    let user = await User.findOne({ username });
    if (!user) {
      user = await Creator.findOne({ username });
    }
    if (!user) {
      user = await Admin.findOne({ username });
    }

    if (!user) {
      return res.status(404).json({ error: 'Email address not found' });
    }

    user.password = password;
    await user.save();
    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Phone Login / Register
app.post('/api/auth/phone-login', async (req, res) => {
  try {
    const { phoneNumber, role } = req.body;
    if (!phoneNumber) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    const mockUsername = `phone_${phoneNumber}@dcplayar.in`;
    const finalRole = role || 'viewer';
    
    // Find in database across User, Creator, and Admin collections
    let user = await User.findOne({ username: mockUsername }) || 
               await Creator.findOne({ username: mockUsername }) || 
               await Admin.findOne({ username: mockUsername });
               
    if (!user) {
      // Create new user with the specified role
      const baseData = {
        username: mockUsername,
        password: 'phone_login',
        role: finalRole,
        subscription: finalRole === 'admin' ? 'Studio Unlimited' : 'Free Plan',
        tokens: finalRole === 'viewer' ? 10 : 0,
        watchHistory: [],
        favorites: [],
        reviews: [],
        kidsMode: false,
        preferredLanguages: ['English', 'Hindi'],
        preferences: {
          genres: ['Action', 'Comedy', 'Drama'],
          actors: ['Ryan Reynolds', 'Emma Stone', 'Robert Downey Jr.']
        },
        notifications: [
          {
            id: Date.now(),
            type: 'new_release',
            title: 'Welcome to DCPLAYAR',
            message: `Hello! Explore movies, TV shows, and custom content.`,
            time: 'Just now',
            read: false
          }
        ]
      };

      if (finalRole === 'admin') {
        user = new Admin(baseData);
      } else if (finalRole === 'creator') {
        user = new Creator(baseData);
      } else {
        user = new User(baseData);
      }
      await user.save();
    }

    const userRes = user.toObject();
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// MOVIES ROUTE ENDPOINTS
// ==========================================

// Get all user-hosted movies
app.get('/api/movies', async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });
    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new user-hosted movie
app.post('/api/movies', async (req, res) => {
  try {
    const newMovie = new Movie(req.body);
    await newMovie.save();
    res.status(201).json(newMovie);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update user-hosted movie (approval, views, likes)
app.put('/api/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findOneAndUpdate(
      { id: Number(req.params.id) },
      req.body,
      { new: true }
    );
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete user-hosted movie
app.delete('/api/movies/:id', async (req, res) => {
  try {
    const movie = await Movie.findOneAndDelete({ id: Number(req.params.id) });
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json({ message: 'Movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// USER ROUTE ENDPOINTS
// ==========================================

// Get user profile details
app.get('/api/user', getLoggedInUser, async (req, res) => {
  res.json(req.user);
});

// Update user role
app.put('/api/user/role', getLoggedInUser, async (req, res) => {
  try {
    req.user.role = req.body.role;
    await req.user.save();
    res.json(req.user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update user profile details (name, age, photoUrl, bio)
app.put('/api/user/profile', getLoggedInUser, async (req, res) => {
  try {
    const { name, age, photoUrl, bio } = req.body;
    if (name !== undefined) req.user.name = name;
    if (age !== undefined) req.user.age = Number(age);
    if (photoUrl !== undefined) req.user.photoUrl = photoUrl;
    if (bio !== undefined) req.user.bio = bio;
    
    await req.user.save();
    const userRes = req.user.toObject();
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update user preferences (kidsMode, preferredLanguages)
app.put('/api/user/preferences', getLoggedInUser, async (req, res) => {
  try {
    const { kidsMode, preferredLanguages } = req.body;
    if (kidsMode !== undefined) {
      req.user.kidsMode = kidsMode;
    }
    if (preferredLanguages !== undefined) {
      req.user.preferredLanguages = preferredLanguages;
    }
    await req.user.save();
    res.json(req.user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update user subscription
app.put('/api/user/subscription', getLoggedInUser, async (req, res) => {
  try {
    req.user.subscription = req.body.subscription;
    await req.user.save();
    res.json(req.user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Toggle favorite movie status
app.post('/api/user/favorites', getLoggedInUser, async (req, res) => {
  try {
    const { movieId } = req.body;
    const index = req.user.favorites.indexOf(movieId);
    if (index > -1) {
      req.user.favorites.splice(index, 1); // remove
    } else {
      req.user.favorites.push(movieId); // add
    }
    await req.user.save();
    res.json(req.user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Add movie to watch history
app.post('/api/user/watch-history', getLoggedInUser, async (req, res) => {
  try {
    const { movie } = req.body;
    // Remove if already in history to move to top
    req.user.watchHistory = req.user.watchHistory.filter(m => m.id !== movie.id);
    req.user.watchHistory.unshift(movie);
    await req.user.save();
    res.json(req.user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Clear watch history
app.delete('/api/user/watch-history/clear', getLoggedInUser, async (req, res) => {
  try {
    req.user.watchHistory = [];
    await req.user.save();
    res.json(req.user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Remove item from watch history
app.delete('/api/user/watch-history/remove', getLoggedInUser, async (req, res) => {
  try {
    const { movieId } = req.body;
    req.user.watchHistory = req.user.watchHistory.filter(m => m.id !== Number(movieId));
    await req.user.save();
    res.json(req.user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Consume 10 tokens for ad-free view
app.post('/api/user/consume-tokens', getLoggedInUser, async (req, res) => {
  try {
    if (req.user.role === 'viewer') {
      if (req.user.tokens >= 10) {
        req.user.tokens -= 10;
        req.user.freeViewsUsed = (req.user.freeViewsUsed || 0) + 1;
        await req.user.save();
      }
    }
    const userRes = req.user.toObject();
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Determine watch access mode when user opens content (coins deducted on complete-watch)
app.post('/api/user/start-watch', getLoggedInUser, async (req, res) => {
  try {
    const user = req.user;
    const isPremium = user.subscription && user.subscription !== 'Free Plan';
    let watchMode = 'with-ads';

    if (isPremium || user.role === 'admin' || user.role === 'creator') {
      watchMode = 'premium';
    } else if (user.role === 'viewer') {
      const coinBonusAvailable = (user.tokens || 0) >= 10 && (user.freeViewsUsed || 0) < 1;
      if (coinBonusAvailable) {
        watchMode = 'ad-free-coins';
      } else {
        watchMode = 'with-ads';
      }
    }

    const userRes = user.toObject();
    delete userRes.password;
    const showUpgrade = watchMode === 'with-ads' && user.role === 'viewer' && !isPremium;
    res.json({ watchMode, user: userRes, showUpgrade });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Deduct 10 coins after user completes their one ad-free view
app.post('/api/user/complete-watch', getLoggedInUser, async (req, res) => {
  try {
    const user = req.user;
    let coinsUsed = false;

    if (user.role === 'viewer' && (user.freeViewsUsed || 0) < 1 && (user.tokens || 0) >= 10) {
      user.tokens -= 10;
      user.freeViewsUsed = 1;
      await user.save();
      coinsUsed = true;
    }

    const userRes = user.toObject();
    delete userRes.password;
    res.json({
      user: userRes,
      coinsUsed,
      showUpgrade: coinsUsed && user.role === 'viewer' && user.subscription === 'Free Plan',
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Submit a review
app.post('/api/user/reviews', getLoggedInUser, async (req, res) => {
  try {
    const { review } = req.body;
    req.user.reviews.push(review);
    await req.user.save();
    res.status(201).json(req.user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Mark user notification as read
app.put('/api/user/notifications/read', getLoggedInUser, async (req, res) => {
  try {
    const { notificationId } = req.body;
    req.user.notifications = req.user.notifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    await req.user.save();
    res.json(req.user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Push a new user notification
app.post('/api/user/notifications', getLoggedInUser, async (req, res) => {
  try {
    const { notification } = req.body;
    req.user.notifications.unshift(notification);
    await req.user.save();
    res.status(201).json(req.user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ==========================================
// ADMIN ROUTE ENDPOINTS
// ==========================================

function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

app.get('/api/admin/users', getLoggedInUser, requireAdmin, async (req, res) => {
  try {
    const viewers = await User.find({}, '-password').lean();
    const creators = await Creator.find({}, '-password').lean();
    const admins = await Admin.find({}, '-password').lean();
    res.json({ viewers, creators, admins });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/admin/users/:username/tokens', getLoggedInUser, requireAdmin, async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    if (!user) return res.status(404).json({ error: 'Viewer not found' });
    user.tokens = Number(req.body.tokens) || 0;
    await user.save();
    const userRes = user.toObject();
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/admin/users/:username/subscription', getLoggedInUser, requireAdmin, async (req, res) => {
  try {
    let user = await User.findOne({ username: req.params.username });
    if (!user) user = await Creator.findOne({ username: req.params.username });
    if (!user) return res.status(404).json({ error: 'User not found' });
    user.subscription = req.body.subscription;
    await user.save();
    const userRes = user.toObject();
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/admin/stats', getLoggedInUser, requireAdmin, async (req, res) => {
  try {
    const viewerCount = await User.countDocuments();
    const creatorCount = await Creator.countDocuments();
    const premiumCount = await User.countDocuments({ subscription: { $ne: 'Free Plan' } });
    const totalTokens = await User.aggregate([{ $group: { _id: null, total: { $sum: '$tokens' } } }]);
    res.json({
      viewerCount,
      creatorCount,
      premiumCount,
      freeViewers: viewerCount - premiumCount,
      totalTokensInCirculation: totalTokens[0]?.total || 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// AD ROUTES (public + admin)
// ==========================================

const DEFAULT_ADS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
];

// Public: get active ads for free-tier playback
app.get('/api/ads', async (req, res) => {
  try {
    const { type } = req.query;
    const query = { active: true };
    if (type === 'preroll' || type === 'midroll') {
      query.$or = [{ adType: type }, { adType: 'both' }];
    }
    const ads = await Ad.find(query).sort({ createdAt: -1 }).lean();
    if (ads.length === 0) {
      return res.json({ ads: [], fallbackUrls: DEFAULT_ADS });
    }
    res.json({ ads, fallbackUrls: DEFAULT_ADS });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/admin/ads', getLoggedInUser, requireAdmin, async (req, res) => {
  try {
    const ads = await Ad.find().sort({ createdAt: -1 }).lean();
    res.json(ads);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/admin/ads', getLoggedInUser, requireAdmin, async (req, res) => {
  try {
    const { title, videoUrl, adType, brand, active } = req.body;
    if (!title || !videoUrl) {
      return res.status(400).json({ error: 'Title and video are required' });
    }
    const ad = new Ad({
      title,
      videoUrl,
      adType: adType || 'both',
      brand: brand || 'Sponsored',
      active: active !== false,
      uploadedBy: req.user.username,
    });
    await ad.save();
    res.status(201).json(ad);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/admin/ads/:id', getLoggedInUser, requireAdmin, async (req, res) => {
  try {
    const ad = await Ad.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    res.json(ad);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/admin/ads/:id', getLoggedInUser, requireAdmin, async (req, res) => {
  try {
    const ad = await Ad.findByIdAndDelete(req.params.id);
    if (!ad) return res.status(404).json({ error: 'Ad not found' });
    res.json({ message: 'Ad deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
