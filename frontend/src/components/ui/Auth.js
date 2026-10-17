import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, User, Lock, Loader2, ChevronRight, Globe, AlertCircle, ChevronDown, Smartphone, Key } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_POSTERS = [
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=250&auto=format&fit=crop", // movie camera
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=250&auto=format&fit=crop", // cinema
  "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=250&auto=format&fit=crop", // theater
  "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=250&auto=format&fit=crop", // anime
  "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=250&auto=format&fit=crop", // dandadan
  "https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=250&auto=format&fit=crop", // hunter x hunter
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=250&auto=format&fit=crop", // demon slayer
  "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=250&auto=format&fit=crop", // spy x family
  "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=250&auto=format&fit=crop", // anime 2
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=250&auto=format&fit=crop", // retro tv
  "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=250&auto=format&fit=crop", // action
  "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=250&auto=format&fit=crop", // movie production
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=250&auto=format&fit=crop", // cinema theater
  "https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=250&auto=format&fit=crop", // popcorn
  "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=250&auto=format&fit=crop", // film reels
  "https://images.unsplash.com/photo-1542204172-e7052809f85e?q=80&w=250&auto=format&fit=crop", // movie posters
  "https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=250&auto=format&fit=crop", // streaming
  "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=250&auto=format&fit=crop", // cinematic light
  "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?q=80&w=250&auto=format&fit=crop", // anime sunset
  "https://images.unsplash.com/photo-1559583985-c80d8ad9b29f?q=80&w=250&auto=format&fit=crop", // neon anime
  "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=250&auto=format&fit=crop", // abstract cinema
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=250&auto=format&fit=crop", // sound/music
  "https://images.unsplash.com/photo-1512070679279-8988d32161be?q=80&w=250&auto=format&fit=crop", // television
  "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=250&auto=format&fit=crop"  // abstract gradient
];

