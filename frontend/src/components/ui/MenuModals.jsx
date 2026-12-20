import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Trash2, Heart, History, Tv, Smartphone, HelpCircle, Search, ChevronDown, Check, Plus } from "lucide-react";
import toast from "react-hot-toast";

// Common Modal Backdrop wrapper
const ModalBackdrop = ({ children, onClose }) => (
  <motion.div
    className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 overflow-y-auto"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    {children}
  </motion.div>
);

// Common Modal Container
const ModalContainer = ({ children, maxWidth = "max-w-2xl" }) => (
  <motion.div
    className={`bg-gradient-to-br from-[#232008] via-[#131205] to-[#090803] border border-[#FFF515]/25 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-6 md:p-8 w-full ${maxWidth} relative overflow-hidden text-white my-8`}
    initial={{ scale: 0.9, opacity: 0, y: 20 }}
    animate={{ scale: 1, opacity: 1, y: 0 }}
    exit={{ scale: 0.9, opacity: 0, y: 20 }}
    transition={{ type: "spring", duration: 0.5 }}
    onClick={(e) => e.stopPropagation()}
  >
    {/* Ambient Glows */}
    <div className="absolute -bottom-20 -left-20 w-44 h-44 bg-[#FFF515]/10 rounded-full blur-3xl pointer-events-none"></div>
    <div className="absolute -top-20 -right-20 w-44 h-44 bg-[#B2AB0F]/10 rounded-full blur-3xl pointer-events-none"></div>
    {children}
  </motion.div>
);

