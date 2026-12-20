import React, { useState, useEffect, useRef, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import toast from 'react-hot-toast';
import { 
  Play, 
  Plus, 
  ThumbsUp, 
  ChevronDown, 
  Search, 
  Bell, 
  User,
  X,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Info,
  Menu,
  Home,
  Film,
  Music,
  Users,
  Star,
  Clock,
  TrendingUp,
  Heart,
  History,
  Languages,
  Smile,
  Tv,
  Smartphone,
  HelpCircle,
  MessageCircle,
  Share2,
  Sun,
  Moon,
  Zap,
  Award,
  Calendar,
  BookOpen,
  Headphones,
  Download,
  Settings,
  LogOut,
  PlayCircle,
  Pause,
  SkipForward,
  Shuffle,
  Upload,
  Shield,
  Trash2,
  Edit,
  CreditCard,
  Check,
  CheckCircle,
  ClipboardList,
  BarChart3,
  Coins,
  UserCog,
  Megaphone,
  RefreshCw,
  Lock
} from 'lucide-react';
import YouTube from 'react-youtube';
import ProfileModal from "./components/ui/ProfileModal";
import UpgradePlanModal from "./components/ui/UpgradePlanModal";
import AdPlayer from "./components/ui/AdPlayer";

import { useTheme, useUser } from './contexts';

// Modern sleek Home Icon with doorway cutout
const ModernHomeIcon = ({ active, className = "w-4 h-4" }) => (
  <svg 
    className={`${className} transition-transform duration-200 group-hover:scale-110`} 
    viewBox="0 0 24 24" 
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M3 10.2L12 3l9 7.2V20a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10.2z" 
      fill={active ? 'currentColor' : 'none'} 
      stroke="currentColor" 
      strokeWidth={active ? "1.5" : "2"}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Enhanced Navbar Component
const Navbar = ({ onSearchClick, onNotificationClick, onMenuClick, currentSection, setCurrentSection, onSoundtracksClick, onActorsClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [showProfile, setShowProfile] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const lastScrollY = useRef(0);
  const { theme, toggleTheme } = useTheme();
  const { userData, userRole, setUserRole, currentUser, logout, selectedProfile } = useUser();

  const unreadCount = userData?.notifications?.filter(n => !n.read).length || 0;

  const navLinks = [
    { id: 'shows', label: 'Mini Drama', targetId: 'movies-section' },
    { id: 'movies', label: 'Movies', targetId: 'movies-section' },
    { id: 'series', label: 'Series', targetId: 'creator-showcase-section' },
    { id: 'anime', label: 'Anime', targetId: 'smart-categories-section' },
    { id: 'trailers', label: 'Trailers', targetId: 'home-section' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Visual styling threshold (glass effect, borders)
      setScrolled(currentScrollY > 60);

      // Always keep navbar visible near top of page
      if (currentScrollY <= 50) {
        setNavVisible(true);
      } else if (currentScrollY > lastScrollY.current + 8) {
        // Scrolling DOWN -> Hide navbar
        setNavVisible(false);
      } else if (currentScrollY < lastScrollY.current - 8) {
        // Scrolling UP -> Reveal navbar immediately
        setNavVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id, navId) => {
    if (navId) setActiveNav(navId);
    setNavVisible(true);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.nav 
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-[background-color,padding,border-color,box-shadow] duration-300 ${
          scrolled 
            ? 'bg-gradient-to-r from-[#1b1905]/95 via-[#121106]/92 to-[#1b1905]/95 backdrop-blur-2xl border-b border-[#FFF515]/25 shadow-[0_12px_40px_rgba(0,0,0,0.8)] py-3' 
            : 'bg-gradient-to-b from-[#1a1805]/95 via-[#0e0d04]/65 to-transparent py-4 md:py-5 backdrop-blur-[2px]'
        }`}
        initial={{ y: 0 }}
        animate={{ y: navVisible ? 0 : -120 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-[1720px] mx-auto flex items-center justify-between px-4 md:px-12">
          {/* Left: DC PLAY Brand Logo */}
          <div 
            onClick={() => scrollToSection('home-section', 'home')}
            className="flex items-center space-x-3 cursor-pointer group select-none"
          >
            <img
              src="/streamnest-images/DCPlay Logo.png"
              alt="DCPLAY Logo"
              className="w-9 h-9 rounded-xl object-cover border border-[#FFF515]/40 shadow-[0_0_18px_rgba(255,245,21,0.3)] group-hover:shadow-[0_0_26px_rgba(255,245,21,0.55)] group-hover:scale-105 transition-all duration-300"
            />
            <div className="flex items-center space-x-1 dcplay-wordmark text-2xl">
              <span className="text-white">DC</span>
              <span className="dcplay-wordmark-yellow">PLAY</span>
            </div>
            {userData?.kidsMode && (
              <span className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-black tracking-wider px-2.5 py-0.5 rounded-full uppercase flex items-center gap-1.5 shadow-[0_0_12px_rgba(16,185,129,0.25)]">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                Kids Mode
              </span>
            )}
          </div>
          
          {/* Center Floating Glass Pill Navigation */}
          <div className="hidden md:flex items-center space-x-1 bg-white/[0.06] hover:bg-white/[0.09] backdrop-blur-2xl border border-[#FFF515]/15 p-1.5 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-300">
            {/* Modern Home Icon Pill */}
            <button 
              onClick={() => scrollToSection('home-section', 'home')}
              className={`group relative flex items-center justify-center px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                activeNav === 'home'
                  ? 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black shadow-[0_0_18px_rgba(255,245,21,0.45)]'
                  : 'text-gray-300 hover:text-[#FFF515] hover:bg-white/10'
              }`}
              aria-label="Home"
              title="Home"
            >
              <ModernHomeIcon active={activeNav === 'home'} className="w-4 h-4" />
            </button>

            {navLinks.map((link) => {
              const isActive = activeNav === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.targetId, link.id)}
                  className={`relative px-3.5 md:px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black font-bold shadow-[0_0_18px_rgba(255,245,21,0.45)]'
                      : 'text-gray-300 hover:text-[#FFF515] hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right: Search, Login / User, Hamburger menu */}
          <div className="flex items-center space-x-3 md:space-x-4">
            <button 
              onClick={onSearchClick}
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#FFF515]/15 border border-white/10 hover:border-[#FFF515]/50 text-gray-300 hover:text-[#FFF515] flex items-center justify-center transition-all duration-200 hover:shadow-[0_0_15px_rgba(255,245,21,0.25)] hover:scale-105 active:scale-95"
              aria-label="Search"
              title="Search"
            >
              <Search size={18} />
            </button>
            
            {currentUser && !currentUser.isGuest ? (
              <div className="flex items-center space-x-3 bg-white/5 border border-[#FFF515]/20 rounded-full pl-3 pr-1 py-1 backdrop-blur-md">
                <div className="flex items-center space-x-2">
                  <span className="text-xs md:text-sm font-bold text-white max-w-[90px] truncate">
                    {currentUser.username}
                  </span>
                  {currentUser.role === 'viewer' && (
                    <span className="text-[11px] bg-[#FFF515]/15 border border-[#FFF515]/35 text-[#FFF515] px-2 py-0.5 rounded-full font-bold flex items-center space-x-1 shadow-inner">
                      <span>🪙</span>
                      <span>{currentUser.tokens !== undefined ? currentUser.tokens : 0}</span>
                    </span>
                  )}
                </div>
                <button 
                  onClick={() => setShowProfile(true)}
                  className="w-7 h-7 rounded-full overflow-hidden border border-[#FFF515]/60 hover:border-[#FFF515] hover:shadow-[0_0_12px_rgba(255,245,21,0.5)] transition-all"
                >
                  {currentUser.photoUrl ? (
                    <img src={currentUser.photoUrl} alt={currentUser.name || "Profile"} className="w-full h-full object-cover" />
                  ) : selectedProfile?.img ? (
                    <img src={selectedProfile.img} alt={selectedProfile?.name || "Profile"} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-[#FFF515] flex items-center justify-center text-black font-black text-xs">
                      {currentUser.username[0].toUpperCase()}
                    </div>
                  )}
                </button>
              </div>
            ) : (
              <button 
                onClick={logout}
                className="relative px-4 md:px-5 py-1.5 rounded-full text-xs md:text-sm font-extrabold tracking-wide text-black bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] shadow-[0_0_20px_rgba(255,245,21,0.35)] hover:shadow-[0_0_28px_rgba(255,245,21,0.55)] hover:scale-105 active:scale-95 transition-all duration-200 border border-[#FFF515]/60"
              >
                Sign In
              </button>
            )}
            
            <button 
              onClick={onMenuClick}
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25 text-gray-300 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
              aria-label="Menu"
              title="Menu"
            >
              <Menu size={19} />
            </button>
          </div>
        </div>
      </motion.nav>
      <ProfileModal open={showProfile} onClose={() => setShowProfile(false)} setCurrentSection={setCurrentSection} />
    </>
  );
};

// Enhanced Sidebar Component
// Enhanced Sidebar (now a Floating Menu Dropdown) Component
const Sidebar = ({ 
  onClose, 
  currentSection, 
  setCurrentSection,
  onOpenMyList,
  onOpenLanguages,
  onOpenHistory,
  onOpenTv,
  onOpenApp,
  onOpenHelp
}) => {
  const { userData, toggleKidsMode } = useUser();

  const kidsMode = userData?.kidsMode || false;

  const handleKidsToggle = (e) => {
    const checked = e.target.checked;
    if (toggleKidsMode) {
      toggleKidsMode(checked);
    }
  };

  const menuItems = [
    { id: 'mylist', icon: Plus, label: 'My List', action: onOpenMyList },
    { id: 'languages', icon: Languages, label: 'Language Preferences', action: onOpenLanguages },
    { id: 'history', icon: History, label: 'Watch History', action: onOpenHistory },
    { 
      id: 'kidsmode', 
      icon: Smile, 
      label: 'Kids Mode', 
      isToggle: true, 
      checked: kidsMode, 
      onChange: handleKidsToggle,
      description: 'Enable content for users under 13 by turning it on.'
    },
    { id: 'tv', icon: Tv, label: 'Activate TV', action: onOpenTv },
    { id: 'app', icon: Smartphone, label: 'Download App', action: onOpenApp },
    { id: 'help', icon: HelpCircle, label: 'Help Center', action: onOpenHelp },
  ];

  return (
    <AnimatePresence>
      {/* Transparent click-outside overlay */}
      <motion.div
        className="fixed inset-0 z-40 bg-transparent cursor-default"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.div
        className="fixed right-4 md:right-16 top-20 w-[350px] bg-black/60 backdrop-blur-xl border border-white/10 rounded-[22px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-5 py-6 text-white z-50 overflow-hidden"
        initial={{ opacity: 0, y: -15, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -15, scale: 0.95 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            
            if (item.isToggle) {
              return (
                <div 
                  key={item.id}
                  className="flex flex-col px-3 py-1.5 hover:bg-white/5 rounded-xl transition-all duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Icon className="text-gray-300 w-5 h-5 stroke-[1.8]" />
                      <span className="font-semibold text-[15px] tracking-wide text-white">{item.label}</span>
                    </div>
                    {/* Toggle Switch matching the screenshot styling */}
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={item.checked} 
                        onChange={item.onChange} 
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-[#3e3c25] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white peer-checked:after:bg-black after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FFF515] border border-white/10"></div>
                    </label>
                  </div>
                  {item.description && (
                    <span className="text-[11px] text-[#71717a] mt-1.5 font-medium leading-relaxed pl-9 pr-2">
                      {item.description}
                    </span>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => {
                  item.action();
                  onClose();
                }}
                className="w-full flex items-center space-x-4 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-all duration-200 text-left group"
              >
                <Icon className="text-gray-300 group-hover:text-white w-5 h-5 stroke-[1.8] transition-colors" />
                <span className="font-semibold text-[15px] tracking-wide text-white group-hover:text-white transition-colors">{item.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// AI Assistant Chatbot Component
const ChatbotDrawer = ({ onClose, movies }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I am your DC Assistant. I can help you find movies, shows, or recommend things based on your mood. What would you like to watch today?", sender: 'bot' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [typing, setTyping] = useState(false);

  const handleSend = (textToSend) => {
    const text = textToSend || inputVal;
    if (!text.trim()) return;

    setMessages(prev => [...prev, { id: Date.now(), text, sender: 'user' }]);
    if (!textToSend) setInputVal('');
    setTyping(true);

    setTimeout(() => {
      let reply = "I'm not sure about that one, but here are some of our popular titles like 'Maidaan', 'Stranger Things', or some awesome anime series!";
      const query = text.toLowerCase();

      if (query.includes('action')) {
        reply = "Looking for action? I highly recommend watching 'Avatar: The Way of Water' or 'The Witcher'! They have amazing sequences.";
      } else if (query.includes('comedy')) {
        reply = "In the mood for laughs? Check out 'Wednesday' or 'Stranger Things' for some hilarious interactions and comedy.";
      } else if (query.includes('anime') || query.includes('hindi')) {
        reply = "Anime now in Hindi is trending! Check out 'My Hero Academia', 'Dandadan', 'Hunter x Hunter', or 'Demon Slayer' in our dedicated Anime section.";
      } else if (query.includes('trending') || query.includes('hot') || query.includes('popular')) {
        reply = "Right now, the biographical sports drama 'Maidaan' is hot and trending! You can play it right from the top banner.";
      } else if (query.includes('jio') || query.includes('tv') || query.includes('device')) {
        reply = "You can watch DC PLAY on androidtv, firetv, LG webOS, Samsung, Cloud TV, Jio Set-Top Box, or mobile devices! Click 'more' in the top right banner to see all compatible platforms.";
      } else if (query.includes('free') || query.includes('ad') || query.includes('token') || query.includes('register')) {
        reply = "Guests and Free Plan users watch streams with ads. Registered users get 10 tokens upon registration to watch 1 movie ad-free! Buy a subscription afterwards to watch ad-free forever.";
      } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
        reply = "Hello! How can I assist you with your streaming list today? Try asking me to recommend 'action' or 'anime'!";
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: reply, sender: 'bot' }]);
      setTyping(false);
    }, 800);
  };

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed right-0 top-0 h-screen w-full max-w-[380px] bg-gradient-to-br from-[#232008]/95 via-[#131205]/95 to-[#090803]/95 border-l border-[#FFF515]/25 backdrop-blur-xl z-[999] shadow-2xl flex flex-col justify-between select-none text-white"
    >
      <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/40">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 bg-[#FFF515] rounded-full flex items-center justify-center p-1.5 shadow-lg shadow-[#FFF515]/20">
            <div className="w-full h-full bg-black rounded-full flex flex-col items-center justify-center relative p-[2px]">
              <div className="flex space-x-[2px] mt-0.5">
                <span className="w-1 h-1 bg-[#FFF515] rounded-full" />
                <span className="w-1 h-1 bg-[#FFF515] rounded-full" />
              </div>
              <div className="w-2.5 h-1 border-b-[1.5px] border-[#FFF515] rounded-b-full" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-tight">DC AI Assistant</h3>
            <span className="text-[10px] text-green-400 font-semibold flex items-center">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1 animate-pulse" />
              Online
            </span>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
              msg.sender === 'user'
                ? 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black font-semibold rounded-br-none shadow-md shadow-[#FFF515]/15'
                : 'bg-white/5 border border-white/5 text-gray-200 rounded-bl-none'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/5 rounded-2xl rounded-bl-none px-4 py-2.5 text-xs text-gray-400 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-white/5 bg-black/20 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {["Recommend anime", "What is trending?", "Free Plan Ads info"].map((sug) => (
            <button
              key={sug}
              onClick={() => handleSend(sug)}
              className="text-[10px] font-bold bg-white/5 hover:bg-white/10 border border-white/5 text-gray-300 px-2.5 py-1 rounded-full transition-colors"
            >
              {sug}
            </button>
          ))}
        </div>

        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center space-x-2"
        >
          <input 
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Ask me anything..."
            className="flex-1 h-10 bg-white/5 border border-white/10 focus:border-[#FFF515] focus:outline-none rounded-xl px-3.5 text-xs text-white placeholder-gray-500 transition-colors"
          />
          <button 
            type="submit"
            className="h-10 px-4 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black text-xs rounded-xl shadow-lg transition-colors"
          >
            Send
          </button>
        </form>
      </div>
    </motion.div>
  );
};

// Enhanced Hero Section matching the MXPlayer screenshot layout with auto-scrolling
const HeroSection = ({ movies, onPlayClick, imageBaseUrl, onDevicesClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showChatbot, setShowChatbot] = useState(false);
  const { theme } = useTheme();
  const { userData, updateUserData } = useUser();
  
  const activeMovies = (movies && movies.length > 0) ? movies : [
    {
      title: "Maidaan",
      backdrop_path: "/zqLWsOw9RaVjtI1ke8rQocv3ODJ.jpg",
      overview: "Maidaan recounts the true story of India's greatest football coach from 1952 to 1962. It's about his passion and hard work. Coach Syed Abdul Rahim builds a great...",
      original_language: "hi"
    }
  ];

  const currentMovie = activeMovies[currentIndex % activeMovies.length];
  const title = currentMovie?.title || currentMovie?.name || "Maidaan";
  const backdropUrl = currentMovie?.backdrop_path 
    ? `${imageBaseUrl}${currentMovie.backdrop_path}` 
    : 'https://image.tmdb.org/t/p/original/zqLWsOw9RaVjtI1ke8rQocv3ODJ.jpg';

  // Auto-scroll every 2 seconds, resets when currentIndex changes
  useEffect(() => {
    if (activeMovies.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeMovies.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [currentIndex, activeMovies.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeMovies.length) % activeMovies.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeMovies.length);
  };

  const getGenreNames = (genreIds) => {
    const genreMap = {
      28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy",
      80: "Crime", 99: "Documentary", 18: "Drama", 10751: "Family",
      14: "Fantasy", 36: "History", 27: "Horror", 10402: "Music",
      9648: "Mystery", 10749: "Romance", 878: "Sci-Fi", 10770: "TV Movie",
      53: "Thriller", 10752: "War", 37: "Western"
    };
    if (!genreIds || genreIds.length === 0) return "Drama";
    return genreIds.map(id => genreMap[id]).filter(Boolean).slice(0, 3).join(", ");
  };

  // Specific text overrides to match the screenshot exactly for Maidaan
  const isMaidaan = title.toLowerCase() === 'maidaan';
  const subtitleText = isMaidaan 
    ? "Hindi, Tamil, Telugu, Malayalam | Historical, Sports, Drama"
    : `${currentMovie.original_language === 'hi' ? 'Hindi' : 'English'} | ${getGenreNames(currentMovie.genre_ids)}`;
  const descriptionText = isMaidaan
    ? "Maidaan recounts the true story of India's greatest football coach from 1952 to 1962. It's about his passion and hard work. Coach Syed Abdul Rahim builds a great..."
    : currentMovie?.overview || "No overview available.";

  const handleAddToList = () => {
    if (!currentMovie?.id) {
      toast.success(`Added "${title}" to My List!`);
      return;
    }
    const alreadyInList = userData?.favorites?.includes(currentMovie.id);
    if (alreadyInList) {
      toast.success(`"${title}" is already in your List!`);
    } else {
      const updatedFavorites = [...(userData?.favorites || []), currentMovie.id];
      updateUserData({ favorites: updatedFavorites });
      toast.success(`Added "${title}" to My List!`);
    }
  };

  const handleSettingsClick = () => {
    toast.success("Player Settings: Audio & Video quality set to Auto (1080p).");
  };

  const handleMascotClick = () => {
    setShowChatbot(true);
  };

  return (
    <div className="relative h-screen flex items-center overflow-hidden bg-black select-none">
      {/* Background Backdrop Image */}
      <div 
        key={currentIndex}
        className="absolute inset-0 bg-cover bg-center transform scale-105 transition-all duration-700 ease-in-out"
        style={{
          backgroundImage: `url(${backdropUrl})`,
        }}
      >
        {/* Gradients to blend cinematic backdrop */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />
      </div>

      {/* U/A 13+ Rating Badge (Top Left) */}
      <div className="absolute top-24 left-4 md:left-16 z-20 flex items-center space-x-2 bg-black/55 backdrop-blur-xl border border-[#FFF515]/25 px-3.5 py-1.5 rounded-full text-white font-bold text-xs tracking-wider shadow-xl">
        <span className="w-2 h-2 rounded-full bg-[#FFF515] animate-pulse" />
        <span>U/A 13+</span>
        <span className="text-white/30">•</span>
        <span className="text-gray-300 font-semibold text-[11px]">4K ULTRA HD</span>
      </div>

      {/* Watch Devices availability chip (Top Right) */}
      <div 
        onClick={onDevicesClick}
        className="absolute top-24 right-4 md:right-16 z-20 hidden sm:flex items-center space-x-2.5 bg-black/55 hover:bg-black/75 backdrop-blur-xl border border-white/10 hover:border-[#FFF515]/40 px-4 py-1.5 rounded-full text-xs font-semibold text-gray-300 hover:text-white cursor-pointer shadow-xl transition-all duration-300 group"
      >
        <span className="text-gray-400 group-hover:text-[#FFF515] transition-colors">Available on</span>
        <div className="flex items-center space-x-1.5 text-white font-bold">
          <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] tracking-wide">Android TV</span>
          <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] tracking-wide">Fire TV</span>
          <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] tracking-wide">Samsung</span>
          <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] tracking-wide">LG</span>
        </div>
        <span className="text-[#FFF515] font-extrabold text-xs group-hover:translate-x-0.5 transition-transform">+more</span>
      </div>

      {/* AI Concierge Floating Trigger (Right Middle Border) */}
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 z-30">
        <div 
          onClick={handleMascotClick}
          className="group flex items-center space-x-2.5 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] pl-3.5 pr-2 py-2.5 rounded-l-2xl shadow-[0_4px_24px_rgba(255,245,21,0.4)] border border-r-0 border-black/15 hover:scale-105 cursor-pointer transition-all duration-300"
          title="DC AI Concierge"
        >
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-black uppercase tracking-wider text-black">DC AI</span>
            <span className="text-[9px] text-black/75 font-bold -mt-0.5">Assistant</span>
          </div>
          <div className="w-8 h-8 rounded-xl bg-black border border-black/40 flex items-center justify-center text-[#FFF515] shadow-inner group-hover:rotate-12 transition-transform duration-300">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 2L14.4 7.2L20 8.4L16 12.4L17 18L12 15.2L7 18L8 12.4L4 8.4L9.6 7.2L12 2Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Left Area: Content details */}
      <div className="relative z-10 px-4 md:px-16 max-w-3xl mt-12">
        {/* Main bold title: Cinematic Display Typography */}
        <motion.h1 
          key={`title-${currentIndex}`}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase mb-4 text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)] font-outfit leading-none"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {title}
        </motion.h1>
        
        {/* Subtitle & Metadata pills */}
        <motion.div
          key={`sub-${currentIndex}`}
          className="flex items-center flex-wrap gap-2.5 mb-4 text-xs md:text-sm font-semibold text-gray-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="bg-[#FFF515]/15 text-[#FFF515] border border-[#FFF515]/35 px-2.5 py-0.5 rounded-full font-bold text-xs flex items-center space-x-1 shadow-sm">
            <Star size={12} className="fill-[#FFF515] text-[#FFF515] inline mr-1" />
            <span>{currentMovie?.vote_average ? currentMovie.vote_average.toFixed(1) : '8.6'}</span>
          </span>
          <span className="bg-white/10 backdrop-blur-md border border-white/15 px-2.5 py-0.5 rounded-full text-xs font-medium text-gray-200">
            {subtitleText}
          </span>
          <span className="bg-white/5 border border-white/10 px-2 py-0.5 rounded text-[11px] font-bold text-gray-400 uppercase tracking-wider">
            HDR
          </span>
        </motion.div>
        
        {/* Movie Overview Description */}
        <motion.p 
          key={`desc-${currentIndex}`}
          className="text-gray-200 text-sm md:text-base mb-8 leading-relaxed max-w-2xl font-normal drop-shadow-md line-clamp-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {descriptionText}
        </motion.p>

        {/* Buttons Row */}
        <motion.div 
          className="flex flex-wrap items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Primary Play Button (DCPlay Brand Electric Yellow) */}
          <button 
            onClick={() => onPlayClick && onPlayClick(currentMovie)}
            className="flex items-center space-x-3 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black px-8 py-3.5 rounded-full font-black text-base shadow-[0_4px_24px_rgba(255,245,21,0.35)] hover:shadow-[0_8px_32px_rgba(255,245,21,0.55)] hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Play size={18} className="fill-black text-black translate-x-[0.5px]" />
            <span>Play</span>
          </button>
          
          {/* More Info Button (Frosted glass) */}
          <button 
            onClick={() => onPlayClick && onPlayClick(currentMovie)}
            className="flex items-center space-x-2 bg-white/15 hover:bg-white/25 text-white px-7 py-3.5 rounded-full font-bold text-base backdrop-blur-xl border border-white/20 hover:border-[#FFF515]/50 shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Info size={18} />
            <span>More Info</span>
          </button>
          
          {/* Add to My List Button */}
          <button 
            onClick={handleAddToList}
            className="w-12 h-12 rounded-full bg-black/50 hover:bg-[#FFF515]/20 border border-white/20 hover:border-[#FFF515] backdrop-blur-xl flex items-center justify-center text-white hover:text-[#FFF515] transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
            title="Add to My List"
            aria-label="Add to My List"
          >
            <Plus size={20} className="stroke-[2.5]" />
          </button>
        </motion.div>
      </div>

      {/* Center Bottom Page Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-2 z-20 bg-black/50 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#FFF515]/15 shadow-lg">
        {activeMovies.map((_, idx) => (
          <div 
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${
              idx === currentIndex ? 'w-7 bg-[#FFF515] shadow-[0_0_8px_rgba(255,245,21,0.65)]' : 'w-2 bg-white/30 hover:bg-[#FFF515]/60'
            }`}
          />
        ))}
      </div>

      {/* Right Bottom Carousel navigation & settings controls */}
      <div className="absolute bottom-8 right-4 md:right-16 flex items-center space-x-2.5 z-20">
        <button 
          onClick={handlePrev}
          className="w-10 h-10 rounded-full bg-black/50 hover:bg-white/20 border border-white/15 hover:border-white/30 backdrop-blur-xl flex items-center justify-center text-white transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
          aria-label="Previous billboard"
        >
          <ChevronLeft size={20} className="text-white" />
        </button>
        
        <button 
          onClick={handleNext}
          className="w-10 h-10 rounded-full bg-black/50 hover:bg-white/20 border border-white/15 hover:border-white/30 backdrop-blur-xl flex items-center justify-center text-white transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
          aria-label="Next billboard"
        >
          <ChevronRight size={20} className="text-white" />
        </button>

        <button 
          onClick={() => onPlayClick && onPlayClick(currentMovie)}
          className="w-10 h-10 rounded-full bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black flex items-center justify-center shadow-[0_0_15px_rgba(255,245,21,0.45)] hover:scale-105 active:scale-95 transition-all duration-200"
          aria-label="Play trailer"
        >
          <Play size={15} className="fill-black text-black translate-x-[0.5px]" />
        </button>

        <button 
          onClick={handleSettingsClick}
          className="w-10 h-10 rounded-full bg-black/50 hover:bg-white/20 border border-white/15 hover:border-white/30 backdrop-blur-xl flex items-center justify-center text-white transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
          aria-label="Player settings"
        >
          <UserCog size={18} className="text-white" />
        </button>
      </div>

      <AnimatePresence>
        {showChatbot && (
          <ChatbotDrawer onClose={() => setShowChatbot(false)} movies={activeMovies} />
        )}
      </AnimatePresence>
    </div>
  );
};

// Trending Meter Component
const TrendingMeter = ({ score, size = 60 }) => {
  const { theme } = useTheme();
  
  return (
    <div className={`w-${size} h-${size}`}>
      <CircularProgressbar
        value={score}
        text={`${score}%`}
        styles={buildStyles({
          textSize: '20px',
          pathColor: score > 80 ? '#10b981' : score > 60 ? '#f59e0b' : '#ef4444',
          textColor: theme === 'dark' ? '#ffffff' : '#1f2937',
          trailColor: theme === 'dark' ? '#374151' : '#e5e7eb',
          backgroundColor: 'transparent',
        })}
      />
    </div>
  );
};

// Enhanced Movie Card with glassmorphism and trending meter
const MovieCard = ({ movie, onMovieClick, imageBaseUrl, index, showTrendingMeter = false, showProgress = false, isLandscape = false }) => {
  const [hovered, setHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { theme } = useTheme();
  
  const title = movie.title || movie.name;
  const posterUrl = movie.poster_path && !imageError 
    ? (movie.poster_path.startsWith('http') ? movie.poster_path : `${imageBaseUrl}${movie.poster_path}`)
    : (isLandscape ? '/api/placeholder/400/225' : '/api/placeholder/300/450');

  // Badges logic
  const idMod = movie.id ? (movie.id % 7) : 0;
  const isHot = idMod === 0 || idMod === 4 || movie.vote_average > 8.0 || movie.is_hot;
  
  const badgeType = movie.custom_badge ? null : (
    idMod === 1 ? 'NEW SERIES' : 
    idMod === 2 ? 'SEASON FINALE' : 
    idMod === 3 ? 'TOP 10' : 
    idMod === 5 ? 'TRENDING' : null
  );

  return (
    <motion.div
      className={`relative ${isLandscape ? 'min-w-[180px] md:min-w-[250px]' : 'min-w-[190px] md:min-w-[240px]'} cursor-pointer group select-none`}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onMovieClick(movie)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.4) }}
      whileHover={{ y: -6, zIndex: 10 }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/10 group-hover:border-[#FFF515]/60 shadow-xl group-hover:shadow-[0_16px_36px_rgba(255,245,21,0.18)] transition-all duration-300">
        <img
          src={posterUrl}
          alt={title}
          className={`w-full ${isLandscape ? 'h-[110px] md:h-[150px]' : 'h-[285px] md:h-[360px]'} object-cover transition-transform duration-500 group-hover:scale-105`}
          onError={() => setImageError(true)}
        />
        
        {/* Hot tag overlay (Top Left) */}
        {isHot && (
          <div className="absolute top-2.5 left-2.5 z-20 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black text-[9px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider shadow-md backdrop-blur-md border border-black/15 flex items-center space-x-1">
            <span>🔥</span>
            <span>HOT</span>
          </div>
        )}

        {/* Dynamic Badge overlay */}
        {badgeType && (
          <div className={`absolute z-20 ${
            badgeType === 'SEASON FINALE' 
              ? 'bottom-3 left-1/2 transform -translate-x-1/2' 
              : 'top-2.5 right-2.5'
          }`}>
            <span className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full tracking-wider shadow-md backdrop-blur-md border ${
              badgeType === 'TOP 10' 
                ? 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black border-[#EDE200] font-black' 
                : badgeType === 'TRENDING'
                ? 'bg-black/80 text-[#FFF515] border-[#FFF515]/50'
                : 'bg-black/75 border-[#FFF515]/40 text-[#FFF85A]'
            }`}>
              {badgeType}
            </span>
          </div>
        )}

        {/* Custom badge for special categories */}
        {movie.custom_badge && (
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 z-20">
            <span className="text-[9px] font-black uppercase bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black px-3 py-0.5 rounded-full tracking-wider shadow-md border border-black/10 backdrop-blur-md">
              {movie.custom_badge}
            </span>
          </div>
        )}

        {/* Trending Meter */}
        {showTrendingMeter && movie.trending_score && !badgeType && (
          <div className="absolute top-2.5 right-2.5 z-20">
            <div className="w-10 h-10">
              <TrendingMeter score={movie.trending_score} size={10} />
            </div>
          </div>
        )}

        {/* Progress Bar */}
        {showProgress && movie.watch_progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-zinc-800">
            <div 
              className="h-full bg-gradient-to-r from-[#B2AB0F] to-[#FFF515] transition-all duration-300"
              style={{ width: `${movie.watch_progress}%` }}
            />
          </div>
        )}
        
        <AnimatePresence>
          {hovered && (
            <motion.div
              className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/25 backdrop-blur-[2px] flex flex-col justify-end ${isLandscape ? 'p-3' : 'p-5'}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-white">
                {/* Circular Play Button */}
                <div className="mb-3 flex justify-center">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black flex items-center justify-center shadow-[0_4px_20px_rgba(255,245,21,0.45)] hover:scale-110 active:scale-95 transition-transform duration-200">
                    <Play size={18} className="fill-black translate-x-[1px]" />
                  </div>
                </div>

                <h3 className={`${isLandscape ? 'text-xs mb-1' : 'text-base mb-1.5'} font-extrabold text-center drop-shadow-md line-clamp-1 font-outfit tracking-wide`}>
                  {title}
                </h3>

                <div className="flex items-center justify-center space-x-2.5 mb-3 text-xs">
                  <div className="flex items-center space-x-1 bg-[#FFF515]/15 border border-[#FFF515]/30 px-2 py-0.5 rounded-full text-[#FFF515] font-bold">
                    <Star size={11} className="fill-[#FFF515]" />
                    <span>{movie.vote_average ? movie.vote_average.toFixed(1) : '8.2'}</span>
                  </div>
                  {movie.trending_score && (
                    <div className="flex items-center space-x-1 bg-emerald-500/15 border border-emerald-500/25 px-2 py-0.5 rounded-full text-emerald-300 font-bold">
                      <TrendingUp size={11} />
                      <span>{movie.trending_score}%</span>
                    </div>
                  )}
                  <span className="bg-white/10 px-1.5 py-0.5 rounded text-[10px] text-gray-300 font-bold">
                    HD
                  </span>
                </div>

                <div className="flex justify-center space-x-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); toast.success(`Added "${title}" to list!`); }}
                    className="w-8 h-8 bg-white/15 hover:bg-white/30 border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95"
                    title="Add to My List"
                  >
                    <Plus size={14} className="stroke-[2.5]" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); toast.success(`Liked "${title}"!`); }}
                    className="w-8 h-8 bg-white/15 hover:bg-white/30 border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95"
                    title="I like this"
                  >
                    <ThumbsUp size={14} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); toast.success(`Link copied!`); }}
                    className="w-8 h-8 bg-white/15 hover:bg-white/30 border border-white/20 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95"
                    title="Share"
                  >
                    <Share2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

// Continue Watching Component
const ContinueWatching = ({ movies, onMovieClick, imageBaseUrl }) => {
  const scrollRef = useRef(null);
  const { theme } = useTheme();

  if (!movies || movies.length === 0) return null;

  return (
    <div className="px-4 md:px-16 mb-12 relative group">
      <div className="flex items-center space-x-2.5 mb-4">
        <div className="w-1 h-6 bg-gradient-to-b from-[#FFF515] to-[#B2AB0F] rounded-full shadow-[0_0_10px_rgba(255,245,21,0.45)]" />
        <Clock className="text-[#FFF515]" size={20} />
        <h2 className="text-xl md:text-2xl font-black tracking-tight text-white font-outfit">Continue Watching</h2>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex space-x-5 overflow-x-auto scrollbar-hide py-2 px-1"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {movies.map((movie, index) => (
          <div key={movie.id} className="relative min-w-[280px] md:min-w-[320px]">
            <MovieCard
              movie={movie}
              onMovieClick={onMovieClick}
              imageBaseUrl={imageBaseUrl}
              index={index}
              showProgress={true}
              isLandscape={true}
            />
            <div className="mt-2.5 px-1">
              <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
                <span className="text-[#FFF515] font-bold">{movie.watch_progress}% watched</span>
                <span>{movie.runtime ? `${Math.round((movie.runtime * (100 - movie.watch_progress)) / 100)}m left` : '32m left'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// AI Recommendations Component
const AIRecommendations = ({ movies, onMovieClick, imageBaseUrl }) => {
  const { theme } = useTheme();

  if (!movies || movies.length === 0) return null;

  return (
    <div className="px-4 md:px-16 mb-12 relative group">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2.5">
          <div className="w-1 h-6 bg-gradient-to-b from-[#FFF515] to-[#B2AB0F] rounded-full shadow-[0_0_10px_rgba(255,245,21,0.45)]" />
          <Zap className="text-[#FFF515]" size={20} />
          <h2 className="text-xl md:text-2xl font-black tracking-tight text-white font-outfit">AI Picks for You</h2>
          <span className="px-2.5 py-0.5 bg-[#FFF515]/15 border border-[#FFF515]/35 text-[#FFF515] rounded-full text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
            Personalized
          </span>
        </div>
      </div>
      
      <div 
        className="flex space-x-5 overflow-x-auto scrollbar-hide py-2 px-1"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {movies.map((movie, index) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onMovieClick={onMovieClick}
            imageBaseUrl={imageBaseUrl}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

// Smart Categories Component
const SmartCategories = ({ categories, onMovieClick, imageBaseUrl }) => {
  const { theme } = useTheme();

  const categoryIcons = {
    'Comfort Movies': Heart,
    'Weekend Binge': Calendar,
    'Hidden Gems': Award
  };

  const categoryGradients = {
    'Comfort Movies': 'from-[#FFF85A] to-[#B2AB0F]',
    'Weekend Binge': 'from-emerald-400 to-teal-600',
    'Hidden Gems': 'from-[#FFF515] to-[#7E790A]'
  };

  const categoryColors = {
    'Comfort Movies': 'text-[#FFF85A]',
    'Weekend Binge': 'text-emerald-400',
    'Hidden Gems': 'text-[#FFF515]'
  };

  return (
    <div className="space-y-12">
      {Object.entries(categories).map(([categoryName, movies]) => {
        if (!movies || movies.length === 0) return null;
        
        const Icon = categoryIcons[categoryName] || Star;
        const colorClass = categoryColors[categoryName] || 'text-[#FFF515]';
        const gradClass = categoryGradients[categoryName] || 'from-[#FFF515] to-[#B2AB0F]';
        
        return (
          <div key={categoryName} className="px-4 md:px-16 relative group">
            <div className="flex items-center space-x-2.5 mb-4">
              <div className={`w-1 h-6 bg-gradient-to-b ${gradClass} rounded-full shadow-[0_0_10px_rgba(255,245,21,0.35)]`} />
              <Icon className={colorClass} size={20} />
              <h2 className="text-xl md:text-2xl font-black tracking-tight text-white font-outfit">{categoryName}</h2>
              <span className="px-2.5 py-0.5 bg-white/5 border border-white/10 text-gray-300 rounded-full text-[10px] font-black uppercase tracking-wider backdrop-blur-md">
                Curated
              </span>
            </div>
            
            <div 
              className="flex space-x-5 overflow-x-auto scrollbar-hide py-2 px-1"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {movies.slice(0, 10).map((movie, index) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onMovieClick={onMovieClick}
                  imageBaseUrl={imageBaseUrl}
                  index={index}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Enhanced Content Row
const ContentRow = ({ title, movies, onMovieClick, imageBaseUrl, showTrendingMeter = false, onViewAll, isLandscape = false }) => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { theme } = useTheme();

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 1000;
    
    if (direction === 'left') {
      container.scrollLeft -= scrollAmount;
    } else {
      container.scrollLeft += scrollAmount;
    }
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    setCanScrollLeft(container.scrollLeft > 0);
    setCanScrollRight(
      container.scrollLeft < container.scrollWidth - container.clientWidth
    );
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      handleScroll();
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [movies]);

  if (!movies || movies.length === 0) return null;

  return (
    <div className="px-4 md:px-16 mb-12 relative group">
      <div className="flex items-center justify-between mb-4">
        {onViewAll ? (
          <button
            onClick={() => onViewAll(title, movies)}
            className="flex items-center space-x-2.5 group/viewall text-left"
          >
            <div className="w-1 h-6 bg-gradient-to-b from-[#FFF515] to-[#B2AB0F] rounded-full shadow-[0_0_10px_rgba(255,245,21,0.45)]" />
            <h2 className="text-xl md:text-2xl font-black tracking-tight text-white group-hover/viewall:text-[#FFF515] transition-colors duration-200 font-outfit">
              {title}
            </h2>
            <div className="flex items-center text-[#FFF515] text-xs md:text-sm font-bold pl-2 opacity-80 group-hover/viewall:opacity-100 transition-all">
              <span className="hidden sm:inline mr-1">Explore All</span>
              <ChevronRight size={16} className="stroke-[3] transition-transform duration-200 group-hover/viewall:translate-x-1" />
            </div>
          </button>
        ) : typeof title === 'string' ? (
          <div className="flex items-center space-x-2.5">
            <div className="w-1 h-6 bg-gradient-to-b from-[#FFF515] to-[#B2AB0F] rounded-full shadow-[0_0_10px_rgba(255,245,21,0.45)]" />
            <h2 className="text-xl md:text-2xl font-black tracking-tight text-white font-outfit">{title}</h2>
          </div>
        ) : (
          title
        )}
      </div>
      
      <div className="relative">
        {/* Enhanced Navigation Arrows */}
        <AnimatePresence>
          {canScrollLeft && (
            <motion.button
              className="absolute -left-3 top-1/2 transform -translate-y-1/2 z-20 bg-black/75 hover:bg-black/95 text-white backdrop-blur-xl p-3.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-2xl border border-white/20 hover:scale-110 active:scale-95"
              onClick={() => scroll('left')}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              aria-label="Scroll left"
            >
              <ChevronLeft size={22} className="stroke-[2.5]" />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {canScrollRight && (
            <motion.button
              className="absolute -right-3 top-1/2 transform -translate-y-1/2 z-20 bg-black/75 hover:bg-black/95 text-white backdrop-blur-xl p-3.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-2xl border border-white/20 hover:scale-110 active:scale-95"
              onClick={() => scroll('right')}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              aria-label="Scroll right"
            >
              <ChevronRight size={22} className="stroke-[2.5]" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Movies Container */}
        <div
          ref={scrollRef}
          className="flex space-x-5 overflow-x-auto scrollbar-hide py-2 px-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie, index) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onMovieClick={onMovieClick}
              imageBaseUrl={imageBaseUrl}
              index={index}
              showTrendingMeter={showTrendingMeter}
              isLandscape={isLandscape}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// Enhanced Movie Modal with Community Features
const MovieModal = ({ movie, onClose, imageBaseUrl }) => {
  const [muted, setMuted] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const { theme } = useTheme();
  const { userData, updateUserData, currentUser, setCurrentUser, setSubscription } = useUser();

  const isGuest = currentUser?.isGuest;
  const isPremium = currentUser?.subscription && currentUser?.subscription !== 'Free Plan';

  const [watchReady, setWatchReady] = useState(false);
  const [needsAd, setNeedsAd] = useState(false);
  const [adPlaying, setAdPlaying] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [watchChecked, setWatchChecked] = useState(false);
  const [adSupported, setAdSupported] = useState(false);
  const [showMidRoll, setShowMidRoll] = useState(false);
  const [pendingCoinView, setPendingCoinView] = useState(false);
  const [coinViewCompleted, setCoinViewCompleted] = useState(false);
  const mainVideoRef = useRef(null);

  // Check watch access on mount
  useEffect(() => {
    const checkWatchAccess = async () => {
      if (isPremium || currentUser?.role === 'admin' || currentUser?.role === 'creator') {
        setWatchReady(true);
        setWatchChecked(true);
        return;
      }

      if (isGuest) {
        setAdSupported(true);
        setNeedsAd(true);
        setWatchChecked(true);
        return;
      }

      if (!currentUser?.username || currentUser.isGuest) {
        setNeedsAd(true);
        setWatchChecked(true);
        return;
      }

      try {
        const res = await fetch('http://localhost:5000/api/user/start-watch', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-username': currentUser.username,
          },
        });
        if (res.ok) {
          const data = await res.json();
          setCurrentUser(data.user);
          localStorage.setItem('currentUser', JSON.stringify(data.user));

          if (data.watchMode === 'ad-free-coins') {
            setPendingCoinView(true);
            toast.success('Enjoy your 1 ad-free view! Coins will be used when you finish watching.', { duration: 4000 });
            setWatchReady(true);
          } else if (data.watchMode === 'with-ads') {
            setAdSupported(true);
            if (data.showUpgrade) {
              setShowUpgrade(true);
            } else {
              setNeedsAd(true);
            }
          } else {
            setWatchReady(true);
          }
        } else {
          setNeedsAd(true);
        }
      } catch (error) {
        console.error('Watch access check failed:', error);
        setNeedsAd(true);
      }
      setWatchChecked(true);
    };

    checkWatchAccess();
  }, []);

  // Pre-roll video ad — starts after upgrade modal is dismissed
  useEffect(() => {
    if (!needsAd || !watchChecked || showUpgrade) return;
    setAdPlaying(true);
  }, [needsAd, watchChecked, showUpgrade]);

  const handlePreRollComplete = () => {
    setAdPlaying(false);
    setNeedsAd(false);
    setWatchReady(true);
  };

  const handleMidRollComplete = () => {
    setShowMidRoll(false);
    if (mainVideoRef.current) {
      mainVideoRef.current.play().catch(() => {});
    }
  };

  // Mid-roll video ad during free ad-supported playback
  useEffect(() => {
    if (!watchReady || !adSupported || isPremium || pendingCoinView || showMidRoll) return;
    const midTimer = setTimeout(() => {
      if (mainVideoRef.current) {
        mainVideoRef.current.pause();
      }
      setShowMidRoll(true);
    }, 25000);
    return () => clearTimeout(midTimer);
  }, [watchReady, adSupported, isPremium, pendingCoinView, showMidRoll]);

  const handleVideoComplete = async () => {
    if (!pendingCoinView || coinViewCompleted || isGuest || isPremium) return;
    try {
      const res = await fetch('http://localhost:5000/api/user/complete-watch', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-username': currentUser.username,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        setCoinViewCompleted(true);
        setPendingCoinView(false);
        if (data.coinsUsed) {
          toast.success('Video complete! Your 10 coins have been used.', { duration: 4000 });
          setTimeout(() => setShowUpgrade(true), 800);
        }
      }
    } catch (error) {
      console.error('Complete watch failed:', error);
    }
  };

  // Fallback: deduct coins if user watched 60s+ then closes (for short trailers)
  useEffect(() => {
    if (!pendingCoinView || coinViewCompleted) return;
    const timer = setTimeout(() => handleVideoComplete(), 60000);
    return () => clearTimeout(timer);
  }, [pendingCoinView, coinViewCompleted]);
  
  const title = movie.title || movie.name;
  const backdropUrl = movie.backdrop_path ? `${imageBaseUrl}${movie.backdrop_path}` : '/api/placeholder/1920/1080';
  
  const isLocal = movie.isLocal || (movie.video_id && (movie.video_id.startsWith('blob:') || movie.video_id.startsWith('data:') || movie.video_id.includes('://')));

  const trailer = movie.videos?.results?.find(
    video => video.type === 'Trailer' && video.site === 'YouTube'
  ) || (!isLocal && movie.video_id ? { key: movie.video_id, site: 'YouTube' } : null);

  const youtubeOpts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      mute: muted ? 1 : 0,
      controls: 1,
      rel: 0,
    },
  };

  const mockReviews = [
    {
      id: 1,
      user: 'MovieBuff2024',
      avatar: '🎬',
      rating: 5,
      comment: 'Absolutely incredible! The cinematography and storyline kept me engaged throughout.',
      date: '2 days ago',
      likes: 24
    },
    {
      id: 2,
      user: 'CinemaLover',
      avatar: '🍿',
      rating: 4,
      comment: 'Great characters and plot development. Highly recommend!',
      date: '1 week ago',
      likes: 18
    }
  ];

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleLike = () => {
    toast.success('Added to your favorites!');
  };

  const isFavorite = userData.favorites?.includes(movie.id);

  const handleAddToList = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/user/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ movieId: movie.id })
      });
      if (res.ok) {
        const updatedUser = await res.json();
        updateUserData({ favorites: updatedUser.favorites });
        const isFav = updatedUser.favorites.includes(movie.id);
        toast.success(isFav ? 'Added to My List!' : 'Removed from My List!');
      }
    } catch (error) {
      console.error("Error toggling favorites:", error);
      toast.error("Failed to update My List");
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className={`${
            theme === 'dark' 
              ? 'bg-[#0b0a14]/95 border border-white/15' 
              : 'bg-white/95 border border-gray-200'
          } backdrop-blur-2xl rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-[0_25px_60px_rgba(0,0,0,0.8)] scrollbar-hide`}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-20 bg-black/60 hover:bg-black/90 text-white border border-white/20 rounded-full p-2.5 backdrop-blur-xl transition-all duration-200 hover:scale-110 active:scale-95 shadow-xl"
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>

          {/* Video/Image Section */}
          <div className="relative h-[280px] md:h-[420px] bg-black rounded-t-3xl overflow-hidden">
            {!watchChecked ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0c0a12] z-20">
                <div className="w-10 h-10 border-2 border-[#FFF515] border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-xs text-gray-400">Preparing your stream...</p>
              </div>
            ) : adPlaying ? (
              <AdPlayer
                label="Advertisement"
                adType="preroll"
                skippableAfter={5}
                onComplete={handlePreRollComplete}
                onUpgrade={() => setShowUpgrade(true)}
              />
            ) : watchReady && isLocal ? (
              <div className="relative w-full h-full bg-black">
                <video
                  ref={mainVideoRef}
                  src={movie.video_id}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                  onEnded={handleVideoComplete}
                />
                {showMidRoll && (
                  <AdPlayer
                    label="Ad Break"
                    adType="midroll"
                    skippableAfter={3}
                    onComplete={handleMidRollComplete}
                    onUpgrade={() => setShowUpgrade(true)}
                  />
                )}
              </div>
            ) : watchReady && trailer ? (
              <div className="relative w-full h-full">
                <YouTube
                  videoId={trailer.key}
                  opts={youtubeOpts}
                  className="w-full h-full rounded-t-3xl overflow-hidden"
                  onEnd={handleVideoComplete}
                />
                {showMidRoll && (
                  <AdPlayer
                    label="Ad Break"
                    adType="midroll"
                    onComplete={handleMidRollComplete}
                    onUpgrade={() => setShowUpgrade(true)}
                  />
                )}
                <button
                  onClick={() => setMuted(!muted)}
                  className="absolute bottom-5 right-5 bg-black/60 hover:bg-black/90 text-white border border-white/20 backdrop-blur-xl rounded-full p-2.5 hover:scale-105 transition-all z-10"
                >
                  {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
              </div>
            ) : watchReady ? (
              <div className="relative w-full h-full bg-cover bg-center" style={{backgroundImage: `url(${backdropUrl})`}}>
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center shadow-2xl">
                    <Play size={40} className="text-white fill-white translate-x-1" />
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6 pb-6 border-b border-white/10">
              <div className="flex-1 space-y-3">
                <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white font-outfit">{title}</h2>
                <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm">
                  <span className="text-emerald-400 font-black px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30">
                    {Math.round(movie.vote_average * 10)}% Match
                  </span>
                  <span className="text-gray-300 font-medium">
                    {movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0] || '2024'}
                  </span>
                  <span className="border border-white/20 bg-white/5 text-gray-300 font-bold px-2 py-0.5 rounded text-[10px]">4K ULTRA HD</span>
                  <span className="border border-white/20 bg-white/5 text-gray-300 font-bold px-2 py-0.5 rounded text-[10px]">5.1 AUDIO</span>
                  {movie.trending_score && (
                    <div className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-[#FFF515]/15 border border-[#FFF515]/35 text-[#FFF515] font-bold text-xs">
                      <TrendingUp size={13} />
                      <span>{movie.trending_score}% Trending</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-3 shrink-0">
                <button 
                  onClick={() => toast.success('Playing now!')}
                  className="bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black px-7 py-3 rounded-full flex items-center space-x-2.5 hover:scale-105 active:scale-95 transition-all duration-200 font-black text-sm shadow-[0_0_25px_rgba(255,245,21,0.4)]"
                >
                  <Play size={18} className="fill-black" />
                  <span>Play</span>
                </button>
                <button 
                  onClick={handleAddToList}
                  className={`p-3 rounded-full backdrop-blur-xl border transition-all duration-200 hover:scale-105 active:scale-95 ${
                    isFavorite 
                      ? 'bg-[#FFF515]/20 border-[#FFF515] text-[#FFF515]' 
                      : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
                  }`}
                  title={isFavorite ? 'Remove from My List' : 'Add to My List'}
                >
                  {isFavorite ? <Check size={18} className="stroke-[3]" /> : <Plus size={18} className="stroke-[2.5]" />}
                </button>
                <button 
                  onClick={handleLike}
                  className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white backdrop-blur-xl transition-all duration-200 hover:scale-105 active:scale-95"
                  title="Like"
                >
                  <ThumbsUp size={18} />
                </button>
                <button 
                  onClick={() => toast.success('Link copied to clipboard!')}
                  className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white backdrop-blur-xl transition-all duration-200 hover:scale-105 active:scale-95"
                  title="Share"
                >
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-white/10 mb-6">
              <nav className="flex space-x-6">
                {['overview', 'reviews', 'details'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-3 px-1 border-b-2 font-bold text-sm tracking-wide transition-all capitalize ${
                      activeTab === tab
                        ? 'border-[#FFF515] text-[#FFF515]'
                        : 'border-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} leading-relaxed text-base md:text-lg`}>
                  {movie.overview}
                </p>
                
                {movie.genres && (
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400 text-sm font-semibold">Genres:</span>
                    <div className="flex flex-wrap gap-2">
                      {movie.genres.map(genre => (
                        <span key={genre.id || genre.name} className="px-3 py-1 bg-[#FFF515]/10 border border-[#FFF515]/25 rounded-full text-xs text-[#FFF85A] font-medium">
                          {genre.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-3">
                  <span className="text-gray-400 text-sm font-semibold">Rating:</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className={i < Math.round(movie.vote_average / 2) ? 'fill-current' : ''} />
                    ))}
                  </div>
                  <span className="font-bold text-white text-sm">{movie.vote_average?.toFixed(1)} / 10</span>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold font-outfit text-white">Community Reviews</h3>
                  <button className="bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black text-xs uppercase tracking-wider px-5 py-2.5 rounded-full shadow-lg hover:scale-105 transition-all">
                    Write Review
                  </button>
                </div>
                
                <div className="space-y-4">
                  {mockReviews.map((review) => (
                    <div key={review.id} className={`${
                      theme === 'dark' ? 'bg-white/5 border border-white/10' : 'bg-gray-100'
                    } p-5 rounded-2xl`}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{review.avatar}</span>
                          <div>
                            <p className="font-bold text-white text-sm">{review.user}</p>
                            <div className="flex items-center space-x-2">
                              <div className="flex text-amber-400">
                                {[...Array(review.rating)].map((_, i) => (
                                  <Star key={i} size={13} className="fill-current" />
                                ))}
                              </div>
                              <span className="text-xs text-gray-400">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <button className="flex items-center space-x-1 text-sm text-gray-400 hover:text-[#FFF515] transition-colors">
                          <Heart size={16} />
                          <span>{review.likes}</span>
                        </button>
                      </div>
                      <p className={`${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'} text-sm leading-relaxed`}>
                        {review.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Movie Details</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}>Runtime:</span>
                      <span>{movie.runtime || 'N/A'} minutes</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}>Language:</span>
                      <span>{movie.original_language?.toUpperCase() || 'EN'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}>Budget:</span>
                      <span>${movie.budget?.toLocaleString() || 'N/A'}</span>
                    </div>
                  </div>
                </div>
                
                {movie.credits?.cast && (
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Cast</h3>
                    <div className="space-y-2">
                      {movie.credits.cast.slice(0, 5).map((actor) => (
                        <div key={actor.id} className="flex justify-between">
                          <span>{actor.name}</span>
                          <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}>
                            {actor.character}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
      <UpgradePlanModal
        open={showUpgrade}
        onClose={(upgraded) => {
          setShowUpgrade(false);
          if (upgraded) {
            setWatchReady(true);
            setNeedsAd(false);
            setAdSupported(false);
          } else if (adSupported && !watchReady) {
            setNeedsAd(true);
          }
        }}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        setSubscription={setSubscription}
        onContinueWithAds={() => {
          setAdSupported(true);
          setNeedsAd(true);
        }}
      />
    </AnimatePresence>
  );
};

// Enhanced Search Modal
const SearchModal = ({ onClose, onSearch, searchResults, onMovieClick, imageBaseUrl, query }) => {
  const [searchQuery, setSearchQuery] = useState(query || '');
  const inputRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    inputRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="container mx-auto px-4 py-8 h-full overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Search Movies & TV Shows</h2>
            <button
              onClick={onClose}
              className="p-3 hover:bg-gray-800 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Search Form */}
          <form onSubmit={handleSubmit} className="mb-8">
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for movies, TV shows, actors..."
                className={`w-full pl-14 pr-6 py-4 ${
                  theme === 'dark' 
                    ? 'bg-gray-800/80 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white/80 border-gray-300 text-gray-900 placeholder-gray-500'
                } backdrop-blur-sm border-2 rounded-2xl focus:border-[#FFF515] focus:outline-none text-lg transition-all`}
              />
            </div>
          </form>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold mb-6">Results for "{searchQuery}"</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {searchResults.slice(0, 18).map((movie) => {
                  const title = movie.title || movie.name;
                  const posterUrl = movie.poster_path 
                    ? `${imageBaseUrl}${movie.poster_path}` 
                    : '/api/placeholder/300/450';

                  return (
                    <motion.div
                      key={movie.id}
                      className="cursor-pointer group"
                      onClick={() => {
                        onMovieClick(movie);
                        onClose();
                      }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="relative overflow-hidden rounded-xl shadow-lg">
                        <img
                          src={posterUrl}
                          alt={title}
                          className="w-full h-[250px] md:h-[300px] object-cover"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Play size={40} className="fill-white" />
                        </div>
                      </div>
                      <div className="mt-3">
                        <p className="font-semibold truncate">{title}</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-sm text-gray-400">
                            {movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0]}
                          </p>
                          {movie.vote_average && (
                            <div className="flex items-center space-x-1">
                              <Star size={12} className="text-yellow-500 fill-current" />
                              <span className="text-sm text-gray-400">{movie.vote_average.toFixed(1)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {searchQuery && searchResults.length === 0 && (
            <div className="text-center mt-20">
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-xl text-gray-400 mb-2">No results found for "{searchQuery}"</p>
              <p className="text-gray-500">Try searching for something else</p>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// Soundtracks Section Component
const SoundtracksSection = ({ onClose, movies }) => {
  const { theme } = useTheme();
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const mockSoundtracks = [
    {
      id: 1,
      title: "Stranger Things Theme",
      artist: "Kyle Dixon & Michael Stein",
      movie: "Stranger Things",
      duration: "3:42",
      cover: "/api/placeholder/300/300"
    },
    {
      id: 2,
      title: "Toss a Coin to Your Witcher",
      artist: "Jaskier",
      movie: "The Witcher",
      duration: "2:58",
      cover: "/api/placeholder/300/300"
    },
    {
      id: 3,
      title: "Paint It Black",
      artist: "Ciara",
      movie: "Wednesday",
      duration: "4:15",
      cover: "/api/placeholder/300/300"
    }
  ];

  const handlePlay = (track) => {
    setCurrentTrack(track);
    setIsPlaying(!isPlaying);
    toast.success(`${isPlaying ? 'Paused' : 'Playing'}: ${track.title}`);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="container mx-auto px-4 py-8 h-full overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Music className="text-green-500" size={32} />
              <h2 className="text-3xl font-bold">Soundtracks</h2>
            </div>
            <button
              onClick={onClose}
              className="p-3 hover:bg-gray-800 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Featured Soundtrack */}
          <div className={`${
            theme === 'dark' ? 'bg-gray-800/50' : 'bg-gray-100'
          } backdrop-blur-sm p-8 rounded-2xl mb-8`}>
            <div className="flex items-center space-x-6">
              <div className="w-32 h-32 bg-gradient-to-br from-[#FFF515] to-[#B2AB0F] rounded-2xl flex items-center justify-center">
                <Music size={48} className="text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Featured Album</h3>
                <p className="text-xl mb-2">Stranger Things Soundtrack</p>
                <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                  Immerse yourself in the nostalgic synth-wave sounds
                </p>
                <button 
                  onClick={() => handlePlay({ title: "Stranger Things Theme", artist: "Kyle Dixon & Michael Stein" })}
                  className="flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600 transition-colors"
                >
                  <Play size={20} className="fill-current" />
                  <span>Play Album</span>
                </button>
              </div>
            </div>
          </div>

          {/* Soundtrack List */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold mb-4">Popular Tracks</h3>
            {mockSoundtracks.map((track, index) => (
              <motion.div
                key={track.id}
                className={`${
                  theme === 'dark' ? 'bg-gray-800/30 hover:bg-gray-700/50' : 'bg-gray-100 hover:bg-gray-200'
                } backdrop-blur-sm p-4 rounded-xl transition-all cursor-pointer group`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handlePlay(track)}
              >
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#FFF515] to-[#B2AB0F] rounded-lg flex items-center justify-center">
                      <Music size={24} className="text-white" />
                    </div>
                    <button className="absolute inset-0 bg-black/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      {currentTrack?.id === track.id && isPlaying ? (
                        <Pause size={20} className="text-white fill-current" />
                      ) : (
                        <Play size={20} className="text-white fill-current" />
                      )}
                    </button>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{track.title}</h4>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {track.artist} • {track.movie}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {track.duration}
                    </span>
                    <button className="p-2 hover:bg-gray-600/20 rounded-full">
                      <Download size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Now Playing Bar */}
          {currentTrack && (
            <motion.div
              className={`fixed bottom-0 left-0 right-0 ${
                theme === 'dark' ? 'bg-gray-900/95' : 'bg-white/95'
              } backdrop-blur-xl border-t ${
                theme === 'dark' ? 'border-gray-800' : 'border-gray-200'
              } p-4`}
              initial={{ y: 100 }}
              animate={{ y: 0 }}
            >
              <div className="flex items-center justify-between max-w-screen-xl mx-auto">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#FFF515] to-[#B2AB0F] rounded-lg flex items-center justify-center">
                    <Music size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">{currentTrack.title}</p>
                    <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                      {currentTrack.artist}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <button className="p-2 hover:bg-gray-600/20 rounded-full">
                    <Shuffle size={20} />
                  </button>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-3 bg-green-500 hover:bg-green-600 rounded-full text-white transition-colors"
                  >
                    {isPlaying ? <Pause size={20} className="fill-current" /> : <Play size={20} className="fill-current" />}
                  </button>
                  <button className="p-2 hover:bg-gray-600/20 rounded-full">
                    <SkipForward size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// Actor Section Component
const ActorSection = ({ onClose, onMovieClick, imageBaseUrl }) => {
  const { theme } = useTheme();

  const mockActors = [
    {
      id: 1,
      name: "Ryan Reynolds",
      profilePath: "/api/placeholder/300/450",
      movies: [
        { id: 101, title: "Deadpool", poster_path: "/api/placeholder/200/300" },
        { id: 102, title: "Free Guy", poster_path: "/api/placeholder/200/300" },
      ]
    },
    {
      id: 2,
      name: "Emma Stone",
      profilePath: "/api/placeholder/300/450",
      movies: [
        { id: 201, title: "La La Land", poster_path: "/api/placeholder/200/300" },
        { id: 202, title: "Cruella", poster_path: "/api/placeholder/200/300" },
      ]
    }
  ];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="container mx-auto px-4 py-8 h-full overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Users className="text-[#FFF515]" size={32} />
              <h2 className="text-3xl font-bold">Browse by Actor</h2>
            </div>
            <button
              onClick={onClose}
              className="p-3 hover:bg-gray-800 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Actors Grid */}
          <div className="space-y-12">
            {mockActors.map((actor) => (
              <div key={actor.id}>
                <div className="flex items-center space-x-6 mb-6">
                  <img
                    src={actor.profilePath}
                    alt={actor.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-[#FFF515]"
                  />
                  <div>
                    <h3 className="text-2xl font-bold">{actor.name}</h3>
                    <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>
                      {actor.movies.length} movies available
                    </p>
                  </div>
                </div>
                
                <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4">
                  {actor.movies.map((movie) => (
                    <motion.div
                      key={movie.id}
                      className="min-w-[200px] cursor-pointer group"
                      whileHover={{ scale: 1.05 }}
                      onClick={() => onMovieClick(movie)}
                    >
                      <div className="relative overflow-hidden rounded-xl">
                        <div className="w-full h-[300px] bg-gradient-to-br from-[#FFF515] to-[#B2AB0F] rounded-xl flex items-center justify-center">
                          <Film size={48} className="text-white" />
                        </div>
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Play size={40} className="fill-white" />
                        </div>
                      </div>
                      <p className="mt-2 font-semibold text-center">{movie.title}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

// Notification Center Component
const NotificationCenter = ({ onClose, notifications, updateUserData }) => {
  const { theme } = useTheme();

  const markAsRead = (id) => {
    const updatedNotifications = notifications.map(notif =>
      notif.id === id ? { ...notif, read: true } : notif
    );
    updateUserData({ notifications: updatedNotifications });
  };

  const markAllAsRead = () => {
    const updatedNotifications = notifications.map(notif => ({ ...notif, read: true }));
    updateUserData({ notifications: updatedNotifications });
    toast.success('All notifications marked as read');
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'new_release': return <PlayCircle className="text-[#FFF515]" size={20} />;
      case 'recommendation': return <Star className="text-yellow-500" size={20} />;
      case 'reminder': return <Clock className="text-green-500" size={20} />;
      default: return <Bell className="text-gray-500" size={20} />;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className={`fixed right-0 top-0 h-full w-96 ${
            theme === 'dark' 
              ? 'bg-gray-900/95 border-l border-gray-800' 
              : 'bg-white/95 border-l border-gray-200'
          } backdrop-blur-xl overflow-y-auto`}
          initial={{ x: 384 }}
          animate={{ x: 0 }}
          exit={{ x: 384 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <Bell className="text-[#FFF515]" size={24} />
                <h2 className="text-xl font-bold">Notifications</h2>
              </div>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-800/20">
                <X size={20} />
              </button>
            </div>

            {/* Mark all as read */}
            <button 
              onClick={markAllAsRead}
              className="w-full mb-4 py-2 px-4 bg-[#FFF515]/15 text-[#FFF515] rounded-lg hover:bg-[#FFF515]/25 transition-colors text-sm font-semibold"
            >
              Mark all as read
            </button>

            {/* Notifications List */}
            <div className="space-y-4">
              {notifications.map((notification) => (
                <motion.div
                  key={notification.id}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    notification.read
                      ? theme === 'dark' 
                        ? 'bg-gray-800/30 border-gray-700' 
                        : 'bg-gray-50 border-gray-200'
                      : theme === 'dark'
                      ? 'bg-gray-800/60 border-gray-600'
                      : 'bg-yellow-50 border-yellow-200'
                  }`}
                  onClick={() => markAsRead(notification.id)}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex space-x-3">
                    <div className="flex-shrink-0 mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-semibold text-sm ${
                          notification.read ? 'text-gray-500' : ''
                        }`}>
                          {notification.title}
                        </h4>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-[#FFF515] rounded-full"></div>
                        )}
                      </div>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      } ${notification.read ? 'opacity-60' : ''}`}>
                        {notification.message}
                      </p>
                      <p className={`text-xs mt-2 ${
                        theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                      }`}>
                        {notification.time}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Theme Toggle Component
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className={`fixed bottom-8 left-8 p-4 ${
        theme === 'dark' 
          ? 'bg-gray-800/80 hover:bg-gray-700/80' 
          : 'bg-white/80 hover:bg-white/90'
      } backdrop-blur-sm rounded-full shadow-2xl border ${
        theme === 'dark' ? 'border-gray-600/50' : 'border-gray-200/50'
      } transition-all z-40`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1 }}
    >
      <AnimatePresence mode="wait">
        {theme === 'dark' ? (
          <motion.div
            key="sun"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Sun size={24} className="text-yellow-500" />
          </motion.div>
        ) : (
          <motion.div
            key="moon"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Moon size={24} className="text-gray-600" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

// Loading Spinner Component
const LoadingSpinner = () => {
  const { theme } = useTheme();
  
  return (
    <div className={`min-h-screen flex items-center justify-center ${
      theme === 'dark'
        ? 'bg-dcplay-canvas'
        : 'bg-dcplay-canvas-light'
    }`}>
      <div className="flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          <motion.div
            className="w-24 h-24 border-4 border-[#FFF515]/20 border-t-[#FFF515] rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-0 w-24 h-24 border-4 border-transparent border-r-[#B2AB0F] rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
          <img
            src="/streamnest-images/DCPlay Logo.png"
            alt="DCPLAY"
            className="w-12 h-12 rounded-xl object-cover shadow-[0_0_18px_rgba(255,245,21,0.35)] absolute"
          />
        </div>
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-4xl dcplay-wordmark">
            <span className={theme === 'dark' ? 'text-white' : 'text-black'}>DC</span>
            <span className={theme === 'dark' ? 'dcplay-wordmark-yellow' : 'text-[#B2AB0F]'}>PLAY</span>
          </h2>
          <p className={`mt-2 ${theme === 'dark' ? 'text-[#C9C8B8]' : 'text-[#3E3D2D]'}`}>
            Loading your entertainment...
          </p>
        </motion.div>
      </div>
    </div>
  );
};



// Creator Dashboard Component
const CreatorDashboard = ({ 
  hostedMovies = [], 
  onUploadVideo, 
  onDeleteVideo, 
  subscription = "Free Plan", 
  onUpgradeSubscription,
  setCurrentSection 
}) => {
  const { theme } = useTheme();
  const { currentUser } = useUser();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  
  // form state for upload
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Action');
  const [overview, setOverview] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [posterPath, setPosterPath] = useState('');
  const [uploadType, setUploadType] = useState('youtube'); // 'youtube' or 'local'
  const [localVideoFile, setLocalVideoFile] = useState(null);
  
  // payment state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const plans = [
    {
      name: "Free Plan",
      price: "$0",
      limit: 2,
      features: ["Host up to 2 videos", "Standard streaming", "Standard moderation approval (48h)"],
      badge: "Basic"
    },
    {
      name: "Creator Pro",
      price: "$19/mo",
      limit: 15,
      features: ["Host up to 15 videos", "HD & 4K streaming", "Priority moderation approval (12h)", "Creator analytics", "Subscribers badge"],
      badge: "Popular"
    },
    {
      name: "Studio Unlimited",
      price: "$79/mo",
      limit: 1000,
      features: ["Host unlimited videos", "Ultra HD streaming", "Instant approval moderation", "Detailed performance reports", "Dedicated 24/7 support", "Custom branding control"],
      badge: "Premium"
    }
  ];

  const limits = {
    'Free Plan': 2,
    'Creator Pro': 15,
    'Studio Unlimited': 1000
  };
  
  const currentLimit = limits[subscription] || 2;
  const uploadCount = hostedMovies.length;
  
  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (uploadCount >= currentLimit) {
      toast.error(`Upload limit reached for ${subscription}. Please upgrade!`);
      return;
    }
    if (!title || !overview) {
      toast.error("Please fill in all required fields!");
      return;
    }
    if (uploadType === 'youtube' && !videoUrl) {
      toast.error("Please enter a YouTube video link or ID!");
      return;
    }
    if (uploadType === 'local' && !localVideoFile) {
      toast.error("Please select a video file to upload!");
      return;
    }
    
    let finalVideoId = '';
    if (uploadType === 'youtube') {
      finalVideoId = videoUrl;
      if (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) {
        const match = videoUrl.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^\"&?\/\s]{11})/);
        if (match && match[1]) {
          finalVideoId = match[1];
        }
      }
    } else {
      // Create local object URL for temporary playback in browser
      finalVideoId = URL.createObjectURL(localVideoFile);
    }
    
    const genreMap = {
      'Action': 28, 'Comedy': 35, 'Drama': 18, 'Horror': 27,
      'Romance': 10749, 'Sci-Fi': 878, 'Thriller': 53, 'Documentary': 99
    };
    
    onUploadVideo({
      id: Date.now(),
      title,
      genre_ids: [genreMap[genre] || 28],
      overview,
      video_id: finalVideoId,
      isLocal: uploadType === 'local',
      poster_path: posterPath || 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=300&auto=format&fit=crop',
      backdrop_path: posterPath || 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1200&auto=format&fit=crop',
      vote_average: 8.0,
      release_date: new Date().toISOString().split('T')[0],
      popularity: 10,
      views: Math.floor(Math.random() * 200) + 15,
      likes: Math.floor(Math.random() * 50) + 5,
      status: 'pending',
      creator: currentUser?.username || 'creator',
      genreName: genre
    });
    
    setTitle('');
    setGenre('Action');
    setOverview('');
    setVideoUrl('');
    setPosterPath('');
    setUploadType('youtube');
    setLocalVideoFile(null);
    setShowUploadModal(false);
  };

  const handlePlanSelect = (plan) => {
    if (plan.name === subscription) {
      toast.error("You are already subscribed to this plan.");
      return;
    }
    setSelectedPlan(plan);
    setShowPaymentModal(true);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    onUpgradeSubscription(selectedPlan.name);
    setShowPaymentModal(false);
    setShowUpgradeModal(false);
  };

  const totalViews = hostedMovies.reduce((acc, m) => acc + (m.views || 0), 0);
  const totalLikes = hostedMovies.reduce((acc, m) => acc + (m.likes || 0), 0);
  const canUpload = currentUser?.canUpload || currentUser?.role === 'superadmin';

  return (
    <div className="pt-24 pb-20 px-4 md:px-16 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center space-x-2 text-[#FFF515] text-xs font-black uppercase tracking-wider mb-1">
            <Film size={15} />
            <span>Creator Admin Hub</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-outfit text-white mb-2">Creator Studio</h1>
          <p className="text-gray-400 text-sm">Upload movies & web series, monitor streaming views, and manage hosted titles.</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-4">
          <div className="glass px-4 py-2 rounded-xl border border-white/10 flex items-center space-x-3">
            <Zap className="h-5 w-5 text-yellow-400" />
            <div>
              <div className="text-[10px] uppercase font-bold text-gray-500">Account Type</div>
              <div className="text-sm font-extrabold text-white capitalize">{currentUser?.role || 'Admin'}</div>
            </div>
          </div>
          {currentUser?.role === 'superadmin' && (
            <button 
              onClick={() => setCurrentSection('admin-dashboard')}
              className="px-4 py-2.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/30 font-bold rounded-xl text-xs transition-all flex items-center space-x-1.5"
            >
              <Shield size={14} />
              <span>Super Admin Panel</span>
            </button>
          )}
          <button 
            onClick={() => setCurrentSection('home')}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-xs transition-all"
          >
            Stream View
          </button>
        </div>
      </div>

      {/* Super Admin Authorization Status Pill Banner */}
      <div className={`mb-8 p-4 md:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-xl ${
        canUpload 
          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
          : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
      }`}>
        <div className="flex items-center space-x-3.5">
          {canUpload ? (
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
              <CheckCircle size={22} />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
              <Lock size={22} />
            </div>
          )}
          <div>
            <div className="font-extrabold text-sm md:text-base text-white">
              {canUpload 
                ? "Upload Permission: Authorized by Super Admin" 
                : "Upload Permission: Locked (Awaiting Super Admin Authorization)"}
            </div>
            <div className="text-xs text-gray-400 mt-0.5">
              {canUpload 
                ? "Your account is authorized to upload new movies & videos. Uploaded titles are stored in the database and streamable."
                : "Your creator account does not have upload permission yet. Please contact the Super Admin to authorize your video uploads."}
            </div>
          </div>
        </div>

        <span className={`text-[10px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full border self-start sm:self-center shrink-0 ${
          canUpload 
            ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300' 
            : 'bg-amber-500/20 border-amber-400/40 text-amber-300 animate-pulse'
        }`}>
          {canUpload ? '✓ Permission Granted' : '🔒 Authorization Required'}
        </span>
      </div>

      {/* Metrics overview */}
      <div className="dashboard-grid mb-10">
        <div className="stat-card">
          <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Hosted Movies in DB</div>
          <div className="text-3xl font-extrabold font-outfit text-white mb-2">{hostedMovies.length}</div>
          <p className="text-[10px] text-[#FFF515] font-semibold flex items-center space-x-1">
            <span>Database synchronized</span>
          </p>
        </div>
        <div className="stat-card">
          <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Total Views</div>
          <div className="text-3xl font-extrabold font-outfit text-white mb-2">{totalViews}</div>
          <p className="text-[10px] text-green-400 font-semibold flex items-center space-x-1">
            <span>+12.4% this week</span>
          </p>
        </div>
        <div className="stat-card">
          <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Total Likes</div>
          <div className="text-3xl font-extrabold font-outfit text-white mb-2">{totalLikes}</div>
          <p className="text-[10px] text-green-400 font-semibold flex items-center space-x-1">
            <span>+8.2% this week</span>
          </p>
        </div>
      </div>

      {/* Main Section */}
      <div className="glass p-6 md:p-8 rounded-3xl border border-white/10">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
          <div>
            <h2 className="text-xl md:text-2xl font-bold font-outfit text-white">Hosted Content</h2>
            <p className="text-xs text-gray-500 mt-1">Movies uploaded by your account</p>
          </div>
          <button 
            onClick={() => {
              if (!canUpload) {
                toast.error("Upload locked! Super Admin has not granted video upload permission to your account yet.", { duration: 5000, icon: '🔒' });
                return;
              }
              setShowUploadModal(true);
            }}
            className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg ${
              canUpload 
                ? 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black cursor-pointer hover:scale-105 active:scale-95 shadow-[#FFF515]/25'
                : 'bg-gray-800 text-gray-400 cursor-not-allowed border border-white/10'
            }`}
          >
            {canUpload ? <Upload className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
            <span>{canUpload ? 'Host New Video' : 'Upload Locked (Pending Admin)'}</span>
          </button>
        </div>

        {hostedMovies.length === 0 ? (
          <div className="text-center py-20">
            <Film className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No hosted content yet</h3>
            <p className="text-gray-400 max-w-sm mx-auto text-sm">Submit your first movie or web series trailer to get featured on the platform.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th className="text-left">Video Info</th>
                  <th className="text-center">Genre</th>
                  <th className="text-center">Views</th>
                  <th className="text-center">Likes</th>
                  <th className="text-center">Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {hostedMovies.map(movie => (
                  <tr key={movie.id}>
                    <td>
                      <div className="flex items-center space-x-4">
                        <img src={movie.poster_path} alt={movie.title} className="w-12 h-16 object-cover rounded-lg border border-white/10" />
                        <div>
                          <div className="font-bold text-white text-base leading-tight">{movie.title}</div>
                          <div className="text-xs text-gray-500 mt-1">Submitted on {movie.release_date}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-center text-sm text-gray-300 font-semibold">{movie.genreName || "Action"}</td>
                    <td className="text-center font-bold text-white text-sm">{movie.views || 0}</td>
                    <td className="text-center font-bold text-white text-sm">{movie.likes || 0}</td>
                    <td className="text-center">
                      <span className={`status-capsule ${
                        movie.status === 'approved' ? 'status-capsule-approved' : 
                        movie.status === 'rejected' ? 'status-capsule-rejected' : 'status-capsule-pending'
                      }`}>
                        {movie.status === 'approved' ? 'Live' : 
                         movie.status === 'rejected' ? 'Rejected' : 'Pending Approval'}
                      </span>
                    </td>
                    <td className="text-right">
                      <button 
                        onClick={() => {
                          onDeleteVideo(movie.id);
                          toast.success("Video deleted successfully.");
                        }}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors bg-white/5 hover:bg-red-500/10 rounded-lg border border-white/5"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md px-4">
          <div className="bg-white dark:bg-gradient-to-br dark:from-[#221f07] dark:via-[#121105] dark:to-[#090803] border border-[#FFF515]/25 rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-lg relative overflow-hidden">
            <button
              onClick={() => {
                setShowUploadModal(false);
                setUploadType('youtube');
                setLocalVideoFile(null);
              }}
              className="absolute top-5 right-5 text-gray-400 hover:text-red-500 transition-colors text-2xl font-bold focus:outline-none"
            >
              ×
            </button>
            <h2 className="text-2xl font-extrabold font-outfit text-gray-900 dark:text-white mb-6">Host New Video</h2>
            <form onSubmit={handleUploadSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Video Title *</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={e => setTitle(e.target.value)}
                  className="dashboard-input" 
                  placeholder="e.g. Inception Reloaded"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Genre *</label>
                  <select 
                    value={genre} 
                    onChange={e => setGenre(e.target.value)}
                    className="dashboard-input select-style"
                  >
                    <option>Action</option>
                    <option>Comedy</option>
                    <option>Drama</option>
                    <option>Horror</option>
                    <option>Romance</option>
                    <option>Sci-Fi</option>
                    <option>Documentary</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Thumbnail Link</label>
                  <input 
                    type="text" 
                    value={posterPath} 
                    onChange={e => setPosterPath(e.target.value)}
                    className="dashboard-input" 
                    placeholder="Unsplash / Image URL"
                  />
                </div>
              </div>
              {/* Source Toggle */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Video Source *</label>
                <div className="flex border border-gray-200 dark:border-white/10 rounded-xl p-1 mb-3 bg-gray-50 dark:bg-white/5">
                  <button
                    type="button"
                    onClick={() => setUploadType('youtube')}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      uploadType === 'youtube'
                        ? 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black shadow'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    YouTube Link / ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setUploadType('local')}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                      uploadType === 'local'
                        ? 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black shadow'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    Upload Local File
                  </button>
                </div>
              </div>

              {/* Conditional Inputs based on uploadType */}
              {uploadType === 'youtube' ? (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">YouTube Video Link / ID *</label>
                  <input 
                    type="text" 
                    value={videoUrl} 
                    onChange={e => setVideoUrl(e.target.value)}
                    className="dashboard-input" 
                    placeholder="e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                    required={uploadType === 'youtube'}
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Select Video File *</label>
                  <div className="border-2 border-dashed border-gray-200 dark:border-white/10 rounded-2xl p-6 text-center hover:border-[#FFF515]/50 transition-colors cursor-pointer relative bg-gray-50/50 dark:bg-white/5">
                    <input 
                      type="file" 
                      accept="video/*"
                      onChange={e => {
                        if (e.target.files && e.target.files[0]) {
                          setLocalVideoFile(e.target.files[0]);
                        }
                      }}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      required={uploadType === 'local'}
                    />
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <div className="p-3 bg-[#FFF515]/15 text-[#FFF515] rounded-full">
                        <Upload className="h-6 w-6" />
                      </div>
                      <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                        {localVideoFile ? localVideoFile.name : "Click or drag file to upload"}
                      </div>
                      <div className="text-xs text-gray-500">
                        {localVideoFile ? `${(localVideoFile.size / (1024 * 1024)).toFixed(2)} MB` : "Supports MP4, MKV, WEBM (Max 50MB)"}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Overview / Synopsis *</label>
                <textarea 
                  value={overview} 
                  onChange={e => setOverview(e.target.value)}
                  className="dashboard-input h-24 resize-none" 
                  placeholder="Short description of the web series or movie..."
                  required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100 dark:border-white/5">
                <button 
                  type="button" 
                  onClick={() => {
                    setShowUploadModal(false);
                    setUploadType('youtube');
                    setLocalVideoFile(null);
                  }}
                  className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10 text-gray-700 dark:text-gray-300 rounded-xl font-bold transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black rounded-xl font-black transition-all shadow-lg"
                >
                  Submit Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upgrade Subscription Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md px-4 overflow-y-auto">
          <div className="my-10 bg-white dark:bg-gradient-to-br dark:from-[#221f07] dark:via-[#121105] dark:to-[#090803] border border-[#FFF515]/25 rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-4xl relative">
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-red-500 transition-colors text-2xl font-bold focus:outline-none"
            >
              ×
            </button>
            <h2 className="text-3xl font-extrabold font-outfit text-gray-900 dark:text-white text-center mb-2">Creator Hosting Plans</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm text-center mb-10 max-w-md mx-auto">Choose a plan that fits your hosting needs. Upgrade or downgrade anytime.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map(plan => (
                <div 
                  key={plan.name} 
                  className={`pricing-card ${plan.name === subscription ? 'border-[#B2AB0F]/60 bg-[#FFF515]/5' : ''} ${plan.name === 'Creator Pro' ? 'pricing-card-featured border-[#FFF515]/50' : ''}`}
                >
                  {plan.name === 'Creator Pro' && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black text-[10px] uppercase font-black tracking-wider px-3.5 py-1 rounded-full shadow-md">
                      Best Value
                    </span>
                  )}
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-4xl font-extrabold font-outfit text-gray-900 dark:text-white">{plan.price.split('/')[0]}</span>
                      {plan.price !== '$0' && <span className="text-gray-500 dark:text-gray-400 text-sm">/mo</span>}
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-300">
                        <CheckCircle className="h-4.5 w-4.5 text-[#FFF515] shrink-0 mr-2.5 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    onClick={() => handlePlanSelect(plan)}
                    className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                      plan.name === subscription 
                        ? 'bg-gray-200 dark:bg-white/10 text-gray-500 dark:text-gray-400 cursor-default'
                        : plan.name === 'Creator Pro'
                          ? 'bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black shadow-lg'
                          : 'bg-gray-900 hover:bg-black dark:bg-white/5 dark:hover:bg-white/10 text-white border border-transparent dark:border-white/5'
                    }`}
                    disabled={plan.name === subscription}
                  >
                    {plan.name === subscription ? 'Current Plan' : 'Select Plan'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Credit Card Payment Modal */}
      {showPaymentModal && selectedPlan && (
        <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/90 backdrop-blur-md px-4">
          <div className="bg-white dark:bg-gradient-to-br dark:from-[#221f07] dark:via-[#121105] dark:to-[#090803] border border-[#FFF515]/25 rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-sm relative">
            <button
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-red-500 transition-colors text-2xl font-bold focus:outline-none"
            >
              ×
            </button>
            <h2 className="text-xl font-extrabold font-outfit text-gray-900 dark:text-white mb-4">Complete Payment</h2>
            <div className="bg-gray-50 dark:bg-white/5 border dark:border-white/5 p-4 rounded-2xl mb-6 flex justify-between items-center">
              <div>
                <div className="text-xs text-gray-500">Plan upgrade to</div>
                <div className="font-bold text-gray-900 dark:text-white text-base">{selectedPlan.name}</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">Amount due</div>
                <div className="font-extrabold text-[#FFF515] text-lg">{selectedPlan.price}</div>
              </div>
            </div>
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Cardholder Name</label>
                <input 
                  type="text" 
                  className="dashboard-input" 
                  placeholder="Sanjit Kumar Sharma"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Card Number</label>
                <div className="relative">
                  <input 
                    type="text" 
                    maxLength={19}
                    value={cardNumber}
                    onChange={e => {
                      const v = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                      setCardNumber(v);
                    }}
                    className="dashboard-input pl-10" 
                    placeholder="4000 1234 5678 9010"
                    required
                  />
                  <CreditCard className="h-5 w-5 text-gray-400 absolute left-3 top-3.5" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">Expiry Date</label>
                  <input 
                    type="text" 
                    maxLength={5}
                    value={cardExpiry}
                    onChange={e => {
                      const v = e.target.value.replace(/\/?/g, '').replace(/(\d{2})/g, '$1/').trim();
                      setCardExpiry(v.endsWith('/') ? v.slice(0, -1) : v);
                    }}
                    className="dashboard-input" 
                    placeholder="MM/YY"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5">CVC / CVV</label>
                  <input 
                    type="password" 
                    maxLength={3}
                    value={cardCvc}
                    onChange={e => setCardCvc(e.target.value)}
                    className="dashboard-input" 
                    placeholder="***"
                    required
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="w-full mt-6 py-3 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black rounded-xl text-sm transition-all shadow-lg"
              >
                Pay & Upgrade
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Admin Dashboard Component
const AdminDashboard = ({ 
  hostedMovies = [], 
  onApproveVideo, 
  onRejectVideo, 
  onDeleteVideo, 
  setCurrentSection 
}) => {
  const { theme } = useTheme();
  const { currentUser } = useUser();
  const [adminUsers, setAdminUsers] = useState({ viewers: [], creators: [], admins: [] });
  const [platformStats, setPlatformStats] = useState(null);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [adminAds, setAdminAds] = useState([]);
  const [showAdForm, setShowAdForm] = useState(false);
  const [adTitle, setAdTitle] = useState('');
  const [adBrand, setAdBrand] = useState('');
  const [adType, setAdType] = useState('both');
  const [adVideoUrl, setAdVideoUrl] = useState('');
  const [adVideoFile, setAdVideoFile] = useState(null);
  const [adUploadMode, setAdUploadMode] = useState('url');
  const [uploadingAd, setUploadingAd] = useState(false);
  
  const pendingMovies = hostedMovies.filter(m => m.status === 'pending');
  const activeMovies = hostedMovies.filter(m => m.status === 'approved');
  const rejectedMovies = hostedMovies.filter(m => m.status === 'rejected');

  const totalRevenue = hostedMovies.filter(m => m.creator).length * 19;
  const creatorCount = new Set(hostedMovies.map(m => m.creator).filter(Boolean)).size;

  const fetchAdminData = async () => {
    if (!currentUser?.username) return;
    setLoadingUsers(true);
    try {
      const headers = { 'x-username': currentUser.username };
      const [usersRes, statsRes, adsRes] = await Promise.all([
        fetch('http://localhost:5000/api/admin/users', { headers }),
        fetch('http://localhost:5000/api/admin/stats', { headers }),
        fetch('http://localhost:5000/api/admin/ads', { headers }),
      ]);
      if (usersRes.ok) setAdminUsers(await usersRes.json());
      if (statsRes.ok) setPlatformStats(await statsRes.json());
      if (adsRes.ok) setAdminAds(await adsRes.json());
    } catch (err) {
      console.error('Admin data fetch failed:', err);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [currentUser?.username]);

  const handleGrantTokens = async (username, amount) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/${encodeURIComponent(username)}/tokens`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-username': currentUser.username,
        },
        body: JSON.stringify({ tokens: amount }),
      });
      if (res.ok) {
        toast.success(`Granted ${amount} coins to ${username}`);
        fetchAdminData();
      }
    } catch {
      toast.error('Failed to grant coins');
    }
  };

  const handleChangePlan = async (username, plan) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/${encodeURIComponent(username)}/subscription`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-username': currentUser.username,
        },
        body: JSON.stringify({ subscription: plan }),
      });
      if (res.ok) {
        toast.success(`Updated ${username} to ${plan}`);
        fetchAdminData();
      }
    } catch {
      toast.error('Failed to update plan');
    }
  };

  const handleAdFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      toast.error('Please select an MP4 or video file');
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      toast.error('Video must be under 25MB. Use a URL for larger files.');
      return;
    }
    setAdVideoFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setAdVideoUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const handleAdUpload = async (e) => {
    e.preventDefault();
    if (!adTitle.trim()) {
      toast.error('Ad title is required');
      return;
    }
    if (!adVideoUrl) {
      toast.error('Upload a video file or paste a direct MP4 URL');
      return;
    }
    setUploadingAd(true);
    try {
      const res = await fetch('http://localhost:5000/api/admin/ads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-username': currentUser.username,
        },
        body: JSON.stringify({
          title: adTitle.trim(),
          brand: adBrand.trim() || 'Sponsored',
          adType,
          videoUrl: adVideoUrl,
          active: true,
        }),
      });
      if (res.ok) {
        toast.success('Ad uploaded! Free users will see it during playback.');
        setAdTitle('');
        setAdBrand('');
        setAdVideoUrl('');
        setAdVideoFile(null);
        setAdType('both');
        setShowAdForm(false);
        fetchAdminData();
      } else {
        const err = await res.json();
        toast.error(err.error || 'Failed to upload ad');
      }
    } catch {
      toast.error('Network error uploading ad');
    } finally {
      setUploadingAd(false);
    }
  };

  const handleToggleAd = async (ad) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/ads/${ad._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-username': currentUser.username,
        },
        body: JSON.stringify({ active: !ad.active }),
      });
      if (res.ok) {
        toast.success(ad.active ? 'Ad disabled' : 'Ad enabled');
        fetchAdminData();
      }
    } catch {
      toast.error('Failed to update ad');
    }
  };

  const handleDeleteAd = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/ads/${id}`, {
        method: 'DELETE',
        headers: { 'x-username': currentUser.username },
      });
      if (res.ok) {
        toast.success('Ad deleted');
        fetchAdminData();
      }
    } catch {
      toast.error('Failed to delete ad');
    }
  };

  const handleToggleAdminPermission = async (targetUsername, currentPermission) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/users/${encodeURIComponent(targetUsername)}/permission`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-username': currentUser.username,
        },
        body: JSON.stringify({ canUpload: !currentPermission }),
      });
      if (res.ok) {
        toast.success(`Upload permission for ${targetUsername} has been ${!currentPermission ? 'AUTHORIZED' : 'REVOKED'}!`, {
          icon: !currentPermission ? '✅' : '🔒'
        });
        fetchAdminData();
      } else {
        const err = await res.json();
        toast.error(err.error || 'Failed to update permission');
      }
    } catch {
      toast.error('Network error updating admin permission');
    }
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-16 min-h-screen">
      {/* Header */}
      <div className="mb-10 pb-6 border-b border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-black uppercase tracking-wider mb-1">
            <Shield size={16} />
            <span>Master Governance Authority</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold font-outfit text-white mb-2">
            {currentUser?.role === 'superadmin' ? 'Super Admin Master Control' : 'Admin Control Center'}
          </h1>
          <p className="text-gray-400 text-sm">
            Authorize admin upload permissions, moderate database movies, and monitor platform activity.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-3">
          <button 
            onClick={() => setCurrentSection('creator-dashboard')}
            className="px-4 py-2 bg-[#FFF515]/15 hover:bg-[#FFF515]/25 border border-[#FFF515]/35 text-[#FFF515] font-bold rounded-xl text-xs transition-all flex items-center space-x-1.5"
          >
            <Film size={14} />
            <span>Upload Studio</span>
          </button>
          <button 
            onClick={() => setCurrentSection('home')}
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-xs transition-all"
          >
            Stream View
          </button>
          <div className="flex items-center space-x-2 bg-amber-500/15 border border-amber-500/30 px-3.5 py-2 rounded-xl text-amber-300">
            <Shield className="h-4 w-4" />
            <span className="text-xs font-black uppercase tracking-wider">
              {currentUser?.role === 'superadmin' ? 'Master Super Admin' : 'Admin Mode'}
            </span>
          </div>
        </div>
      </div>

      {/* Admin Quick Action Navigation Buttons */}
      <div className="mb-8 flex flex-wrap gap-3">
        <button
          onClick={() => {
            const el = document.getElementById("admin-permissions-section");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="flex items-center space-x-2 px-4 py-2.5 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 rounded-xl text-xs font-bold transition-all transform hover:scale-[1.02] shadow-sm cursor-pointer"
        >
          <Shield className="h-4 w-4 text-amber-400" />
          <span>Admin Permissions ({adminUsers.admins?.length || 0})</span>
        </button>

        <button
          onClick={() => {
            const el = document.getElementById("pending-moderation-section");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="flex items-center space-x-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-xl text-xs font-bold transition-all transform hover:scale-[1.02] shadow-sm cursor-pointer"
        >
          <ClipboardList className="h-4 w-4 text-[#FFF515]" />
          <span>Pending Queue ({pendingMovies.length})</span>
        </button>

        <button
          onClick={() => {
            const el = document.getElementById("creators-catalog-section");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="flex items-center space-x-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-xl text-xs font-bold transition-all transform hover:scale-[1.02] shadow-sm cursor-pointer"
        >
          <Users className="h-4 w-4 text-[#FFF85A]" />
          <span>Database Movies ({hostedMovies.length} total)</span>
        </button>

        <button
          onClick={() => {
            const el = document.getElementById("ad-management-section");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="flex items-center space-x-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-xl text-xs font-bold transition-all transform hover:scale-[1.02] shadow-sm cursor-pointer"
        >
          <Megaphone className="h-4 w-4 text-amber-400" />
          <span>Ad Manager ({adminAds.length})</span>
        </button>

        <button
          onClick={() => {
            const el = document.getElementById("user-management-section");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="flex items-center space-x-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-xl text-xs font-bold transition-all transform hover:scale-[1.02] shadow-sm cursor-pointer"
        >
          <UserCog className="h-4 w-4 text-[#EDE200]" />
          <span>User Management ({adminUsers.viewers?.length || 0} viewers)</span>
        </button>

        <button
          onClick={fetchAdminData}
          disabled={loadingUsers}
          className="flex items-center space-x-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold transition-all cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`h-4 w-4 text-gray-400 ${loadingUsers ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>

        <button
          onClick={() => {
            const el = document.getElementById("analytics-overview-section");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          className="flex items-center space-x-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-xl text-xs font-bold transition-all transform hover:scale-[1.02] shadow-sm cursor-pointer"
        >
          <BarChart3 className="h-4 w-4 text-green-400" />
          <span>Analytics Overview</span>
        </button>
      </div>

      {/* Super Admin - Admin Upload Permissions Management */}
      <div id="admin-permissions-section" className="glass p-6 md:p-8 rounded-3xl border border-white/10 mb-10 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b border-white/5 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-black uppercase tracking-wider mb-1">
              <Shield size={14} />
              <span>Super Admin Authority Panel</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold font-outfit text-white">Admin Upload Permission Control</h2>
            <p className="text-xs text-gray-400 mt-1">
              Grant or revoke video hosting privileges for creator admins. Admins cannot upload movies to the database without Super Admin authorization.
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-300">
              Total Admins: {adminUsers.admins?.length || 0}
            </span>
            <button
              onClick={fetchAdminData}
              className="text-xs text-[#FFF515] hover:underline flex items-center space-x-1"
            >
              <RefreshCw size={12} className={loadingUsers ? 'animate-spin' : ''} />
              <span>Sync</span>
            </button>
          </div>
        </div>

        {(!adminUsers.admins || adminUsers.admins.length === 0) ? (
          <p className="text-gray-500 text-sm text-center py-8">No registered creator admins found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th className="text-left">Admin Creator</th>
                  <th className="text-center">Role</th>
                  <th className="text-center">Upload Permission Status</th>
                  <th className="text-center">Plan</th>
                  <th className="text-right">Super Admin Action</th>
                </tr>
              </thead>
              <tbody>
                {adminUsers.admins.map((admin) => (
                  <tr key={admin.username}>
                    <td>
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-xl bg-[#FFF515]/15 border border-[#FFF515]/35 flex items-center justify-center text-xs font-bold text-[#FFF515]">
                          {admin.name ? admin.name[0].toUpperCase() : 'A'}
                        </div>
                        <div>
                          <div className="font-bold text-white text-sm">{admin.name || admin.username}</div>
                          <div className="text-[11px] text-gray-400">{admin.username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-center">
                      <span className="text-xs font-bold text-[#FFF515] uppercase tracking-wider px-2 py-0.5 bg-[#FFF515]/10 rounded-md">
                        {admin.role}
                      </span>
                    </td>
                    <td className="text-center">
                      <span className={`text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider border ${
                        admin.canUpload 
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400' 
                          : 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                      }`}>
                        {admin.canUpload ? '✓ Authorized' : '🔒 Locked / Pending'}
                      </span>
                    </td>
                    <td className="text-center">
                      <span className="text-xs text-gray-300 font-semibold">{admin.subscription || 'Studio Unlimited'}</span>
                    </td>
                    <td className="text-right">
                      <button
                        onClick={() => handleToggleAdminPermission(admin.username, admin.canUpload)}
                        className={`px-3.5 py-1.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer ${
                          admin.canUpload
                            ? 'bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-300'
                            : 'bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 hover:scale-105 shadow-emerald-500/20'
                        }`}
                      >
                        {admin.canUpload ? 'Revoke Permission' : 'Grant Upload Access'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Platform User Stats */}
      {platformStats && (
        <div className="dashboard-grid mb-10">
          <div className="stat-card">
            <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Total Viewers</div>
            <div className="text-3xl font-extrabold font-outfit text-white mb-2">{platformStats.viewerCount}</div>
            <p className="text-[10px] text-[#FFF515] font-semibold">{platformStats.premiumCount} premium subscribers</p>
          </div>
          <div className="stat-card">
            <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Free Tier Users</div>
            <div className="text-3xl font-extrabold font-outfit text-white mb-2">{platformStats.freeViewers}</div>
            <p className="text-[10px] text-gray-400">Watching with ads</p>
          </div>
          <div className="stat-card">
            <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Coins in Circulation</div>
            <div className="text-3xl font-extrabold font-outfit text-yellow-400 mb-2">{platformStats.totalTokensInCirculation}</div>
            <p className="text-[10px] text-yellow-400 font-semibold">10 coins = 1 ad-free view</p>
          </div>
          <div className="stat-card">
            <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Registered Creators</div>
            <div className="text-3xl font-extrabold font-outfit text-white mb-2">{platformStats.creatorCount}</div>
            <p className="text-[10px] text-[#FFF85A]">Content providers</p>
          </div>
        </div>
      )}

      {/* User Management */}
      <div id="user-management-section" className="glass p-6 md:p-8 rounded-3xl border border-white/10 mb-10">
        <h2 className="text-xl md:text-2xl font-bold font-outfit text-white mb-6 pb-3 border-b border-white/5 flex items-center justify-between">
          <span>User Management</span>
          <span className="text-xs font-normal text-gray-500">Manage coins, plans & viewer accounts</span>
        </h2>

        {adminUsers.viewers?.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-8">No registered viewers yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th className="text-left">User</th>
                  <th className="text-left">Plan</th>
                  <th className="text-center">Coins</th>
                  <th className="text-center">Ad-free Views</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {adminUsers.viewers?.map((user) => (
                  <tr key={user.username}>
                    <td>
                      <div className="flex items-center space-x-2">
                        {user.photoUrl ? (
                          <img src={user.photoUrl} alt="" className="w-8 h-8 rounded-lg object-cover border border-white/10" />
                        ) : (
                          <div className="w-8 h-8 rounded-lg bg-[#FFF515]/15 flex items-center justify-center text-xs font-bold text-[#FFF515]">
                            {user.username[0].toUpperCase()}
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-white text-sm">{user.name || user.username}</div>
                          <div className="text-[10px] text-gray-500">{user.username}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                        user.subscription === 'Free Plan' ? 'bg-gray-500/20 text-gray-400' : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {user.subscription}
                      </span>
                    </td>
                    <td className="text-center">
                      <span className="flex items-center justify-center space-x-1 text-yellow-400 font-bold text-sm">
                        <Coins size={12} />{user.tokens ?? 0}
                      </span>
                    </td>
                    <td className="text-center text-sm text-gray-300">{user.freeViewsUsed ?? 0}</td>
                    <td className="text-right">
                      <div className="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => handleGrantTokens(user.username, (user.tokens || 0) + 10)}
                          className="px-2 py-1 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 font-bold rounded-lg text-[10px] transition-all"
                          title="Grant 10 coins"
                        >
                          +10 Coins
                        </button>
                        {user.subscription === 'Free Plan' ? (
                          <button
                            onClick={() => handleChangePlan(user.username, 'Studio Unlimited')}
                            className="px-2 py-1 bg-green-600/20 hover:bg-green-600/30 text-green-400 font-bold rounded-lg text-[10px] transition-all"
                          >
                            Upgrade
                          </button>
                        ) : (
                          <button
                            onClick={() => handleChangePlan(user.username, 'Free Plan')}
                            className="px-2 py-1 bg-gray-500/20 hover:bg-gray-500/30 text-gray-400 font-bold rounded-lg text-[10px] transition-all"
                          >
                            Downgrade
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Ad Management — Admin only */}
      <div id="ad-management-section" className="glass p-6 md:p-8 rounded-3xl border border-white/10 mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-3 border-b border-white/5 gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold font-outfit text-white">Ad Manager</h2>
            <p className="text-xs text-gray-500 mt-1">Upload ads shown to Free Plan viewers before & during videos</p>
          </div>
          <button
            onClick={() => setShowAdForm(!showAdForm)}
            className="flex items-center space-x-2 px-4 py-2.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-400 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <Upload size={14} />
            <span>{showAdForm ? 'Cancel Upload' : 'Upload New Ad'}</span>
          </button>
        </div>

        {showAdForm && (
          <form onSubmit={handleAdUpload} className="mb-8 p-5 bg-white/5 border border-white/10 rounded-2xl space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5">Ad Title *</label>
                <input
                  type="text"
                  value={adTitle}
                  onChange={(e) => setAdTitle(e.target.value)}
                  placeholder="e.g. Nike Summer Sale"
                  className="w-full h-10 bg-black/40 border border-white/10 rounded-lg px-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5">Brand Name</label>
                <input
                  type="text"
                  value={adBrand}
                  onChange={(e) => setAdBrand(e.target.value)}
                  placeholder="e.g. Nike"
                  className="w-full h-10 bg-black/40 border border-white/10 rounded-lg px-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5">When to Show</label>
              <select
                value={adType}
                onChange={(e) => setAdType(e.target.value)}
                className="w-full h-10 bg-black/40 border border-white/10 rounded-lg px-3 text-sm text-white focus:outline-none focus:border-amber-500/50"
              >
                <option value="both">Pre-roll + Mid-roll (Both)</option>
                <option value="preroll">Pre-roll only (before video)</option>
                <option value="midroll">Mid-roll only (during video)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1.5">Video Source</label>
              <div className="flex space-x-2 mb-3">
                <button
                  type="button"
                  onClick={() => setAdUploadMode('url')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${adUploadMode === 'url' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-white/5 text-gray-400 border border-white/10'}`}
                >
                  MP4 URL
                </button>
                <button
                  type="button"
                  onClick={() => setAdUploadMode('file')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${adUploadMode === 'file' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-white/5 text-gray-400 border border-white/10'}`}
                >
                  Upload File
                </button>
              </div>
              {adUploadMode === 'url' ? (
                <input
                  type="url"
                  value={adVideoUrl}
                  onChange={(e) => setAdVideoUrl(e.target.value)}
                  placeholder="https://example.com/your-ad.mp4"
                  className="w-full h-10 bg-black/40 border border-white/10 rounded-lg px-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
                />
              ) : (
                <label className="flex items-center justify-center w-full h-24 bg-black/40 border border-dashed border-white/20 rounded-lg cursor-pointer hover:border-amber-500/40 transition-all">
                  <div className="text-center">
                    <Upload size={20} className="mx-auto text-gray-400 mb-1" />
                    <span className="text-xs text-gray-400">{adVideoFile ? adVideoFile.name : 'Choose MP4 video (max 25MB)'}</span>
                  </div>
                  <input type="file" accept="video/mp4,video/*" onChange={handleAdFileChange} className="hidden" />
                </label>
              )}
            </div>

            <button
              type="submit"
              disabled={uploadingAd}
              className="w-full py-2.5 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black rounded-xl text-sm uppercase transition-all disabled:opacity-50 cursor-pointer"
            >
              {uploadingAd ? 'Uploading...' : 'Publish Ad to Free Users'}
            </button>
          </form>
        )}

        {adminAds.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl">
            <Megaphone className="h-12 w-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">No custom ads yet. Default sample ads are playing.</p>
            <p className="text-gray-500 text-xs mt-1">Upload an ad above — only admins can do this.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th className="text-left">Ad</th>
                  <th className="text-left">Type</th>
                  <th className="text-center">Status</th>
                  <th className="text-left">Uploaded By</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {adminAds.map((ad) => (
                  <tr key={ad._id}>
                    <td>
                      <div className="font-bold text-white text-sm">{ad.title}</div>
                      <div className="text-[10px] text-gray-500">{ad.brand}</div>
                    </td>
                    <td>
                      <span className="text-xs font-semibold text-amber-400 capitalize">{ad.adType}</span>
                    </td>
                    <td className="text-center">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${ad.active ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                        {ad.active ? 'Live' : 'Off'}
                      </span>
                    </td>
                    <td className="text-xs text-gray-400">{ad.uploadedBy}</td>
                    <td className="text-right">
                      <div className="flex items-center justify-end space-x-1.5">
                        <button
                          onClick={() => handleToggleAd(ad)}
                          className="px-2 py-1 bg-white/5 hover:bg-white/10 text-gray-300 font-bold rounded-lg text-[10px] transition-all"
                        >
                          {ad.active ? 'Disable' : 'Enable'}
                        </button>
                        <button
                          onClick={() => handleDeleteAd(ad._id)}
                          className="p-1.5 text-gray-400 hover:text-red-500 bg-white/5 hover:bg-red-500/10 rounded-lg transition-all"
                          title="Delete ad"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Global Analytics Overview */}
      <div id="analytics-overview-section" className="dashboard-grid mb-10">
        <div className="stat-card">
          <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Moderation Queue</div>
          <div className="text-3xl font-extrabold font-outfit text-white mb-2">{pendingMovies.length}</div>
          <p className="text-[10px] text-[#FFF515] font-semibold">Pending video submissions</p>
        </div>
        <div className="stat-card">
          <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Registered Creators</div>
          <div className="text-3xl font-extrabold font-outfit text-white mb-2">{creatorCount || 1}</div>
          <p className="text-[10px] text-gray-400">Active content providers</p>
        </div>
        <div className="stat-card">
          <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Platform Revenue</div>
          <div className="text-3xl font-extrabold font-outfit text-green-400 mb-2">${totalRevenue + 98}</div>
          <p className="text-[10px] text-green-400 font-semibold">+$38 this week</p>
        </div>
        <div className="stat-card">
          <div className="text-gray-400 font-semibold text-xs uppercase tracking-wider mb-2">Active Creators Catalog</div>
          <div className="text-3xl font-extrabold font-outfit text-white mb-2">{activeMovies.length} Live</div>
          <p className="text-[10px] text-gray-400">{rejectedMovies.length} rejected requests</p>
        </div>
      </div>

      {/* Moderation Queue */}
      <div id="pending-moderation-section" className="glass p-6 md:p-8 rounded-3xl border border-white/10 mb-10">
        <h2 className="text-xl md:text-2xl font-bold font-outfit text-white mb-6 pb-3 border-b border-white/5">
          Pending Moderation Requests
        </h2>

        {pendingMovies.length === 0 ? (
          <div className="text-center py-16">
            <CheckCircle className="h-16 w-16 text-green-500/80 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-1">Moderation queue clear</h3>
            <p className="text-gray-400 text-sm">All uploaded content has been successfully reviewed.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th className="text-left">Video Info</th>
                  <th className="text-left">Creator</th>
                  <th className="text-left">Genre</th>
                  <th className="text-left">Synopsis</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pendingMovies.map(movie => (
                  <tr key={movie.id}>
                    <td className="w-1/4">
                      <div className="flex items-center space-x-3">
                        <img src={movie.poster_path} alt={movie.title} className="w-12 h-16 object-cover rounded-lg border border-white/10 shrink-0" />
                        <div>
                          <div className="font-bold text-white text-base leading-tight">{movie.title}</div>
                          {movie.isLocal || (movie.video_id && (movie.video_id.startsWith('blob:') || movie.video_id.includes('://'))) ? (
                            <a 
                              href={movie.video_id} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-xs text-[#FFF515] hover:underline mt-1 block"
                            >
                              Preview Local Video File
                            </a>
                          ) : (
                            <a 
                              href={`https://www.youtube.com/watch?v=${movie.video_id}`} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-xs text-[#FFF515] hover:underline mt-1 block"
                            >
                              Watch Video Source
                            </a>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="text-sm font-semibold text-gray-300">{movie.creator}</td>
                    <td className="text-sm font-semibold text-gray-300">{movie.genreName || "Action"}</td>
                    <td className="text-xs text-gray-400 max-w-xs truncate">{movie.overview}</td>
                    <td className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button 
                          onClick={() => {
                            onApproveVideo(movie.id);
                            toast.success(`"${movie.title}" has been approved!`);
                          }}
                          className="px-3.5 py-1.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg text-xs transition-all"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => {
                            onRejectVideo(movie.id);
                            toast.error(`"${movie.title}" rejected.`);
                          }}
                          className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg text-xs transition-all"
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Live Creators Catalog */}
      <div id="creators-catalog-section" className="glass p-6 md:p-8 rounded-3xl border border-white/10">
        <h2 className="text-xl md:text-2xl font-bold font-outfit text-white mb-6 pb-3 border-b border-white/5">
          Global Creators Catalog
        </h2>

        {hostedMovies.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No hosted items cataloged yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="dashboard-table">
              <thead>
                <tr>
                  <th className="text-left">Video</th>
                  <th className="text-left">Creator</th>
                  <th className="text-center">Views</th>
                  <th className="text-center">Status</th>
                  <th className="text-right">Manage</th>
                </tr>
              </thead>
              <tbody>
                {hostedMovies.map(movie => (
                  <tr key={movie.id}>
                    <td>
                      <div className="flex items-center space-x-3">
                        <img src={movie.poster_path} alt={movie.title} className="w-10 h-14 object-cover rounded-lg border border-white/10 shrink-0" />
                        <div>
                          <div className="font-bold text-white text-sm leading-tight">{movie.title}</div>
                          <div className="text-[10px] text-gray-500">{movie.genreName || "Action"}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-xs text-gray-300 font-semibold">{movie.creator || "Sanjit Kumar Sharma"}</td>
                    <td className="text-center text-sm font-bold text-white">{movie.views || 0}</td>
                    <td className="text-center">
                      <span className={`status-capsule ${
                        movie.status === 'approved' ? 'status-capsule-approved' : 
                        movie.status === 'rejected' ? 'status-capsule-rejected' : 'status-capsule-pending'
                      }`}>
                        {movie.status === 'approved' ? 'Live' : 
                         movie.status === 'rejected' ? 'Rejected' : 'Pending'}
                      </span>
                    </td>
                    <td className="text-right">
                      <button 
                        onClick={() => {
                          onDeleteVideo(movie.id);
                          toast.success("Content deleted from platform.");
                        }}
                        className="p-1.5 text-gray-400 hover:text-red-500 transition-colors bg-white/5 hover:bg-red-500/10 rounded-lg"
                        title="Delete from Catalog"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// View All Category Modal Component
const ViewAllModal = ({ category, onClose, onMovieClick, imageBaseUrl }) => {
  if (!category) return null;
  const { title, movies } = category;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/85 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-gradient-to-br from-[#232008] via-[#131205] to-[#090803] border border-[#FFF515]/25 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-6 md:p-8 w-full max-w-7xl relative overflow-hidden text-white my-8 max-h-[90vh] flex flex-col"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Ambient Glows */}
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#FFF515]/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#B2AB0F]/10 rounded-full blur-3xl pointer-events-none"></div>

          {/* Header */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10 flex-shrink-0">
            <h2 className="text-2xl md:text-3xl font-black font-outfit tracking-tight">
              {typeof title === 'string' ? title : 'Category Collection'}
            </h2>
            <button 
              onClick={onClose} 
              className="p-2.5 hover:bg-white/5 rounded-full transition-colors border border-white/5 hover:border-white/10 text-gray-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Grid Layout of Movies */}
          <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 pb-6">
            {movies.map((movie, index) => (
              <div 
                key={movie.id}
                className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-300 hover:scale-[1.03] shadow-lg cursor-pointer"
                onClick={() => {
                  onMovieClick(movie);
                  onClose();
                }}
              >
                <div className="aspect-[2/3] w-full bg-gray-800 relative">
                  <img
                    src={
                      movie.poster_path?.startsWith("http")
                        ? movie.poster_path
                        : `https://image.tmdb.org/t/p/w500${movie.poster_path || movie.backdrop_path}`
                    }
                    alt={movie.title || movie.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Badge */}
                  {movie.custom_badge && (
                    <span className="absolute top-2.5 left-2.5 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider shadow-md">
                      {movie.custom_badge}
                    </span>
                  )}
                  {movie.vote_average > 0 && (
                    <span className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-md text-yellow-500 text-[10px] font-black px-1.5 py-0.5 rounded flex items-center gap-0.5 border border-white/10 shadow-md">
                      ★ {movie.vote_average.toFixed(1)}
                    </span>
                  )}

                  {/* Play Overlay */}
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#FFF515] flex items-center justify-center text-black shadow-xl transform scale-75 group-hover:scale-100 transition-all duration-300">
                      <Play size={20} className="fill-black translate-x-[1.5px]" />
                    </div>
                  </div>
                </div>
                
                <div className="p-3 bg-black/40">
                  <h4 className="font-bold text-sm truncate text-gray-100 group-hover:text-[#FFF515] transition-colors">
                    {movie.title || movie.name}
                  </h4>
                  <p className="text-[11px] text-gray-500 mt-1 font-semibold flex items-center justify-between">
                    <span className="capitalize">{movie.media_type || "Movie"}</span>
                    <span>{movie.release_date?.split("-")[0] || movie.first_air_date?.split("-")[0]}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// Export all components
export const Components = {
  Navbar,
  Sidebar,
  HeroSection,
  ContentRow,
  MovieCard,
  MovieModal,
  SearchModal,
  SoundtracksSection,
  ActorSection,
  NotificationCenter,
  CommunityReviews: () => null, // Placeholder
  ThemeToggle,
  TrendingMeter,
  SmartCategories,
  ContinueWatching,
  AIRecommendations,
  LoadingSpinner,
  CreatorDashboard,
  AdminDashboard,
  ViewAllModal
};