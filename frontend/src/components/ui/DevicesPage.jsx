import React from 'react';
import { ChevronLeft, Play, Tv, Smartphone, Monitor, Cpu, HeartHandshake } from 'lucide-react';
import { motion } from 'framer-motion';

// SVG Brand Logos matching the real device systems
const AndroidTVLogo = () => (
  <svg className="w-8 h-8 text-[#3ddc84] fill-current" viewBox="0 0 100 100">
    <path d="M50 25 C31 25 24 39 24 50 L76 50 C76 39 69 25 50 25 Z" />
    <circle cx="38" cy="38" r="3.5" fill="black" />
    <circle cx="62" cy="38" r="3.5" fill="black" />
    <line x1="34" y1="27" x2="26" y2="15" stroke="#3ddc84" strokeWidth="4" strokeLinecap="round" />
    <line x1="66" y1="27" x2="74" y2="15" stroke="#3ddc84" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const FireTVLogo = () => (
  <svg className="w-14 h-8 text-[#ff9900]" viewBox="0 0 100 50" fill="currentColor">
    <path d="M22 35 C17 35 13 31 15 25 C17 18 24 9 28 4 C28 4 26 13 28 17 C30 21 35 24 33 29 C31 34 27 35 22 35 Z" fill="#ff4500" />
    <path d="M22 35 C19 35 17 32 18 28 C19 23 24 17 26 12 C26 12 24 18 25 21 C26 24 30 26 29 29 C28 32 25 35 22 35 Z" fill="#ffcc00" />
    <text x="36" y="27" fill="white" className="font-bold text-[13px]" style={{ fontFamily: '"Inter", sans-serif' }}>firetv</text>
  </svg>
);

const LGLogo = () => (
  <svg className="w-8 h-8" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#c40045" />
    <path d="M 50 22 A 28 28 0 1 0 78 50 L 50 50 L 50 40 L 68 40" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" />
    <path d="M 42 35 L 42 62 L 54 62" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" />
    <circle cx="34" cy="42" r="4" fill="white" />
  </svg>
);

const SamsungLogo = () => (
  <svg className="w-16 h-8" viewBox="0 0 100 50">
    <ellipse cx="50" cy="25" rx="48" ry="24" fill="#074c93" transform="rotate(-8 50 25)" />
    <text x="50" y="31" textAnchor="middle" fill="white" className="font-black text-[13px] tracking-widest" style={{ fontFamily: '"Inter", sans-serif' }}>SAMSUNG</text>
  </svg>
);

const CloudTVLogo = () => (
  <svg className="w-8 h-8 text-cyan-400 fill-current" viewBox="0 0 100 100">
    <path d="M30 65 A 15 15 0 0 1 30 35 A 20 20 0 0 1 65 30 A 15 15 0 0 1 70 60 A 10 10 0 0 1 70 65 Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="35" y="45" width="30" height="20" rx="3" fill="currentColor" opacity="0.3" />
    <polygon points="46,51 56,55 46,59" fill="currentColor" />
  </svg>
);

const CoolitaLogo = () => (
  <svg className="w-8 h-8 text-purple-400 fill-current" viewBox="0 0 100 100">
    <polygon points="50,15 85,35 85,75 50,95 15,75 15,35" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
    <circle cx="50" cy="55" r="18" fill="currentColor" opacity="0.3" />
    <polygon points="46,47 58,55 46,63" fill="currentColor" />
  </svg>
);

const JioLogo = () => (
  <svg className="w-8 h-8 text-blue-600 fill-current" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#0f3bb2" />
    <text x="50" y="58" textAnchor="middle" fill="white" className="font-black text-[22px] tracking-tight" style={{ fontFamily: 'Impact, sans-serif' }}>Jio</text>
  </svg>
);

const AndroidMobileLogo = () => (
  <svg className="w-8 h-8 text-[#3ddc84] fill-current" viewBox="0 0 100 100">
    <path d="M50 20 C35 20 28 32 28 42 L72 42 C72 32 65 20 50 20 Z" />
    <circle cx="40" cy="31" r="2.5" fill="black" />
    <circle cx="60" cy="31" r="2.5" fill="black" />
    <line x1="36" y1="23" x2="28" y2="12" stroke="#3ddc84" strokeWidth="3" strokeLinecap="round" />
    <line x1="64" y1="23" x2="72" y2="12" stroke="#3ddc84" strokeWidth="3" strokeLinecap="round" />
    <rect x="28" y="46" width="44" height="34" rx="4" />
    <rect x="18" y="48" width="6" height="24" rx="3" />
    <rect x="76" y="48" width="6" height="24" rx="3" />
    <rect x="38" y="82" width="6" height="12" rx="3" />
    <rect x="56" y="82" width="6" height="12" rx="3" />
  </svg>
);

const AppleLogo = () => (
  <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 170 170">
    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.04-1.92-14.12-6.13-3.01-2.62-6.93-7.23-11.75-13.84-10.23-14.5-17.73-31.54-22.5-51.12-2.62-10.74-3.94-20.98-3.94-30.73 0-16.12 3.86-29.23 11.59-39.33 7.73-10.1 17.58-15.28 29.56-15.54 6.13 0 12.35 1.77 18.65 5.3 6.3 3.53 10.61 5.3 12.93 5.3 2.07 0 6.07-1.61 12.01-4.82 5.94-3.21 11.91-4.88 17.91-5.01 16.12-.13 29.23 5.39 39.33 16.56-12.23 7.46-18.23 17.65-18 30.56.25 10.3 3.96 18.96 11.12 25.99 7.17 7.03 15.82 10.98 25.99 11.83-2.61 7.64-5.91 14.93-9.88 21.87zM119.5 32.74c0-8.17 2.92-15.86 8.75-23.08A33.28 33.28 0 0 1 151 0c.26 8.3-2.8 16.12-9.19 23.46-6.39 7.34-14.07 11.13-23.05 11.37-.17-1.12-.26-1.9-.26-2.09z" />
  </svg>
);

const DevicesPage = ({ onClose }) => {
  const tvDevices = [
    {
      id: 'androidtv',
      title: 'androidtv',
      icon: <AndroidTVLogo />,
      desc: 'Android TV is a smart TV operating system based on Android and developed by Google. For example, OnePlus, Sony, TCL.'
    },
    {
      id: 'firetv',
      title: 'firetv',
      icon: <FireTVLogo />,
      desc: 'Fire TV is a line of digital media players and microconsoles that deliver digital audio and video content streamed via the Internet.'
    },
    {
      id: 'lg',
      title: 'LG (webOS)',
      icon: <LGLogo />,
      desc: 'LG webOS is a Linux kernel-based multitasking operating system for smart devices such as smart TVs and smart projectors.'
    },
    {
      id: 'samsung',
      title: 'SAMSUNG (Tizen)',
      icon: <SamsungLogo />,
      desc: 'Tizen OS is a Linux-based operating system developed by Samsung that powers Samsung Smart TVs, offering rich features and app store.'
    },
    {
      id: 'cloudtv',
      title: 'CLOUD TV',
      icon: <CloudTVLogo />,
      desc: 'A certified & official Smart TV OS that gives total control over UI/UX customisation possibilities. It comes with a built-in App Store.'
    },
    {
      id: 'coolita',
      title: 'Coolita',
      icon: <CoolitaLogo />,
      desc: "Coolita OS is Coocaa's first self-developed smart TV OS, delivering a lighter, smoother, and more convenient user experience."
    },
    {
      id: 'jio',
      title: 'Jio Set-Top Box',
      icon: <JioLogo />,
      desc: 'Jio Smart Set Top Box comes with 550+ on-demand live channels, OTT content from 16+ OTT apps, 150+ interactive games & more.'
    }
  ];

  const mobileDevices = [
    {
      id: 'android',
      title: 'android',
      icon: <AndroidMobileLogo />,
      desc: 'DC Player Android App provides online streaming of TV Shows, Movies, Web Series, Music & more in HD Quality.'
    },
    {
      id: 'ios',
      title: 'iOS',
      icon: <AppleLogo />,
      desc: 'DC Player iOS App is an OTT platform that offers online streaming of TV Shows, Movies, Web Series, Music & more in HD Quality.'
    }
  ];

  return (
    <div className="min-h-screen bg-dcplay-canvas text-white font-sans select-none pb-24">
      {/* Top Navigation */}
      <div className="fixed top-0 w-full z-50 bg-gradient-to-r from-[#1b1905]/95 via-[#121106]/95 to-[#1b1905]/95 backdrop-blur-xl border-b border-[#FFF515]/25 px-4 md:px-16 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {/* Brand Logo */}
          <div className="flex items-center space-x-2.5">
            <img
              src="/streamnest-images/DCPlay Logo.png"
              alt="DCPLAY Logo"
              className="w-8 h-8 rounded-lg object-cover border border-[#FFF515]/40 shadow-[0_0_12px_rgba(255,245,21,0.3)]"
            />
            <span className="dcplay-wordmark text-2xl flex items-center space-x-1">
              <span className="text-white">DC</span>
              <span className="dcplay-wordmark-yellow">PLAY</span>
            </span>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="flex items-center space-x-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white font-bold text-sm transition-all border border-white/5"
        >
          <ChevronLeft size={16} />
          <span>Back to Home</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="pt-28 px-6 md:px-24 max-w-7xl mx-auto space-y-16">
        {/* Header Hero Section */}
        <motion.div 
          className="space-y-6 max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Watch DC PLAY on your TV, phone, or computer
          </h1>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed font-medium">
            You can watch DC PLAY on any supported smart TV, phone, tablet, streaming player, that connects to the internet and offers the DC PLAY app, or at <span className="text-[#FFF515] hover:underline cursor-pointer">dcplayar.in</span> using a computer.
          </p>
        </motion.div>

        {/* Section 1: TVs and Set-top boxes */}
        <div className="space-y-8">
          <div className="border-b border-white/5 pb-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#FFF515] flex items-center space-x-3">
              <Tv size={28} />
              <span>TVs and Set-top boxes</span>
            </h2>
            <p className="text-gray-400 text-sm mt-2">Many TVs, streaming devices, and Set-top boxes come with the DC Player app included.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tvDevices.map((device, index) => (
              <motion.div 
                key={device.id}
                className="bg-dcplay-card border border-[#FFF515]/15 rounded-2xl p-6 flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6 hover:border-[#FFF515]/45 hover:shadow-[0_12px_30px_rgba(255,245,21,0.12)] transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <div className="p-3 bg-white/5 rounded-xl">
                  {device.icon}
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="text-xl font-bold tracking-tight text-white uppercase">{device.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{device.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 2: Mobile Phones and Tablets */}
        <div className="space-y-8">
          <div className="border-b border-white/5 pb-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#FFF515] flex items-center space-x-3">
              <Smartphone size={28} />
              <span>Mobile Phones and Tablets</span>
            </h2>
            <p className="text-gray-400 text-sm mt-2">
              You can watch DC PLAY on any supported mobile phone or tablet using the DC PLAY App or the Web browser supported on your Mobile device (Google Chrome, Apple Safari, etc) by visiting <span className="text-[#FFF515] hover:underline cursor-pointer">dcplayar.in</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mobileDevices.map((device, index) => (
              <motion.div 
                key={device.id}
                className="bg-dcplay-card border border-[#FFF515]/15 rounded-2xl p-6 flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6 hover:border-[#FFF515]/45 hover:shadow-[0_12px_30px_rgba(255,245,21,0.12)] transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="p-3 bg-white/5 rounded-xl">
                  {device.icon}
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="text-xl font-bold tracking-tight text-white uppercase">{device.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{device.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 3: Computers */}
        <div className="space-y-6">
          <div className="border-b border-white/5 pb-4">
            <h2 className="text-2xl md:text-3xl font-black text-[#FFF515] flex items-center space-x-3">
              <Monitor size={28} />
              <span>Computers (PC/Laptop)</span>
            </h2>
          </div>

          <motion.div 
            className="bg-dcplay-card border border-[#FFF515]/15 rounded-2xl p-8 space-y-4 hover:border-[#FFF515]/45 transition-all"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              You can watch DC PLAY on Windows, Macbook, or Chromebook computers. To get started, go to <span className="text-[#FFF515] font-bold hover:underline cursor-pointer">dcplayar.in</span> using a supported web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Apple Safari, etc).
            </p>
            <div className="flex items-center space-x-3 text-xs text-gray-500 pt-2 border-t border-white/5">
              <HeartHandshake size={14} className="text-[#FFF515]" />
              <span>Optimized streaming quality dynamically adjusts according to network speed.</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DevicesPage;
