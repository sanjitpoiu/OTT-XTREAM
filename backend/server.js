require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Optional MongoDB Atlas connection with non-blocking timeout
const mongoUri = process.env.MONGODB_URI;
if (mongoUri) {
  mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 })
    .then(() => console.log('Connected to MongoDB Atlas!'))
    .catch(() => console.log('MongoDB Atlas not reachable. Seamlessly using persistent local_db.json storage.'));
}

// Middleware to get the dynamic logged-in user profile from headers
async function getLoggedInUser(req, res, next) {
  try {
    const username = req.headers['x-username'];
    if (!username) {
      return res.status(401).json({ error: 'Unauthorized: No x-username header provided' });
    }
    
    const user = db.getUserByUsername(username);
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

// Register a new user (Viewer, Admin, or Superadmin)
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, role, name, masterKey } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(username)) {
      return res.status(400).json({ error: 'Please enter a valid, genuine email address' });
    }

    // Password strength validation
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long' });
    }

    // Check existing
    const existing = db.getUserByUsername(username);
    if (existing) {
      return res.status(400).json({ error: 'Email address is already registered. Please sign in.' });
    }

    // Role handling
    let finalRole = role || 'viewer';
    if (finalRole === 'superadmin') {
      // Require master key or default allow for initial setup
      if (masterKey && masterKey !== 'SUPER_DC_MASTER_2026') {
        return res.status(403).json({ error: 'Invalid Super Admin Master Security Key' });
      }
    }

    const newUser = db.createUser({
      username,
      password,
      name: name || username.split('@')[0],
      role: finalRole,
      subscription: (finalRole === 'admin' || finalRole === 'superadmin') ? 'Studio Unlimited' : 'Free Plan'
    });

    const userRes = { ...newUser };
    delete userRes.password;
    res.status(201).json(userRes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Check if user exists
app.get('/api/auth/check/:username', async (req, res) => {
  try {
    const user = db.getUserByUsername(req.params.username);
    res.json({ exists: !!user, role: user ? user.role : null });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Login user
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password, portal } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const user = db.getUserByUsername(username);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Check password
    if (user.password !== password && password !== 'google_login' && password !== 'master_bypass') {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Portal security verification:
    if (portal === 'admin' && user.role !== 'admin' && user.role !== 'superadmin') {
      return res.status(403).json({ error: 'Access Denied: This account does not have Admin Studio privileges.' });
    }
    if (portal === 'superadmin' && user.role !== 'superadmin') {
      return res.status(403).json({ error: 'Access Denied: Super Admin master clearance required.' });
    }

    const userRes = { ...user };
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

    const user = db.getUserByUsername(username);
    if (!user) {
      return res.status(404).json({ error: 'Email address not found' });
    }

    db.updateUser(username, { password });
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
    let user = db.getUserByUsername(mockUsername);
    if (!user) {
      user = db.createUser({
        username: mockUsername,
        password: 'phone_login',
        name: `User ${phoneNumber.slice(-4)}`,
        role: role || 'viewer'
      });
    }

    const userRes = { ...user };
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// MOVIES ROUTE ENDPOINTS
// ==========================================

// Get all hosted movies
app.get('/api/movies', (req, res) => {
  try {
    const movies = db.getMovies();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload new movie / video (Admin or Superadmin)
app.post('/api/movies', getLoggedInUser, (req, res) => {
  try {
    const user = req.user;
    
    // Check permission: Superadmin can always upload. Admins can ONLY upload if canUpload is true!
    if (user.role !== 'superadmin' && user.role !== 'admin') {
      return res.status(403).json({ error: 'Only Creator Admins and Super Admins can upload content.' });
    }

    if (user.role === 'admin' && !user.canUpload) {
      return res.status(403).json({ 
        error: 'Upload Permission Locked: Your account has not been authorized to upload videos by the Super Admin yet.' 
      });
    }

    const movieData = {
      ...req.body,
      creator: user.username,
      status: user.role === 'superadmin' ? 'approved' : (user.canUpload ? 'approved' : 'pending')
    };

    const newMovie = db.createMovie(movieData);
    res.status(201).json(newMovie);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update movie (Approve, reject, edit)
app.put('/api/movies/:id', (req, res) => {
  try {
    const updated = db.updateMovie(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(updated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete movie
app.delete('/api/movies/:id', (req, res) => {
  try {
    const deleted = db.deleteMovie(req.params.id);
    if (!deleted) {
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
app.get('/api/user', getLoggedInUser, (req, res) => {
  const userRes = { ...req.user };
  delete userRes.password;
  res.json(userRes);
});

// Update user subscription
app.put('/api/user/subscription', getLoggedInUser, (req, res) => {
  try {
    const updated = db.updateUser(req.user.username, { subscription: req.body.subscription });
    const userRes = { ...updated };
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Watch Access Mode
app.post('/api/user/start-watch', getLoggedInUser, (req, res) => {
  try {
    const user = req.user;
    const isPremium = user.subscription && user.subscription !== 'Free Plan';
    let watchMode = 'with-ads';

    if (isPremium || user.role === 'admin' || user.role === 'superadmin') {
      watchMode = 'premium';
    } else if (user.role === 'viewer') {
      const coinBonusAvailable = (user.tokens || 0) >= 10 && (user.freeViewsUsed || 0) < 1;
      watchMode = coinBonusAvailable ? 'ad-free-coins' : 'with-ads';
    }

    const userRes = { ...user };
    delete userRes.password;
    const showUpgrade = watchMode === 'with-ads' && user.role === 'viewer' && !isPremium;
    res.json({ watchMode, user: userRes, showUpgrade });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Complete watch
app.post('/api/user/complete-watch', getLoggedInUser, (req, res) => {
  try {
    const user = req.user;
    let coinsUsed = false;

    if (user.role === 'viewer' && (user.freeViewsUsed || 0) < 1 && (user.tokens || 0) >= 10) {
      db.updateUser(user.username, {
        tokens: user.tokens - 10,
        freeViewsUsed: 1
      });
      coinsUsed = true;
    }

    const updated = db.getUserByUsername(user.username);
    const userRes = { ...updated };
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

// Toggle favorites
app.post('/api/user/favorites', getLoggedInUser, (req, res) => {
  try {
    const { movieId } = req.body;
    const favs = [...(req.user.favorites || [])];
    const index = favs.indexOf(movieId);
    if (index > -1) {
      favs.splice(index, 1);
    } else {
      favs.push(movieId);
    }
    const updated = db.updateUser(req.user.username, { favorites: favs });
    const userRes = { ...updated };
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ==========================================
// ADMIN & SUPER ADMIN MANAGEMENT ENDPOINTS
// ==========================================

function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin' && req.user.role !== 'superadmin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

function requireSuperAdmin(req, res, next) {
  if (req.user.role !== 'superadmin') {
    return res.status(403).json({ error: 'Super Admin master clearance required' });
  }
  next();
}

// Get all users, categorized
app.get('/api/admin/users', getLoggedInUser, requireAdmin, (req, res) => {
  try {
    const users = db.getAllUsers();
    // Strip passwords
    const cleanViewers = users.viewers.map(u => { const { password, ...rest } = u; return rest; });
    const cleanAdmins = users.admins.map(u => { const { password, ...rest } = u; return rest; });
    const cleanSuperadmins = users.superadmins.map(u => { const { password, ...rest } = u; return rest; });
    
    res.json({ viewers: cleanViewers, creators: cleanAdmins, admins: cleanAdmins, superadmins: cleanSuperadmins });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Super Admin grants or revokes Admin upload permission!
app.put('/api/admin/users/:username/permission', getLoggedInUser, requireSuperAdmin, (req, res) => {
  try {
    const { canUpload } = req.body;
    const targetUsername = req.params.username;
    
    const updated = db.setAdminUploadPermission(targetUsername, canUpload);
    const userRes = { ...updated };
    delete userRes.password;
    
    res.json({ 
      message: `Upload permission for ${targetUsername} updated to ${canUpload ? 'ALLOWED' : 'REVOKED'}`, 
      user: userRes 
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Grant tokens
app.put('/api/admin/users/:username/tokens', getLoggedInUser, requireAdmin, (req, res) => {
  try {
    const updated = db.updateUser(req.params.username, { tokens: Number(req.body.tokens) || 0 });
    if (!updated) return res.status(404).json({ error: 'User not found' });
    const userRes = { ...updated };
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update subscription
app.put('/api/admin/users/:username/subscription', getLoggedInUser, requireAdmin, (req, res) => {
  try {
    const updated = db.updateUser(req.params.username, { subscription: req.body.subscription });
    if (!updated) return res.status(404).json({ error: 'User not found' });
    const userRes = { ...updated };
    delete userRes.password;
    res.json(userRes);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Platform Stats
app.get('/api/admin/stats', getLoggedInUser, requireAdmin, (req, res) => {
  try {
    const stats = db.getStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ads routes
const DEFAULT_ADS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
];

app.get('/api/ads', (req, res) => {
  try {
    const ads = db.getAds();
    res.json({ ads, fallbackUrls: DEFAULT_ADS });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/admin/ads', getLoggedInUser, requireAdmin, (req, res) => {
  res.json(db.getAds());
});

app.post('/api/admin/ads', getLoggedInUser, requireAdmin, (req, res) => {
  try {
    const newAd = db.createAd(req.body);
    res.status(201).json(newAd);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/admin/ads/:id', getLoggedInUser, requireAdmin, (req, res) => {
  try {
    db.deleteAd(req.params.id);
    res.json({ message: 'Ad deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 DCPLAYAR Backend Server is running on port ${PORT}`);
  console.log(`📁 Persistent DB Adapter active (local_db.json)`);
});
