import React, { useState } from "react";
import { 
  Facebook, 
  Twitter, 
  Youtube, 
  Linkedin, 
  Instagram, 
  ChevronDown, 
  ChevronUp, 
  Play,
  QrCode,
  Smartphone
} from "lucide-react";

export function Footer() {
  const [linksExpanded, setLinksExpanded] = useState(false);
  const [textExpanded, setTextExpanded] = useState(false);

  const categoryColumns = [
    {
      title: "DCPLAYAR Original",
      links: [
        "Aashram",
        "Indori Ishq",
        "Bhaukaal",
        "Campus Diaries",
        "Matsya Kaand",
        "High",
        "Raktanchal",
        "Queen",
        "Samantar",
        "Thinkistan"
      ]
    },
    {
      title: "Movies by Language",
      links: [
        "Hindi Movies",
        "Tamil Movies",
        "Telugu Movies",
        "Bengali Movies",
        "Punjabi Movies",
        "Malayalam Movies",
        "Kannada Movies",
        "Marathi Movies",
        "Gujarati Movies",
        "English Movies"
      ]
    },
    {
      title: "Movies by Genre",
      links: [
        "Crime Movies",
        "Action Movies",
        "Comedy Movies",
        "Romance Movies",
        "Horror Movies",
        "Thriller Movies",
        "Drama Movies",
        "Sci-Fi Movies",
        "Documentary Movies",
        "Family Movies"
      ]
    },
    {
      title: "Down the Lane",
      links: [
        "2024 Hindi Movies",
        "2023 Web Series",
        "2022 Shows",
        "Popular Dramas",
        "Award Winners",
        "Nostalgic Classics",
        "Top Rated Picks",
        "New Arrivals",
        "Trending Series",
        "Viewer Choice"
      ]
    },
    {
      title: "New Shows",
      links: [
        "Rise and Fall",
        "First Love",
        "Obsession",
        "Love and War",
        "Midnight Sun",
        "Crimson Heart",
        "Silent Echo",
        "Shadow Play",
        "Wild Run",
        "Lost & Found"
      ]
    },
    {
      title: "International Shows",
      links: [
        "My Home My Destiny",
        "Day Dreamer",
        "Twinkling Watermelon",
        "Our Secret",
        "Everyone Loves Me",
        "Vimal Khanna",
        "Our Glamorous Time",
        "Promise in the Hallway",
        "Love Under the Moon",
        "Silent Romance"
      ]
    }
  ];

  const seoTexts = [
    {
      title: "Watch Bhay: The Gaurav Tiwari Mystery All Episode Online on DCPLAYAR for Free!",
      content: "Watch The Gaurav Tiwari Mystery in a gripping series inspired by the real life paranormal investigator Gaurav Tiwari, exploring the mysteries of the unknown and paranormal activities."
    },
    {
      title: "Watch the Latest Movies in Regional Languages and TV Shows Online on DCPLAYAR",
      content: "If you are looking for the latest movies, most popular web shows, regional content in Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali, or Marathi, we have got you covered."
    },
    {
      title: "Stream New Released TV Shows, Trailers for Free Online on DCPLAYAR",
      content: "While entertainment has no language, it sure has a home. Stream new shows, trailers, exclusive clips, and soundtracks for free online on DCPLAYAR."
    }
  ];

  return (
    <footer className="w-full bg-[#07060a] border-t border-white/5 text-gray-400 text-xs md:text-sm font-sans pt-12 pb-8 px-4 md:px-16 select-none relative z-10">
      
      {/* Category Links Expandable Grid */}
      <div className="max-w-7xl mx-auto border-b border-white/5 pb-8 mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 transition-all duration-500 ease-in-out">
          {categoryColumns.map((col, idx) => (
            <div key={idx} className="space-y-3">
              <h4 className="text-white font-bold text-sm tracking-wide">{col.title}</h4>
              <ul className="space-y-2">
                {(linksExpanded ? col.links : col.links.slice(0, 3)).map((link, lIdx) => (
                  <li key={lIdx} className="animate-fade-in">
                    <a 
                      href="#" 
                      onClick={(e) => e.preventDefault()} 
                      className="hover:text-[#0080ff] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Expand / Collapse Button for Links */}
        <div className="mt-8 flex justify-center">
          <button 
            onClick={() => setLinksExpanded(!linksExpanded)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/10 hover:border-white/20 text-gray-300 hover:text-white font-bold text-[10px] tracking-wider uppercase bg-[#131219] hover:bg-[#1c1a27] transition-all duration-300 shadow-md"
          >
            <span>{linksExpanded ? "Collapse All" : "Expand All"}</span>
            {linksExpanded ? <ChevronUp size={12} className="stroke-[3]" /> : <ChevronDown size={12} className="stroke-[3]" />}
          </button>
        </div>
      </div>

      {/* SEO Description Paragraphs */}
      <div className="max-w-7xl mx-auto border-b border-white/5 pb-8 mb-8">
        <div className="space-y-6 transition-all duration-500 ease-in-out">
          {(textExpanded ? seoTexts : seoTexts.slice(0, 1)).map((text, idx) => (
            <div key={idx} className="space-y-2 animate-fade-in">
              <h4 className="text-white/80 font-bold text-sm tracking-wide">{text.title}</h4>
              <p className="text-gray-500 leading-relaxed text-xs">
                {text.content}
              </p>
            </div>
          ))}
        </div>

        {/* Expand / Collapse Button for Texts */}
        <div className="mt-6 flex justify-center">
          <button 
            onClick={() => setTextExpanded(!textExpanded)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/10 hover:border-white/20 text-gray-300 hover:text-white font-bold text-[10px] tracking-wider uppercase bg-[#131219] hover:bg-[#1c1a27] transition-all duration-300 shadow-md"
          >
            <span>{textExpanded ? "Collapse All" : "Expand All"}</span>
            {textExpanded ? <ChevronUp size={12} className="stroke-[3]" /> : <ChevronDown size={12} className="stroke-[3]" />}
          </button>
        </div>
      </div>

      {/* Corporate Brand Footer Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
        
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-6">
          <div className="flex items-center space-x-3">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-600 to-cyan-400 p-[1.5px] shadow-[0_0_18px_rgba(0,128,255,0.4)]">
              <div className="w-full h-full bg-[#080711] rounded-xl flex items-center justify-center">
                <Play className="h-4 w-4 text-cyan-400 fill-cyan-400 translate-x-[0.5px]" />
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-white text-xl font-black tracking-wider uppercase font-outfit">
                DC
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 text-xl font-black tracking-wider uppercase font-outfit">
                PLAYAR
              </span>
            </div>
          </div>

          <p className="text-gray-500 text-xs leading-normal max-w-md">
            DCPLAYAR is your one-stop destination for all your entertainment such as latest movies, most popular web shows, Live TV channels, newly released songs etc.
          </p>

          <div className="space-y-3">
            <span className="text-white/80 font-bold text-xs uppercase tracking-wider block">Follow us for update</span>
            <div className="flex space-x-3">
              <a href="#" onClick={(e) => e.preventDefault()} className="p-2 bg-white/5 hover:bg-white/10 hover:text-white rounded-full transition-colors border border-white/5">
                <Facebook size={16} />
              </a>
              <a href="#" onClick={(e) => e.preventDefault()} className="p-2 bg-white/5 hover:bg-white/10 hover:text-white rounded-full transition-colors border border-white/5">
                <Twitter size={16} />
              </a>
              <a href="#" onClick={(e) => e.preventDefault()} className="p-2 bg-white/5 hover:bg-white/10 hover:text-white rounded-full transition-colors border border-white/5">
                <Youtube size={16} />
              </a>
              <a href="#" onClick={(e) => e.preventDefault()} className="p-2 bg-white/5 hover:bg-white/10 hover:text-white rounded-full transition-colors border border-white/5">
                <Linkedin size={16} />
              </a>
              <a href="#" onClick={(e) => e.preventDefault()} className="p-2 bg-white/5 hover:bg-white/10 hover:text-white rounded-full transition-colors border border-white/5">
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Directory Links Columns */}
        <div className="md:col-span-4 grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide">Company</h4>
            <ul className="space-y-2.5 text-gray-500 text-xs">
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Video Player</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm tracking-wide">Legal</h4>
            <ul className="space-y-2.5 text-gray-500 text-xs">
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Download Apps</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Privacy Notice</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Conditions of Use</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Content Complaints</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()} className="hover:text-white transition-colors">Compliance Report</a></li>
            </ul>
          </div>
        </div>

        {/* Mobile Download Card Column */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white font-bold text-sm tracking-wide">Install our Mobile App for Best Experience</h4>
          
          <div className="bg-white/5 border border-white/5 p-4 rounded-2xl flex items-center space-x-3.5">
            {/* Mock QR Code */}
            <div className="w-16 h-16 bg-white rounded-xl p-1 flex items-center justify-center shrink-0 shadow-lg">
              <QrCode size={56} className="text-black" />
            </div>
            
            <div className="space-y-1">
              <p className="text-[10px] text-gray-500 leading-normal">
                Open camera or any QR scanner app on your mobile. Scan this QR code and you'll prompt a download link.
              </p>
            </div>
          </div>

          <div className="flex flex-col space-y-2 pt-1.5">
            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">App Available on</span>
            <div className="flex items-center space-x-2.5">
              {/* Google Play Store Badge */}
              <a 
                href="#" 
                onClick={(e) => e.preventDefault()} 
                className="inline-block transition-transform hover:scale-105 shrink-0"
                aria-label="Get it on Google Play"
              >
                <svg className="w-[110px] h-[34px]" viewBox="0 0 135 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="135" height="40" rx="6" fill="black" stroke="#2A2A2A" strokeWidth="1.5"/>
                  <g transform="translate(12, 10) scale(0.8)">
                    <path d="M1.5 0.5C1.1 0.9 0.9 1.5 0.9 2.3V22.7C0.9 23.5 1.1 24.1 1.5 24.5L1.6 24.6L12.0 14.2V13.8L1.6 3.4L1.5 0.5Z" fill="url(#googlePlayBlue)"/>
                    <path d="M15.4 17.6L12.0 14.2V13.8L15.4 10.4L15.5 10.5L19.6 12.8C20.8 13.5 20.8 14.5 19.6 15.2L15.5 17.5L15.4 17.6Z" fill="url(#googlePlayYellow)"/>
                    <path d="M15.5 17.5L12.0 14.0L1.6 24.4C2.0 24.8 2.7 24.9 3.5 24.4L15.5 17.5Z" fill="url(#googlePlayRed)"/>
                    <path d="M15.5 10.5L3.5 3.6C2.7 3.1 2.0 3.2 1.6 3.6L12.0 14.0L15.5 10.5Z" fill="url(#googlePlayGreen)"/>
                  </g>
                  <text x="36" y="15" fill="white" fontFamily="'Inter', system-ui, sans-serif" fontSize="6" fontWeight="700" letterSpacing="0.8">GET IT ON</text>
                  <text x="36" y="27" fill="white" fontFamily="'Inter', system-ui, sans-serif" fontSize="11.5" fontWeight="800" letterSpacing="0.3">Google Play</text>
                  <defs>
                    <linearGradient id="googlePlayBlue" x1="12.0" y1="2.3" x2="-2.0" y2="16.3" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#00A0FF"/>
                      <stop offset="1" stopColor="#00EAFF"/>
                    </linearGradient>
                    <linearGradient id="googlePlayYellow" x1="20.7" y1="14.0" x2="5.7" y2="14.0" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#FFE000"/>
                      <stop offset="1" stopColor="#FFBD00"/>
                    </linearGradient>
                    <linearGradient id="googlePlayRed" x1="15.5" y1="17.5" x2="3.5" y2="29.5" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#FF3A44"/>
                      <stop offset="1" stopColor="#C21A20"/>
                    </linearGradient>
                    <linearGradient id="googlePlayGreen" x1="3.5" y1="-1.5" x2="15.5" y2="10.5" gradientUnits="userSpaceOnUse">
                      <stop offset="0" stopColor="#00E756"/>
                      <stop offset="1" stopColor="#00832F"/>
                    </linearGradient>
                  </defs>
                </svg>
              </a>
              
              {/* Apple App Store Badge */}
              <a 
                href="#" 
                onClick={(e) => e.preventDefault()} 
                className="inline-block transition-transform hover:scale-105 shrink-0"
                aria-label="Download on the App Store"
              >
                <svg className="w-[110px] h-[34px]" viewBox="0 0 135 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="135" height="40" rx="6" fill="black" stroke="#2A2A2A" strokeWidth="1.5"/>
                  <g fill="white" transform="translate(13, 9) scale(0.95)">
                    <path d="M15.22 8.79c.81-1 1.35-2.38 1.2-3.77-1.18.05-2.6.79-3.45 1.79-.73.84-1.37 2.25-1.2 3.61 1.31.1 2.64-.63 3.45-1.63z" />
                    <path d="M15.48 11.23c-1.92 0-3.55 1.18-4.49 1.18-.95 0-2.32-1.01-3.92-1.01-2.1 0-4.03 1.2-5.09 3.05-2.13 3.7-0.54 9.17 1.52 12.16 1.01 1.46 2.19 3.08 3.77 3.02 1.52-.06 2.1-.98 3.94-.98 1.83 0 2.37.98 3.96.95 1.62-.03 2.66-1.46 3.65-2.9 1.14-1.67 1.61-3.29 1.64-3.38-.03-.01-3.15-1.21-3.18-4.79-.03-3 2.45-4.44 2.56-4.51-1.41-2.07-3.58-2.3-4.36-2.3z" />
                  </g>
                  <text x="36" y="14" fill="white" fontFamily="'Inter', system-ui, sans-serif" fontSize="5" fontWeight="700" letterSpacing="0.5">Download on the</text>
                  <text x="36" y="27" fill="white" fontFamily="'Inter', system-ui, sans-serif" fontSize="12" fontWeight="800" letterSpacing="0.2">App Store</text>
                </svg>
              </a>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-[11px] text-gray-600">
        <div>© 2026 DCPLAYAR. All rights reserved.</div>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gray-400">Privacy Policy</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gray-400">Terms of Use</a>
        </div>
      </div>

    </footer>
  );
}