const Auth = ({ onLoginSuccess, theme }) => {
  const [step, setStep] = useState('landing'); // 'landing' | 'password'
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('viewer'); // 'viewer' | 'creator' | 'admin'
  const [loading, setLoading] = useState(false);
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [portalType, setPortalType] = useState(null); // null | 'admin' | 'creator'
  const [lang, setLang] = useState('en');
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  // Detect portal from URL query parameter ?portal=admin or ?portal=creator
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const portal = params.get('portal');
    if (portal === 'admin' || portal === 'creator') {
      setPortalType(portal);
      setRole(portal);
      setStep('password'); // Skip landing for portal login
    } else {
      setPortalType(null);
      setRole('viewer');
    }
  }, []);

  // New auth options states
  const [loginMethod, setLoginMethod] = useState('email'); // 'email' | 'phone'
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);

  // Forgot password states
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [recoverySent, setRecoverySent] = useState(false);
  const [generatedRecoveryCode, setGeneratedRecoveryCode] = useState('');
  const [resettingPassword, setResettingPassword] = useState(false);

  // Google sign in states
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const handleSendRecoveryCode = () => {
    if (!recoveryEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recoveryEmail)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setResettingPassword(true);
    setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedRecoveryCode(code);
      setRecoverySent(true);
      setResettingPassword(false);
      toast.success(`Password recovery code sent! Code: ${code}`, {
        duration: 8000,
        icon: '✉️'
      });
    }, 1000);
  };

  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    if (recoveryCode !== generatedRecoveryCode) {
      toast.error('Invalid recovery code. Please check your email.');
      return;
    }

    // Password strength validation
    if (newPassword.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return;
    }
    if (!/[A-Z]/.test(newPassword)) {
      toast.error('Password must contain at least one uppercase letter (A-Z)');
      return;
    }
    if (!/[a-z]/.test(newPassword)) {
      toast.error('Password must contain at least one lowercase letter (a-z)');
      return;
    }
    if (!/[0-9]/.test(newPassword)) {
      toast.error('Password must contain at least one number (0-9)');
      return;
    }
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(newPassword)) {
      toast.error('Password must contain at least one special character (e.g. !, @, #, $, %)');
      return;
    }

    setResettingPassword(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: recoveryEmail, password: newPassword })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to reset password');
      }

      toast.success('Password reset successfully! Please sign in.');
      setStep('password');
      setIsLogin(true);
      setUsername(recoveryEmail);
      setPassword('');
      setRecoverySent(false);
      setRecoveryEmail('');
      setNewPassword('');
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    } finally {
      setResettingPassword(false);
    }
  };

  const handleSendOtp = async () => {
    if (!phoneNumber || !/^[0-9]{10}$/.test(phoneNumber)) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }

    setSendingOtp(true);
    // Simulate OTP generation
    setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(code);
      setOtpSent(true);
      setSendingOtp(false);
      toast.success(`OTP code sent successfully! Verification code: ${code}`, {
        duration: 8000,
        icon: '📱'
      });
    }, 1000);
  };

  const handlePhoneVerifySubmit = async (e) => {
    e.preventDefault();
    if (!otpCode) {
      toast.error('Please enter the OTP verification code');
      return;
    }

    if (otpCode !== generatedOtp) {
      toast.error('Invalid OTP verification code. Please try again.');
      return;
    }

    setLoading(true);
    const finalRole = portalType ? portalType : 'viewer';
    try {
      const res = await fetch('http://localhost:5000/api/auth/phone-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber, role: finalRole })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Phone login failed');
      }

      toast.success(`Welcome back! Logged in using phone number.`);
      onLoginSuccess(data);
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async (email) => {
    setShowGoogleModal(false);
    setLoading(true);
    try {
      // Check if user exists
      const checkRes = await fetch(`http://localhost:5000/api/auth/check/${email}`);
      const checkData = await checkRes.json();

      let authRes;
      const finalRole = portalType ? portalType : 'viewer';
      if (checkData.exists) {
        // Log in
        authRes = await fetch(`http://localhost:5000/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: email, password: 'google_login' })
        });
      } else {
        // Register new user with the appropriate role
        authRes = await fetch(`http://localhost:5000/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: email, password: 'google_login', role: finalRole })
        });
      }

      const data = await authRes.json();
      if (!authRes.ok) {
        throw new Error(data.error || 'Google login failed');
      }

      toast.success(`Logged in as ${data.username} via Google!`);
      onLoginSuccess(data);
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLandingSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    const cleanUsername = username.toLowerCase().replace(/\s/g, '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanUsername)) {
      toast.error('Please enter a valid, genuine email address (e.g. user@example.com)');
      return;
    }

    setCheckingUsername(true);

    try {
      const res = await fetch(`http://localhost:5000/api/auth/check/${cleanUsername}`);
      if (!res.ok) {
        throw new Error('Failed to verify email address');
      }
      const data = await res.json();
      
      // If user exists, we transition to sign-in password screen
      // If user does not exist, we transition to create password screen
      setIsLogin(data.exists);
      setUsername(cleanUsername);
      setStep('password');
    } catch (err) {
      console.error(err);
      toast.error('Connection issue checking email address. Please try again.');
    } finally {
      setCheckingUsername(false);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    const cleanUsername = username.toLowerCase().replace(/\s/g, '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanUsername)) {
      toast.error('Please enter a valid, genuine email address');
      return;
    }

    if (!isLogin) {
      if (password.length < 8) {
        toast.error('Password must be at least 8 characters long');
        return;
      }
      if (!/[A-Z]/.test(password)) {
        toast.error('Password must contain at least one uppercase letter (A-Z)');
        return;
      }
      if (!/[a-z]/.test(password)) {
        toast.error('Password must contain at least one lowercase letter (a-z)');
        return;
      }
      if (!/[0-9]/.test(password)) {
        toast.error('Password must contain at least one number (0-9)');
        return;
      }
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        toast.error('Password must contain at least one special character (e.g. !, @, #, $, %)');
        return;
      }
    }

    setLoading(true);
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    // In portal mode, use portalType role. In standard mode, force 'viewer'.
    const finalRole = portalType ? portalType : 'viewer';
    const payload = isLogin ? { username: cleanUsername, password } : { username: cleanUsername, password, role: finalRole };

    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      toast.success(isLogin ? `Welcome back, ${data.username}!` : 'Account created! You received 10 coins for 1 ad-free view.');
      onLoginSuccess(data);
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between bg-black text-white font-sans overflow-x-hidden select-none">
      
      {/* Background Poster Matrix Grid */}
      <div className="absolute inset-0 overflow-hidden z-0 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 opacity-65 pointer-events-none transform -skew-y-6 scale-110">
        {MOCK_POSTERS.map((src, idx) => (
          <img 
            key={idx} 
            src={src} 
            alt="poster" 
            className="w-full h-[180px] md:h-[220px] object-cover rounded-xl shadow-lg border border-white/5" 
          />
        ))}
      </div>
      
      {/* Cinematic dim overlay: Lighter in center, fading to black at edges */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none" 
        style={{
          background: 'radial-gradient(circle, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.75) 100%), linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.2) 50%, rgba(0, 0, 0, 0.85) 100%)'
        }}
      />

      {/* Top Header */}
      <header className="relative z-10 w-full px-4 md:px-16 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {/* Brand Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 bg-[#0080ff] rounded-full flex items-center justify-center shadow-lg">
              <Play className="h-3.5 w-3.5 text-white fill-white translate-x-[0.5px]" />
            </div>
            <span className="text-white text-xl font-bold tracking-wider uppercase font-outfit">
              DCPLAYAR
            </span>
          </div>
        </div>

        {/* Header Right Items */}
        <div className="flex items-center space-x-4">
          {/* Premium Language Selector Dropdown */}
          <div className="relative hidden sm:block z-50">
            <button
              onClick={() => setShowLangDropdown(!showLangDropdown)}
              className="flex items-center space-x-2 border border-white/30 hover:border-white/60 rounded px-3 py-1.5 bg-black/60 text-xs font-semibold text-gray-200 transition-colors"
            >
              <Globe size={14} className="text-gray-400" />
              <span>{lang === 'en' ? 'English' : 'हिन्दी'}</span>
              <ChevronDown size={12} className="text-gray-400 stroke-[3]" />
            </button>
            <AnimatePresence>
              {showLangDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowLangDropdown(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="absolute right-0 mt-1.5 w-28 bg-[#181818] border border-white/10 rounded-md shadow-2xl z-50 overflow-hidden"
                  >
                    <button
                      onClick={() => {
                        setLang('en');
                        setShowLangDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors ${lang === 'en' ? 'bg-[#e50914] text-white' : 'text-gray-300 hover:bg-white/5'}`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => {
                        setLang('hi');
                        setShowLangDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors ${lang === 'hi' ? 'bg-[#e50914] text-white' : 'text-gray-300 hover:bg-white/5'}`}
                    >
                      हिन्दी
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {step === 'landing' && (
            <button 
              onClick={() => {
                setIsLogin(true);
                setStep('password');
              }}
              className="px-4 py-1.5 bg-[#e50914] hover:bg-[#b81d24] text-white rounded text-sm font-semibold transition-colors"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 w-full flex items-center justify-center px-4 py-12">
        <AnimatePresence mode="wait">
          {step === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="text-center max-w-3xl space-y-6 px-2"
            >
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1] text-white font-sans max-w-2xl mx-auto">
                Unlimited movies, shows, and more
              </h1>
              <h2 className="text-lg md:text-2xl font-bold text-gray-200">
                Starts at ₹149. Cancel at any time.
              </h2>
              <p className="text-sm md:text-base text-gray-300 font-medium max-w-xl mx-auto leading-relaxed">
                Ready to watch? Enter your email address to create or restart your membership.
              </p>

              {/* Get Started Username Form */}
              <form onSubmit={handleLandingSubmit} className="w-full max-w-xl mx-auto pt-4">
                <div className="flex flex-col sm:flex-row gap-3 items-stretch justify-center">
                  <div className="relative flex-1">
                    <input 
                      type="text" 
                      value={username}
                      onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s/g, ''))}
                      placeholder="Email Address"
                      required
                      className="w-full h-14 bg-black/70 border border-white/30 focus:border-white focus:ring-2 focus:ring-[#e50914]/50 focus:outline-none rounded-md px-4 text-white text-base transition-all placeholder:text-gray-500 font-medium shadow-inner"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={checkingUsername}
                    className="h-14 px-8 bg-[#e50914] hover:bg-[#b81d24] text-white rounded-md font-bold text-lg flex items-center justify-center space-x-2 transition-all shadow-lg active:scale-95 disabled:opacity-50 hover:shadow-[#e50914]/20"
                  >
                    {checkingUsername ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span>Get Started</span>
                        <ChevronRight size={22} className="stroke-[2.5]" />
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="pt-4 flex flex-col items-center">
                <div className="flex items-center space-x-2 text-gray-500 mb-3">
                  <span className="w-8 h-px bg-white/10" />
                  <span className="text-xs uppercase tracking-wider font-semibold">Or browse instantly</span>
                  <span className="w-8 h-px bg-white/10" />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onLoginSuccess({
                      username: 'Guest',
                      role: 'viewer',
                      subscription: 'Free Plan',
                      tokens: 0,
                      isGuest: true
                    });
                  }}
                  className="px-6 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold text-sm transition-all border border-white/10 hover:scale-105"
                >
                  Browse as Guest (With Ads)
                </button>
              </div>
            </motion.div>
          ) : step === 'forgot-password' ? (
            <motion.div
              key="forgot-password"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-[450px] bg-black/85 border border-white/10 p-8 md:p-12 rounded-2xl shadow-2xl relative overflow-hidden"
            >
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Reset Password</h1>
                <p className="text-sm text-gray-400">
                  {!recoverySent 
                    ? "Enter your email address to receive a recovery code." 
                    : "Enter the recovery code and your new password."}
                </p>
              </div>

              {!recoverySent ? (
                <form onSubmit={(e) => { e.preventDefault(); handleSendRecoveryCode(); }} className="space-y-6">
                  <div>
                    <div className="relative">
                      <input 
                        type="text"
                        value={recoveryEmail}
                        onChange={(e) => setRecoveryEmail(e.target.value)}
                        placeholder="Email Address"
                        required
                        className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#e50914] focus:outline-none rounded px-4 text-white text-sm transition-colors placeholder:text-gray-500 font-medium"
                      />
                      <User className="absolute right-3 top-3.5 h-5 w-5 text-gray-500" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={resettingPassword}
                    className="w-full h-12 bg-[#e50914] hover:bg-[#b81d24] text-white rounded font-bold text-sm transition-colors shadow-lg flex items-center justify-center space-x-2"
                  >
                    {resettingPassword ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Send Recovery Code</span>}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleResetPasswordSubmit} className="space-y-6">
                  <div>
                    <div className="relative">
                      <input 
                        type="text"
                        value={recoveryCode}
                        onChange={(e) => setRecoveryCode(e.target.value)}
                        placeholder="6-Digit Recovery Code"
                        required
                        className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#e50914] focus:outline-none rounded px-4 text-white text-sm transition-colors placeholder:text-gray-500 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="relative">
                      <input 
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="New Password"
                        required
                        className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#e50914] focus:outline-none rounded px-4 text-white text-sm transition-colors placeholder:text-gray-500 font-medium"
                      />
                      <Lock className="absolute right-3 top-3.5 h-5 w-5 text-gray-500" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={resettingPassword}
                    className="w-full h-12 bg-[#e50914] hover:bg-[#b81d24] text-white rounded font-bold text-sm transition-colors shadow-lg flex items-center justify-center space-x-2"
                  >
                    {resettingPassword ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Reset Password</span>}
                  </button>
                </form>
              )}

              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setStep('password');
                    setRecoverySent(false);
                    setRecoveryEmail('');
                    setRecoveryCode('');
                    setNewPassword('');
                  }}
                  className="text-xs text-gray-500 hover:text-white transition-colors"
                >
                  ← Back to Sign In
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="auth-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-[450px] bg-black/85 border border-white/10 p-8 md:p-12 rounded-2xl shadow-2xl relative overflow-hidden"
            >
              {/* Form Title & Description */}
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-white mb-2">
                  {portalType ? (
                    `${portalType === 'admin' ? 'Admin' : 'Creator'} Portal`
                  ) : (
                    isLogin ? 'Sign In' : 'Create Password'
                  )}
                </h1>
                
                {!portalType && !isLogin && (
                  <p className="text-sm text-gray-400">
                    Create a password to start your membership
                  </p>
                )}
              </div>

              {/* Login Method Selector (Email vs Phone) */}
              {isLogin && (
                <div className="flex border-b border-white/10 mb-6">
                  <button
                    type="button"
                    onClick={() => setLoginMethod('email')}
                    className={`flex-1 pb-2.5 text-xs font-bold text-center border-b-2 transition-all uppercase tracking-wider ${
                      loginMethod === 'email' 
                        ? 'border-[#e50914] text-white' 
                        : 'border-transparent text-gray-500 hover:text-white'
                    }`}
                  >
                    Email Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginMethod('phone')}
                    className={`flex-1 pb-2.5 text-xs font-bold text-center border-b-2 transition-all uppercase tracking-wider ${
                      loginMethod === 'phone' 
                        ? 'border-[#e50914] text-white' 
                        : 'border-transparent text-gray-500 hover:text-white'
                    }`}
                  >
                    Phone OTP Login
                  </button>
                </div>
              )}

              {/* Form */}
              {loginMethod === 'email' || !isLogin ? (
                <form onSubmit={handleAuthSubmit} className="space-y-6">
                  <div>
                    <div className="relative">
                      <input 
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s/g, ''))}
                        placeholder="Email Address"
                        required
                        disabled={step === 'password' && username.trim() !== '' && !portalType}
                        className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#e50914] focus:outline-none rounded px-4 text-white text-sm transition-colors disabled:opacity-65 placeholder:text-gray-500 font-medium"
                      />
                      <User className="absolute right-3 top-3.5 h-5 w-5 text-gray-500" />
                    </div>
                  </div>

                  <div>
                    <div className="relative">
                      <input 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        required
                        className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#e50914] focus:outline-none rounded px-4 text-white text-sm transition-colors placeholder:text-gray-500 font-medium"
                      />
                      <Lock className="absolute right-3 top-3.5 h-5 w-5 text-gray-500" />
                    </div>
                    {isLogin && (
                      <div className="text-right mt-2">
                        <button 
                          type="button"
                          onClick={() => {
                            setStep('forgot-password');
                            setRecoveryEmail(username);
                          }}
                          className="text-xs text-[#0080ff] hover:underline font-semibold bg-transparent border-0 cursor-pointer"
                        >
                          Forgot Password?
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full h-12 bg-[#e50914] hover:bg-[#b81d24] disabled:opacity-50 text-white rounded font-bold text-sm transition-colors shadow-lg flex items-center justify-center space-x-2"
                  >
                    {loading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <span>
                        {portalType ? (
                          isLogin ? 'Sign In Portal' : 'Register Portal'
                        ) : (
                          isLogin ? 'Sign In' : 'Start Membership'
                        )}
                      </span>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={otpSent ? handlePhoneVerifySubmit : (e) => { e.preventDefault(); handleSendOtp(); }} className="space-y-6">
                  <div>
                    <div className="relative">
                      <input 
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="10-Digit Mobile Number"
                        required
                        disabled={otpSent}
                        className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#e50914] focus:outline-none rounded px-4 text-white text-sm transition-colors disabled:opacity-65 placeholder:text-gray-500 font-medium"
                      />
                      <Smartphone className="absolute right-3 top-3.5 h-5 w-5 text-gray-500" />
                    </div>
                  </div>

                  {otpSent && (
                    <div>
                      <div className="relative">
                        <input 
                          type="text"
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9]/g, ''))}
                          placeholder="6-Digit OTP Code"
                          required
                          className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#e50914] focus:outline-none rounded px-4 text-white text-sm transition-colors placeholder:text-gray-500 font-medium"
                        />
                        <Key className="absolute right-3 top-3.5 h-5 w-5 text-gray-500" />
                      </div>
                      <div className="text-right mt-2">
                        <button 
                          type="button"
                          onClick={handleSendOtp}
                          className="text-xs text-[#0080ff] hover:underline font-semibold bg-transparent border-0 cursor-pointer"
                        >
                          Resend OTP Code
                        </button>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading || sendingOtp}
                    className="w-full h-12 bg-[#e50914] hover:bg-[#b81d24] disabled:opacity-50 text-white rounded font-bold text-sm transition-colors shadow-lg flex items-center justify-center space-x-2"
                  >
                    {loading || sendingOtp ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <span>{otpSent ? 'Verify & Sign In' : 'Send OTP Code'}</span>
                    )}
                  </button>
                </form>
              )}

              {/* Simulated Google Sign-In Button */}
              {isLogin && (
                <div className="space-y-4 pt-4 border-t border-white/10 mt-6">
                  <div className="flex items-center justify-center space-x-2 text-gray-500">
                    <span className="w-10 h-px bg-white/10" />
                    <span className="text-xs uppercase font-bold tracking-wider">Or</span>
                    <span className="w-10 h-px bg-white/10" />
                  </div>
                  
                  <button
                    type="button"
                    onClick={() => setShowGoogleModal(true)}
                    className="w-full h-12 bg-white hover:bg-gray-100 text-black rounded font-bold text-sm transition-colors shadow-lg flex items-center justify-center space-x-3.5 transform hover:scale-[1.01]"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                    <span>Continue with Google</span>
                  </button>
                </div>
              )}

              {/* Back / Navigation links */}
              <div className="mt-8 flex flex-col space-y-4 text-sm text-gray-400">
                {portalType ? (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setIsLogin(!isLogin)}
                      className="text-white hover:underline font-semibold bg-transparent border-0 cursor-pointer"
                    >
                      {isLogin ? 'Register Portal Account' : 'Back to Portal Sign In'}
                    </button>
                  </div>
                ) : (
                  <div>
                    {isLogin ? "New to DCPLAYAR? " : "Already have an account? "}
                    <button
                      type="button"
                      onClick={() => {
                        setIsLogin(!isLogin);
                        setLoginMethod('email');
                        setOtpSent(false);
                        setOtpCode('');
                      }}
                      className="text-white hover:underline font-semibold bg-transparent border-0 cursor-pointer"
                    >
                      {isLogin ? 'Sign up now' : 'Sign in now'}
                    </button>
                  </div>
                )}

                {/* Back to landing screen button */}
                {!portalType && (
                  <button
                    type="button"
                    onClick={() => {
                      setUsername('');
                      setPassword('');
                      setStep('landing');
                      setLoginMethod('email');
                      setOtpSent(false);
                      setOtpCode('');
                    }}
                    className="text-xs text-gray-500 hover:text-white transition-colors bg-transparent border-0 cursor-pointer text-left"
                  >
                    ← Change Email Address
                  </button>
                )}
              </div>

              {/* Portal Info Notification Badge if active */}
              {portalType && (
                <div className="mt-6 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-start space-x-2 text-xs text-blue-400">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <span>
                    You are logging into the <strong>{portalType}</strong> panel. General viewer accounts will not work here.
                  </span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Basic Landing Footer */}
      <footer className="relative z-10 w-full py-8 text-center text-xs text-gray-500 border-t border-white/5 bg-black/40">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>© 2026 DCPLAYAR. All rights reserved.</div>
          <div className="flex space-x-6">
            <a href="/terms" className="hover:underline">Terms of Use</a>
            <a href="/privacy" className="hover:underline">Privacy Statement</a>
            <a href="/faq" className="hover:underline">FAQ Help</a>
          </div>
        </div>
      </footer>
      {/* Simulated Google Sign-In Modal */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-4">
          <div className="bg-[#181818] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-6 w-full max-w-sm relative text-white">
            <button
              type="button"
              onClick={() => setShowGoogleModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors text-xl font-bold bg-transparent border-0 cursor-pointer"
            >
              ×
            </button>
            
            <div className="flex flex-col items-center mb-6">
              <svg className="w-10 h-10 mb-2.5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <h2 className="text-lg font-bold">Sign in with Google</h2>
              <p className="text-xs text-gray-400 mt-1 text-center">Choose a Google Account to continue to DCPLAYAR</p>
            </div>

            <div className="space-y-2">
              {[
                { name: "Sanjit Sharma", email: "sanjitkumarsharma727@gmail.com" },
                { name: "Admin User", email: "admin@gmail.com" },
                { name: "Creator User", email: "creator@gmail.com" },
                { name: "Test User", email: "testuser@gmail.com" },
                { name: "Guest Watcher", email: "guestwatcher@gmail.com" }
              ].map((account) => (
                <button
                  key={account.email}
                  type="button"
                  onClick={() => handleGoogleLogin(account.email)}
                  className="w-full flex items-center space-x-3.5 px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-xl transition-all text-left text-white cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                    {account.name[0]}
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold truncate">{account.name}</div>
                    <div className="text-[10px] text-gray-400 truncate">{account.email}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Auth;
