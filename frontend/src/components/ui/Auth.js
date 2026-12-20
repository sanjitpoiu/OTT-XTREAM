import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, User, Lock, Loader2, ChevronRight, Globe, AlertCircle, ChevronDown, Smartphone, Key, Shield, ShieldAlert, Film, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_POSTERS = [
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1585647347483-22b66260dfff?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542204172-e7052809f85e?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559583985-c80d8ad9b29f?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512070679279-8988d32161be?q=80&w=250&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=250&auto=format&fit=crop"
];

const Auth = ({ onLoginSuccess, theme }) => {
  const [step, setStep] = useState('landing'); // 'landing' | 'password' | 'forgot-password'
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [portalType, setPortalType] = useState(null); // null (user) | 'admin' | 'superadmin'
  const [lang, setLang] = useState('en');
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  // Phone login states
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

  // Google modal state
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  // Detect portal from URL query parameter ?portal=admin or ?portal=superadmin
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const portal = params.get('portal');
    if (portal === 'admin' || portal === 'creator') {
      setPortalType('admin');
      setStep('password');
      setIsLogin(true);
    } else if (portal === 'superadmin') {
      setPortalType('superadmin');
      setStep('password');
      setIsLogin(true);
    } else {
      setPortalType(null);
      setStep('landing');
    }
  }, []);

  const switchPortal = (type) => {
    setPortalType(type);
    setUsername('');
    setPassword('');
    setConfirmPassword('');
    setName('');
    const newUrl = type ? `${window.location.pathname}?portal=${type}` : window.location.pathname;
    window.history.pushState({}, '', newUrl);

    if (type) {
      setStep('password');
      setIsLogin(true);
    } else {
      setStep('landing');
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
      toast.error('Please enter a valid email address (e.g. name@example.com)');
      return;
    }

    setCheckingUsername(true);
    try {
      const res = await fetch(`http://localhost:5000/api/auth/check/${encodeURIComponent(cleanUsername)}`);
      const data = await res.json();
      
      // If user exists, go to sign in. If new, go to register.
      setIsLogin(data.exists);
      setUsername(cleanUsername);
      setStep('password');
      if (data.exists) {
        toast.success(`Welcome back! Enter your password to sign in.`, { icon: '👋' });
      } else {
        toast.success(`New account! Create a password to begin streaming.`, { icon: '✨' });
      }
    } catch (err) {
      console.error(err);
      // Fallback
      setUsername(cleanUsername);
      setStep('password');
    } finally {
      setCheckingUsername(false);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please fill in all required fields');
      return;
    }

    const cleanUsername = username.toLowerCase().replace(/\s/g, '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanUsername)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (!isLogin) {
      if (password.length < 6) {
        toast.error('Password must be at least 6 characters long');
        return;
      }
      if (confirmPassword && password !== confirmPassword) {
        toast.error('Passwords do not match. Please verify.');
        return;
      }
    }

    setLoading(true);
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    // Determine target role based on portal
    let targetRole = 'viewer';
    if (portalType === 'admin') targetRole = 'admin';
    if (portalType === 'superadmin') targetRole = 'superadmin';

    const payload = isLogin 
      ? { username: cleanUsername, password, portal: portalType } 
      : { username: cleanUsername, password, role: targetRole, name, portal: portalType };

    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      if (isLogin) {
        toast.success(`Welcome back, ${data.name || data.username}!`, { icon: '🍿' });
      } else {
        if (targetRole === 'admin') {
          toast.success('Admin account created! Upload permission is pending Super Admin authorization.', { duration: 6000 });
        } else {
          toast.success('Account created! Enjoy unlimited DC PLAY streaming.', { icon: '🎉' });
        }
      }

      onLoginSuccess(data);
    } catch (err) {
      console.error(err);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Demo Fast-Fill Helper
  const fillDemoAccount = (u, p) => {
    setUsername(u);
    setPassword(p);
    setIsLogin(true);
    toast.success(`Loaded credentials for ${u}`);
  };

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
      toast.success(`Recovery code sent! Code: ${code}`, { duration: 8000, icon: '✉️' });
    }, 800);
  };

  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    if (recoveryCode !== generatedRecoveryCode) {
      toast.error('Invalid recovery code. Please check your email.');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('Password must be at least 6 characters long');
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
      if (!res.ok) throw new Error(data.error || 'Failed to reset password');

      toast.success('Password updated! Please sign in with your new password.');
      setStep('password');
      setIsLogin(true);
      setUsername(recoveryEmail);
      setPassword('');
      setRecoverySent(false);
    } catch (err) {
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
    setTimeout(() => {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(code);
      setOtpSent(true);
      setSendingOtp(false);
      toast.success(`OTP verification code: ${code}`, { duration: 8000, icon: '📱' });
    }, 800);
  };

  const handlePhoneVerifySubmit = async (e) => {
    e.preventDefault();
    if (otpCode !== generatedOtp) {
      toast.error('Invalid OTP verification code.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/phone-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber, role: portalType || 'viewer' })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Phone login failed');
      toast.success(`Welcome to DC PLAY!`);
      onLoginSuccess(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between bg-black text-white font-sans overflow-x-hidden select-none">
      
      {/* Background Poster Matrix Grid (Matches User Screenshot) */}
      <div className="absolute inset-0 overflow-hidden z-0 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 opacity-55 pointer-events-none transform -skew-y-6 scale-110">
        {MOCK_POSTERS.map((src, idx) => (
          <img 
            key={idx} 
            src={src} 
            alt="poster" 
            className="w-full h-[180px] md:h-[220px] object-cover rounded-xl shadow-lg border border-white/5" 
          />
        ))}
      </div>
      
      {/* Cinematic Vignette Overlay */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none" 
        style={{
          background: 'radial-gradient(circle, rgba(255, 245, 21, 0.14) 0%, rgba(16, 15, 4, 0.86) 62%, rgba(7, 7, 3, 0.96) 100%), linear-gradient(180deg, rgba(27, 25, 5, 0.92) 0%, rgba(15, 14, 4, 0.55) 50%, rgba(7, 7, 3, 0.97) 100%)'
        }}
      />

      {/* Top Header */}
      <header className="relative z-10 w-full px-4 md:px-16 py-6 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => switchPortal(null)}>
          <img
            src="/streamnest-images/DCPlay Logo.png"
            alt="DCPLAY Logo"
            className="w-9 h-9 rounded-xl object-cover border border-[#FFF515]/40 shadow-[0_0_16px_rgba(255,245,21,0.3)]"
          />
          <div className="flex items-center space-x-1 dcplay-wordmark text-2xl">
            <span className="text-white">DC</span>
            <span className="dcplay-wordmark-yellow">PLAY</span>
          </div>

          {/* Portal Pill Indicator */}
          {portalType === 'admin' && (
            <span className="ml-3 px-2.5 py-0.5 rounded-full bg-[#FFF515]/15 border border-[#FFF515]/35 text-[#FFF515] text-[10px] font-black uppercase tracking-wider">
              Admin Studio
            </span>
          )}
          {portalType === 'superadmin' && (
            <span className="ml-3 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
              <Shield size={10} />
              <span>Super Admin Master</span>
            </span>
          )}
        </div>

        {/* Header Right Items */}
        <div className="flex items-center space-x-4">
          {/* Language Selector */}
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
                      onClick={() => { setLang('en'); setShowLangDropdown(false); }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors ${lang === 'en' ? 'bg-[#FFF515] text-black font-bold' : 'text-gray-300 hover:bg-white/5'}`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => { setLang('hi'); setShowLangDropdown(false); }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors ${lang === 'hi' ? 'bg-[#FFF515] text-black font-bold' : 'text-gray-300 hover:bg-white/5'}`}
                    >
                      हिन्दी
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Header Action Button */}
          {step === 'landing' ? (
            <button 
              onClick={() => {
                setIsLogin(true);
                setStep('password');
              }}
              className="px-5 py-2 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black rounded text-sm font-black transition-all shadow-md hover:scale-105 active:scale-95"
            >
              Sign In
            </button>
          ) : portalType ? (
            <button 
              onClick={() => switchPortal(null)}
              className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded text-xs font-semibold transition-colors border border-white/15"
            >
              Viewer Portal
            </button>
          ) : (
            <button 
              onClick={() => {
                setStep('landing');
                setUsername('');
                setPassword('');
              }}
              className="px-4 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded text-xs font-semibold transition-colors border border-white/15"
            >
              Back to Home
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 w-full flex items-center justify-center px-4 py-10">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: USER LANDING PAGE (Exact match to uploaded screenshot) */}
          {step === 'landing' && !portalType ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              className="text-center max-w-3xl space-y-6 px-2"
            >
              <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.1] text-white font-sans max-w-2xl mx-auto drop-shadow-lg">
                Unlimited movies, shows, and more
              </h1>
              <h2 className="text-lg md:text-2xl font-bold text-gray-200">
                Starts at ₹149. Cancel at any time.
              </h2>
              <p className="text-sm md:text-base text-gray-300 font-medium max-w-xl mx-auto leading-relaxed">
                Ready to watch? Enter your email address to create or restart your membership.
              </p>

              {/* Email Address & Get Started Form */}
              <form onSubmit={handleLandingSubmit} className="w-full max-w-xl mx-auto pt-3">
                <div className="flex flex-col sm:flex-row gap-3 items-stretch justify-center">
                  <div className="relative flex-1">
                    <input 
                      type="text" 
                      value={username}
                      onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s/g, ''))}
                      placeholder="Email Address"
                      required
                      className="w-full h-14 bg-gradient-to-br from-[#1f1d07]/90 to-[#0c0b03]/95 border border-[#FFF515]/30 focus:border-[#FFF515] focus:ring-2 focus:ring-[#FFF515]/40 focus:outline-none rounded-md px-4 text-white text-base transition-all placeholder:text-gray-400 font-medium shadow-inner"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={checkingUsername}
                    className="h-14 px-8 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black rounded-md font-black text-lg flex items-center justify-center space-x-2 transition-all shadow-lg active:scale-95 disabled:opacity-50 hover:shadow-[#FFF515]/30 shrink-0"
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

              {/* Instant Guest Mode Divider */}
              <div className="pt-3 flex flex-col items-center">
                <div className="flex items-center space-x-3 text-gray-500 mb-3">
                  <span className="w-10 h-px bg-white/15" />
                  <span className="text-[11px] uppercase tracking-wider font-bold text-gray-400">OR BROWSE INSTANTLY</span>
                  <span className="w-10 h-px bg-white/15" />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onLoginSuccess({
                      username: 'Guest Streamer',
                      name: 'Guest Streamer',
                      role: 'viewer',
                      subscription: 'Free Plan',
                      tokens: 0,
                      isGuest: true
                    });
                  }}
                  className="px-7 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-sm transition-all border border-white/15 hover:scale-105 active:scale-95 backdrop-blur-md shadow-md"
                >
                  Browse as Guest (With Ads)
                </button>
              </div>

              {/* Fast Demo Testing Chip for Regular User */}
              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    fillDemoAccount('user@dcplayar.in', 'User@123');
                    setStep('password');
                  }}
                  className="text-[11px] text-gray-400 hover:text-[#FFF515] transition-colors flex items-center space-x-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full"
                >
                  <span>⚡ Quick Demo User Login (user@dcplayar.in)</span>
                </button>
              </div>
            </motion.div>
          ) : step === 'forgot-password' ? (
            /* FORGOT PASSWORD FORM */
            <motion.div
              key="forgot-password"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.35 }}
              className="w-full max-w-[450px] bg-black/85 border border-white/15 p-8 md:p-10 rounded-3xl shadow-2xl backdrop-blur-2xl"
            >
              <h1 className="text-2xl md:text-3xl font-extrabold text-white mb-2 font-outfit">Reset Password</h1>
              <p className="text-xs text-gray-400 mb-6">
                {!recoverySent 
                  ? "Enter your registered email address to receive a recovery code." 
                  : "Enter the 6-digit recovery code and choose a new password."}
              </p>

              {!recoverySent ? (
                <form onSubmit={(e) => { e.preventDefault(); handleSendRecoveryCode(); }} className="space-y-4">
                  <div className="relative">
                    <input 
                      type="email"
                      value={recoveryEmail}
                      onChange={(e) => setRecoveryEmail(e.target.value)}
                      placeholder="Email Address"
                      required
                      className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#FFF515] focus:outline-none rounded-xl px-4 text-white text-sm"
                    />
                    <User className="absolute right-3.5 top-3.5 h-5 w-5 text-gray-500" />
                  </div>
                  <button
                    type="submit"
                    disabled={resettingPassword}
                    className="w-full h-12 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black rounded-xl font-black text-sm transition-all shadow-lg flex items-center justify-center"
                  >
                    {resettingPassword ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Send Recovery Code</span>}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleResetPasswordSubmit} className="space-y-4">
                  <input 
                    type="text"
                    value={recoveryCode}
                    onChange={(e) => setRecoveryCode(e.target.value)}
                    placeholder="6-Digit Recovery Code"
                    required
                    className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#FFF515] focus:outline-none rounded-xl px-4 text-white text-sm"
                  />
                  <input 
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New Password (min 6 characters)"
                    required
                    className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#FFF515] focus:outline-none rounded-xl px-4 text-white text-sm"
                  />
                  <button
                    type="submit"
                    disabled={resettingPassword}
                    className="w-full h-12 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black rounded-xl font-black text-sm transition-all shadow-lg"
                  >
                    {resettingPassword ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Reset Password & Sign In</span>}
                  </button>
                </form>
              )}

              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setStep('password')}
                  className="text-xs text-gray-400 hover:text-white transition-colors"
                >
                  ← Back to Sign In
                </button>
              </div>
            </motion.div>
          ) : (
            /* STEP 2: AUTH CARD (USER SIGN IN/REGISTER, ADMIN STUDIO, OR SUPER ADMIN GATEWAY) */
            <motion.div
              key="auth-card"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.35 }}
              className={`w-full max-w-[460px] p-8 md:p-10 rounded-3xl shadow-2xl backdrop-blur-2xl border ${
                portalType === 'superadmin' 
                  ? 'bg-gradient-to-br from-[#262309]/95 via-[#141305]/95 to-[#090803]/95 border-[#FFF515]/40 shadow-[0_0_50px_rgba(255,245,21,0.2)]' 
                  : portalType === 'admin'
                  ? 'bg-gradient-to-br from-[#262309]/95 via-[#141305]/95 to-[#090803]/95 border-[#B2AB0F]/45 shadow-[0_0_50px_rgba(178,171,15,0.22)]'
                  : 'bg-gradient-to-br from-[#232008]/95 via-[#141305]/95 to-[#090803]/95 border-[#FFF515]/30 shadow-[0_0_50px_rgba(255,245,21,0.18)]'
              }`}
            >
              {/* Portal Header Badge & Title */}
              <div className="mb-6 text-left">
                {portalType === 'superadmin' ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-amber-400 text-xs font-black uppercase tracking-wider">
                      <ShieldAlert size={16} />
                      <span>Master Security Clearance</span>
                    </div>
                    <h1 className="text-3xl font-black text-white font-outfit">Super Admin Portal</h1>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Authorize admin upload permissions, moderate database movies, and manage system operations.
                    </p>
                  </div>
                ) : portalType === 'admin' ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-[#FFF515] text-xs font-black uppercase tracking-wider">
                      <Film size={16} />
                      <span>Creator Studio Hub</span>
                    </div>
                    <h1 className="text-3xl font-black text-white font-outfit">Admin Studio Portal</h1>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Host movies, upload web series, and publish videos directly to the database.
                    </p>
                  </div>
                ) : (
                  <div>
                    <h1 className="text-3xl font-black text-white mb-1.5 font-outfit">
                      {isLogin ? 'Sign In' : 'Create Password'}
                    </h1>
                    <p className="text-xs text-gray-400">
                      {isLogin 
                        ? 'Enter your password to access your DC PLAY streaming account.' 
                        : 'Create a password to start your membership and receive 10 free tokens.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Portal Sub-Tabs: Sign In vs Register (for User and Admin) */}
              {portalType !== 'superadmin' && (
                <div className="flex border-b border-white/10 mb-6">
                  <button
                    type="button"
                    onClick={() => { setIsLogin(true); setPassword(''); setConfirmPassword(''); }}
                    className={`flex-1 pb-3 text-xs font-bold text-center border-b-2 transition-all uppercase tracking-wider ${
                      isLogin 
                        ? (portalType === 'admin' ? 'border-[#FFF515] text-[#FFF515]' : 'border-[#FFF515] text-white')
                        : 'border-transparent text-gray-500 hover:text-white'
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => { setIsLogin(false); setPassword(''); setConfirmPassword(''); }}
                    className={`flex-1 pb-3 text-xs font-bold text-center border-b-2 transition-all uppercase tracking-wider ${
                      !isLogin 
                        ? (portalType === 'admin' ? 'border-[#FFF515] text-[#FFF515]' : 'border-[#FFF515] text-white')
                        : 'border-transparent text-gray-500 hover:text-white'
                    }`}
                  >
                    {portalType === 'admin' ? 'Register Admin' : 'New Registration'}
                  </button>
                </div>
              )}

              {/* Real Auth Form */}
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Display Name</label>
                    <input 
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe / Studio Productions"
                      className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#FFF515] focus:outline-none rounded-xl px-4 text-white text-sm"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Email Address</label>
                  <div className="relative">
                    <input 
                      type="email"
                      value={username}
                      onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s/g, ''))}
                      placeholder={portalType === 'superadmin' ? 'superadmin@dcplayar.in' : 'user@example.com'}
                      required
                      className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#FFF515] focus:outline-none rounded-xl px-4 text-white text-sm font-medium"
                    />
                    <User className="absolute right-3.5 top-3.5 h-5 w-5 text-gray-500" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-bold text-gray-400 uppercase">Password</label>
                    {isLogin && !portalType && (
                      <button 
                        type="button"
                        onClick={() => { setStep('forgot-password'); setRecoveryEmail(username); }}
                        className="text-[11px] text-[#FFF515] hover:underline font-semibold"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#FFF515] focus:outline-none rounded-xl px-4 text-white text-sm font-medium"
                    />
                    <Lock className="absolute right-3.5 top-3.5 h-5 w-5 text-gray-500" />
                  </div>
                </div>

                {!isLogin && (
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Confirm Password</label>
                    <div className="relative">
                      <input 
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="w-full h-12 bg-white/10 border border-white/20 focus:border-[#FFF515] focus:outline-none rounded-xl px-4 text-white text-sm font-medium"
                      />
                      <Lock className="absolute right-3.5 top-3.5 h-5 w-5 text-gray-500" />
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full h-12 rounded-xl font-black text-sm uppercase tracking-wider transition-all duration-200 shadow-xl flex items-center justify-center space-x-2 mt-6 cursor-pointer ${
                    portalType === 'superadmin'
                      ? 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black shadow-[#FFF515]/25'
                      : portalType === 'admin'
                      ? 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black shadow-[#FFF515]/25'
                      : 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black shadow-[#FFF515]/25'
                  }`}
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <span>
                      {portalType === 'superadmin' 
                        ? 'Authorize Master Gateway' 
                        : portalType === 'admin'
                        ? (isLogin ? 'Access Admin Studio' : 'Register Admin Account')
                        : (isLogin ? 'Sign In' : 'Start Membership')}
                    </span>
                  )}
                </button>
              </form>

              {/* Demo Accounts Quick-Fill Section */}
              <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5">
                <div className="text-[10px] uppercase font-black tracking-wider text-gray-500 text-center">
                  Quick Demo Credentials (Click to Autofill)
                </div>

                {portalType === 'superadmin' ? (
                  <button
                    type="button"
                    onClick={() => fillDemoAccount('superadmin@dcplayar.in', 'Admin@123')}
                    className="w-full p-2 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-xl text-left flex items-center justify-between text-xs transition-colors"
                  >
                    <div>
                      <div className="font-bold text-amber-300">Master Super Admin</div>
                      <div className="text-[10px] text-gray-400">superadmin@dcplayar.in (Pass: Admin@123)</div>
                    </div>
                    <span className="text-[10px] bg-amber-400 text-black px-2 py-0.5 rounded font-black">Fill</span>
                  </button>
                ) : portalType === 'admin' ? (
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => fillDemoAccount('admin@dcplayar.in', 'Admin@123')}
                      className="w-full p-2 bg-[#FFF515]/10 hover:bg-[#FFF515]/20 border border-[#FFF515]/30 rounded-xl text-left flex items-center justify-between text-xs transition-colors"
                    >
                      <div>
                        <div className="font-bold text-[#FFF515]">Approved Admin (Upload Allowed)</div>
                        <div className="text-[10px] text-gray-400">admin@dcplayar.in (Pass: Admin@123)</div>
                      </div>
                      <span className="text-[10px] bg-[#FFF515] text-black px-2 py-0.5 rounded font-black">Fill</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fillDemoAccount('creator@dcplayar.in', 'Admin@123')}
                      className="w-full p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-left flex items-center justify-between text-xs transition-colors"
                    >
                      <div>
                        <div className="font-bold text-gray-300">Pending Admin (Upload Locked)</div>
                        <div className="text-[10px] text-gray-400">creator@dcplayar.in (Pass: Admin@123)</div>
                      </div>
                      <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded font-bold">Fill</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fillDemoAccount('user@dcplayar.in', 'User@123')}
                    className="w-full p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-left flex items-center justify-between text-xs transition-colors"
                  >
                    <div>
                      <div className="font-bold text-gray-200">Registered Viewer</div>
                      <div className="text-[10px] text-gray-400">user@dcplayar.in (Pass: User@123)</div>
                    </div>
                    <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded font-bold">Fill</span>
                  </button>
                )}
              </div>

              {/* Back to landing screen button */}
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => switchPortal(null)}
                  className="text-xs text-gray-500 hover:text-white transition-colors"
                >
                  ← Back to Main Home Screen
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Landing Footer & Dedicated Security Portal Switchers */}
      <footer className="relative z-10 w-full py-6 text-xs text-gray-400 border-t border-[#FFF515]/15 bg-gradient-to-t from-[#161404]/95 to-[#0a0903]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© 2026 DC PLAY. All rights reserved.</div>

          {/* Dedicated Portal Links for Admin and Super Admin */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] text-gray-600 uppercase font-black tracking-wider">Access Gateways:</span>
            <button
              onClick={() => switchPortal(null)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border ${
                !portalType 
                  ? 'bg-white/10 text-white border-white/20' 
                  : 'bg-transparent text-gray-400 border-white/10 hover:text-white'
              }`}
            >
              Streamer Portal
            </button>
            <button
              onClick={() => switchPortal('admin')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border flex items-center space-x-1 ${
                portalType === 'admin' 
                  ? 'bg-[#FFF515]/20 text-[#FFF515] border-[#FFF515]/40' 
                  : 'bg-transparent text-gray-400 border-white/10 hover:text-[#FFF515]'
              }`}
            >
              <Film size={12} />
              <span>Admin Studio (?portal=admin)</span>
            </button>
            <button
              onClick={() => switchPortal('superadmin')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border flex items-center space-x-1 ${
                portalType === 'superadmin' 
                  ? 'bg-amber-500/20 text-amber-300 border-amber-400/40' 
                  : 'bg-transparent text-gray-400 border-white/10 hover:text-amber-300'
              }`}
            >
              <Shield size={12} />
              <span>Super Admin (?portal=superadmin)</span>
            </button>
          </div>

          <div className="flex space-x-5 text-gray-500">
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Use</span>
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Statement</span>
            <span className="hover:text-white cursor-pointer transition-colors">FAQ Help</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Auth;