// 1. My List Modal
export function MyListModal({ open, onClose, favorites = [], onMovieClick }) {
  if (!open) return null;

  return (
    <AnimatePresence>
      <ModalBackdrop onClose={onClose}>
        <ModalContainer maxWidth="max-w-3xl">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <h2 className="text-2xl font-black font-outfit flex items-center gap-2.5">
              <Plus className="text-[#FFF515] w-6 h-6 stroke-[3]" />
              My List
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          {favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
              <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-gray-400">
                <Heart size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Your list is empty</h3>
                <p className="text-sm text-gray-400 max-w-sm mt-1">
                  Tap 'Add to My List' on any movie or show to save it for later.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto pr-2">
              {favorites.map((movie) => (
                <div
                  key={movie.id}
                  className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/5 hover:border-white/25 transition-all duration-300 hover:scale-[1.03] shadow-lg cursor-pointer"
                  onClick={() => {
                    onMovieClick(movie);
                    onClose();
                  }}
                >
                  <div className="aspect-[16/9] w-full bg-gray-800 relative">
                    <img
                      src={
                        movie.backdrop_path?.startsWith("http")
                          ? movie.backdrop_path
                          : `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
                      }
                      alt={movie.title || movie.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-[#FFF515] flex items-center justify-center text-black shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                        <Play size={18} className="fill-black translate-x-[1px]" />
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-bold text-sm truncate">{movie.title || movie.name}</h4>
                    <p className="text-xs text-gray-400 mt-0.5 capitalize">
                      {movie.media_type || "Movie"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ModalContainer>
      </ModalBackdrop>
    </AnimatePresence>
  );
}

// 2. Language Preferences Modal
export function LanguagePreferencesModal({ open, onClose, preferredLanguages = [], onSave }) {
  const languagesList = [
    "English",
    "Hindi",
    "Punjabi",
    "Tamil",
    "Telugu",
    "Bengali",
    "Malayalam",
    "Kannada",
    "Marathi",
  ];

  const [selectedLangs, setSelectedLangs] = useState(
    preferredLanguages.length > 0 ? preferredLanguages : ["English", "Hindi"]
  );

  if (!open) return null;

  const toggleLanguage = (lang) => {
    if (selectedLangs.includes(lang)) {
      if (selectedLangs.length === 1) {
        toast.error("Please select at least one language preference.");
        return;
      }
      setSelectedLangs(prev => prev.filter(l => l !== lang));
    } else {
      setSelectedLangs(prev => [...prev, lang]);
    }
  };

  const handleSave = () => {
    onSave(selectedLangs);
    toast.success("Language preferences updated!");
    onClose();
  };

  return (
    <AnimatePresence>
      <ModalBackdrop onClose={onClose}>
        <ModalContainer maxWidth="max-w-md">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <h2 className="text-2xl font-black font-outfit flex items-center gap-2.5">
              <Globe className="text-[#FFF515] w-6 h-6" />
              Content Language
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-6">
            {languagesList.map((lang) => {
              const selected = selectedLangs.includes(lang);
              return (
                <button
                  key={lang}
                  onClick={() => toggleLanguage(lang)}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-sm font-semibold transition-all duration-200 ${
                    selected
                      ? "bg-[#FFF515]/10 border-[#FFF515] text-white"
                      : "bg-white/5 border-white/5 hover:border-white/10 text-gray-400 hover:text-white"
                  }`}
                >
                  <span>{lang}</span>
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                      selected
                        ? "bg-[#FFF515] border-[#FFF515] text-black"
                        : "border-gray-600 bg-black/20"
                    }`}
                  >
                    {selected && <Check size={14} className="stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3.5 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black rounded-xl text-sm transition-all shadow-md transform hover:scale-[1.01]"
          >
            Save Preferences
          </button>
        </ModalContainer>
      </ModalBackdrop>
    </AnimatePresence>
  );
}

// 3. Watch History Modal
export function WatchHistoryModal({ open, onClose, watchHistory = [], onMovieClick, onClearAll, onRemoveItem }) {
  if (!open) return null;

  return (
    <AnimatePresence>
      <ModalBackdrop onClose={onClose}>
        <ModalContainer maxWidth="max-w-2xl">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <h2 className="text-2xl font-black font-outfit flex items-center gap-2.5">
              <History className="text-[#FFF515] w-6 h-6" />
              Watch History
            </h2>
            <div className="flex items-center gap-3">
              {watchHistory.length > 0 && (
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure you want to clear your entire watch history?")) {
                      onClearAll();
                    }
                  }}
                  className="text-xs font-bold text-red-500 hover:text-red-400 hover:underline px-2.5 py-1 rounded hover:bg-red-500/10 transition-colors"
                >
                  Clear All
                </button>
              )}
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>
          </div>

          {watchHistory.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
              <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-gray-400">
                <History size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg">No watch history</h3>
                <p className="text-sm text-gray-400 max-w-sm mt-1">
                  Movies and shows you watch will appear here. Start watching now!
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3.5 max-h-[60vh] overflow-y-auto pr-2">
              {watchHistory.map((movie) => (
                <div
                  key={movie.id}
                  className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all duration-200"
                >
                  <div
                    className="flex items-center gap-4 cursor-pointer flex-1 min-w-0"
                    onClick={() => {
                      onMovieClick(movie);
                      onClose();
                    }}
                  >
                    <div className="w-24 h-14 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={
                          movie.backdrop_path?.startsWith("http")
                            ? movie.backdrop_path
                            : `https://image.tmdb.org/t/p/w500${movie.backdrop_path || movie.poster_path}`
                        }
                        alt={movie.title || movie.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-sm text-white truncate">{movie.title || movie.name}</h4>
                      <p className="text-xs text-gray-400 mt-0.5 capitalize">
                        {movie.media_type || "Movie"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        onMovieClick(movie);
                        onClose();
                      }}
                      className="p-2 bg-white/5 hover:bg-[#FFF515]/20 text-[#FFF515] hover:text-[#FFF515] rounded-lg transition-colors"
                      title="Play movie"
                    >
                      <Play size={16} className="fill-current" />
                    </button>
                    <button
                      onClick={() => onRemoveItem(movie.id)}
                      className="p-2 bg-white/5 hover:bg-red-500/20 text-red-500 rounded-lg transition-colors"
                      title="Remove from history"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ModalContainer>
      </ModalBackdrop>
    </AnimatePresence>
  );
}

// 4. Activate TV Modal
export function ActivateTvModal({ open, onClose }) {
  const [code, setCode] = useState("8F2A");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleRefreshCode = () => {
    setLoading(true);
    setTimeout(() => {
      const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      let newCode = "";
      for (let i = 0; i < 4; i++) {
        newCode += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setCode(newCode);
      setLoading(false);
      toast.success("New code generated!");
    }, 600);
  };

  return (
    <AnimatePresence>
      <ModalBackdrop onClose={onClose}>
        <ModalContainer maxWidth="max-w-md">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <h2 className="text-2xl font-black font-outfit flex items-center gap-2.5">
              <Tv className="text-[#FFF515] w-6 h-6" />
              Activate TV
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-col items-center py-6 text-center">
            <div className="w-16 h-16 bg-[#FFF515]/15 rounded-full flex items-center justify-center mb-6 animate-pulse">
              <Tv className="text-[#FFF515] w-8 h-8" />
            </div>

            <p className="text-sm text-gray-400 mb-6 max-w-xs leading-relaxed">
              Pair your account with your Smart TV or streaming stick to watch on the big screen.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-2xl px-8 py-5 mb-6 relative">
              {loading ? (
                <div className="text-2xl font-black tracking-[0.25em] text-[#FFF515] animate-pulse">
                  ----
                </div>
              ) : (
                <div className="text-4xl font-extrabold tracking-[0.25em] text-[#FFF515] font-mono select-all">
                  {code}
                </div>
              )}
            </div>

            <div className="w-full text-left bg-white/5 border border-white/5 p-5 rounded-2xl space-y-3 mb-6">
              <div className="flex gap-3 text-xs leading-relaxed text-gray-300">
                <span className="w-5 h-5 bg-[#FFF515]/20 text-[#FFF515] rounded-full flex items-center justify-center font-bold flex-shrink-0">1</span>
                <span>Open the STREAMFIX app on your Smart TV, Android TV, or Apple TV.</span>
              </div>
              <div className="flex gap-3 text-xs leading-relaxed text-gray-300">
                <span className="w-5 h-5 bg-[#FFF515]/20 text-[#FFF515] rounded-full flex items-center justify-center font-bold flex-shrink-0">2</span>
                <span>Navigate to Settings / Profile and select <strong>Login with Code</strong>.</span>
              </div>
              <div className="flex gap-3 text-xs leading-relaxed text-gray-300">
                <span className="w-5 h-5 bg-[#FFF515]/20 text-[#FFF515] rounded-full flex items-center justify-center font-bold flex-shrink-0">3</span>
                <span>Enter the 4-digit code shown above to connect your account.</span>
              </div>
            </div>

            <button
              onClick={handleRefreshCode}
              disabled={loading}
              className="text-xs font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 hover:underline"
            >
              Get a new activation code
            </button>
          </div>
        </ModalContainer>
      </ModalBackdrop>
    </AnimatePresence>
  );
}

// 5. Download App Modal
export function DownloadAppModal({ open, onClose }) {
  if (!open) return null;

  return (
    <AnimatePresence>
      <ModalBackdrop onClose={onClose}>
        <ModalContainer maxWidth="max-w-md">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <h2 className="text-2xl font-black font-outfit flex items-center gap-2.5">
              <Smartphone className="text-[#FFF515] w-6 h-6" />
              Download Mobile App
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-col items-center py-4 text-center">
            <div className="w-16 h-16 bg-[#FFF515]/15 rounded-full flex items-center justify-center mb-6">
              <Smartphone className="text-[#FFF515] w-8 h-8" />
            </div>

            <p className="text-sm text-gray-400 mb-8 max-w-xs leading-relaxed">
              Watch offline, save data, and stream in background on Android & iOS mobile devices.
            </p>

            <div className="grid grid-cols-2 gap-8 w-full mb-8">
              {/* iOS Download */}
              <div className="flex flex-col items-center space-y-3 bg-white/5 border border-white/5 p-4 rounded-2xl">
                <span className="text-xs font-bold text-gray-300">iOS (App Store)</span>
                {/* Mock QR Code */}
                <div className="w-28 h-28 bg-white p-2 rounded-xl flex items-center justify-center relative shadow-lg">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                    <rect x="0" y="0" width="30" height="30" fill="currentColor" />
                    <rect x="5" y="5" width="20" height="20" fill="white" />
                    <rect x="10" y="10" width="10" height="10" fill="currentColor" />
                    
                    <rect x="70" y="0" width="30" height="30" fill="currentColor" />
                    <rect x="75" y="5" width="20" height="20" fill="white" />
                    <rect x="80" y="10" width="10" height="10" fill="currentColor" />
                    
                    <rect x="0" y="70" width="30" height="30" fill="currentColor" />
                    <rect x="5" y="75" width="20" height="20" fill="white" />
                    <rect x="10" y="80" width="10" height="10" fill="currentColor" />
                    
                    {/* Random patterns */}
                    <rect x="40" y="10" width="15" height="15" fill="currentColor" />
                    <rect x="45" y="35" width="10" height="10" fill="currentColor" />
                    <rect x="10" y="45" width="20" height="10" fill="currentColor" />
                    <rect x="75" y="45" width="15" height="25" fill="currentColor" />
                    <rect x="40" y="65" width="25" height="15" fill="currentColor" />
                    <rect x="70" y="80" width="15" height="10" fill="currentColor" />
                  </svg>
                  {/* Apple Icon */}
                  <div className="absolute inset-0 m-auto w-7 h-7 bg-white rounded-full flex items-center justify-center border border-gray-100 shadow-sm text-black text-[10px] font-bold">
                    iOS
                  </div>
                </div>
                <a
                  href="https://apps.apple.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 bg-white/10 hover:bg-white/15 border border-white/5 rounded-lg text-xs font-bold text-white transition-all w-full text-center"
                >
                  App Store
                </a>
              </div>

              {/* Android Download */}
              <div className="flex flex-col items-center space-y-3 bg-white/5 border border-white/5 p-4 rounded-2xl">
                <span className="text-xs font-bold text-gray-300">Android (Google Play)</span>
                {/* Mock QR Code */}
                <div className="w-28 h-28 bg-white p-2 rounded-xl flex items-center justify-center relative shadow-lg">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-black">
                    <rect x="0" y="0" width="30" height="30" fill="currentColor" />
                    <rect x="5" y="5" width="20" height="20" fill="white" />
                    <rect x="10" y="10" width="10" height="10" fill="currentColor" />
                    
                    <rect x="70" y="0" width="30" height="30" fill="currentColor" />
                    <rect x="75" y="5" width="20" height="20" fill="white" />
                    <rect x="80" y="10" width="10" height="10" fill="currentColor" />
                    
                    <rect x="0" y="70" width="30" height="30" fill="currentColor" />
                    <rect x="5" y="75" width="20" height="20" fill="white" />
                    <rect x="10" y="80" width="10" height="10" fill="currentColor" />
                    
                    {/* Random patterns */}
                    <rect x="35" y="5" width="10" height="25" fill="currentColor" />
                    <rect x="55" y="20" width="10" height="15" fill="currentColor" />
                    <rect x="40" y="45" width="25" height="10" fill="currentColor" />
                    <rect x="70" y="55" width="10" height="15" fill="currentColor" />
                    <rect x="35" y="65" width="15" height="25" fill="currentColor" />
                    <rect x="80" y="75" width="15" height="20" fill="currentColor" />
                  </svg>
                  {/* Play Store text tag */}
                  <div className="absolute inset-0 m-auto w-7 h-7 bg-white rounded-full flex items-center justify-center border border-gray-100 shadow-sm text-green-600 text-[8px] font-black">
                    APK
                  </div>
                </div>
                <a
                  href="https://play.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 bg-[#FFF515]/10 hover:bg-[#FFF515]/20 border border-[#FFF515]/10 rounded-lg text-xs font-bold text-[#FFF515] transition-all w-full text-center"
                >
                  Play Store
                </a>
              </div>
            </div>

            <div className="text-[11px] text-gray-500 leading-normal max-w-xs">
              Point your smartphone's camera at either QR code to download and install the STREAMFIX App.
            </div>
          </div>
        </ModalContainer>
      </ModalBackdrop>
    </AnimatePresence>
  );
}

// 6. Help Center FAQ Accordion Modal
export function HelpCenterModal({ open, onClose }) {
  const faqs = [
    {
      q: "How do I upgrade to Premium?",
      a: "Click your profile avatar in the navigation bar to open user details. Under the subscription area, click 'Buy Premium (₹149/mo)' to activate Studio Unlimited subscription, enabling complete ad-free streaming on all devices."
    },
    {
      q: "What are ad-free tokens and how do I use them?",
      a: "Upon registration, all free plan viewers receive 10 complimentary ad-free tokens. When playing any title, a prompt allows consuming 10 tokens to bypass advertisements for that specific stream. Tokens help users enjoy ad-free viewing without upgrading instantly."
    },
    {
      q: "How does Kids Mode work?",
      a: "Kids Mode blocks horror, thriller, and PG-13 or adult content. All lists on the homepage dynamically update to show family-safe anime, cartoons, and comedies. The featured banner switches to kid-appropriate choices like Spy x Family. Toggle it on/off in the menu dropdown."
    },
    {
      q: "Which devices are compatible with STREAMFIX?",
      a: "STREAMFIX supports web browsers on desktops and laptops, mobile apps on Android and iOS, streaming players like Fire TV Stick, Apple TV, and Google Chromecast, and Smart TV platforms including LG webOS, Samsung Tizen, and Jio Set-Top Box."
    },
    {
      q: "Can I download videos to watch offline?",
      a: "Yes. Content downloading is fully supported on mobile platforms. Open the STREAMFIX app on your iOS or Android smartphone, navigate to a movie details screen, and tap the download icon. Scan the QR code in 'Download App' menu to install."
    }
  ];

  const [expandedIndex, setExpandedIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  if (!open) return null;

  const toggleExpand = (index) => {
    setExpandedIndex(prev => prev === index ? null : index);
  };

  const filteredFaqs = faqs.filter(
    faq =>
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AnimatePresence>
      <ModalBackdrop onClose={onClose}>
        <ModalContainer maxWidth="max-w-xl">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <h2 className="text-2xl font-black font-outfit flex items-center gap-2.5">
              <HelpCircle className="text-[#FFF515] w-6 h-6" />
              Help Center
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="relative mb-5">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input
              type="text"
              placeholder="Search help topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#FFF515] transition-colors"
            />
          </div>

          <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-2">
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-10 text-gray-400 text-sm">
                No matching articles found. Try a different search term.
              </div>
            ) : (
              filteredFaqs.map((faq, i) => {
                const isExpanded = expandedIndex === i;
                return (
                  <div
                    key={i}
                    className="border border-white/5 rounded-2xl overflow-hidden bg-white/5 transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleExpand(i)}
                      className="w-full flex items-center justify-between p-4 text-left font-bold text-sm text-gray-200 hover:text-white transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={16}
                        className={`text-gray-400 transition-transform duration-300 ${
                          isExpanded ? "rotate-180 text-white" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 pt-0 border-t border-white/5 text-xs text-gray-400 leading-relaxed font-medium">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>
        </ModalContainer>
      </ModalBackdrop>
    </AnimatePresence>
  );
}
