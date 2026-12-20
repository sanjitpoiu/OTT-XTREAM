import React, { useState } from "react";
import PinModal from "./PinModal";
import { Lock } from "lucide-react";

const profiles = [
  {
    name: "Sanjit",
    img: "/streamnest-images/profile-1.jpg",
    locked: true,
  },
  {
    name: "Home",
    img: "/streamnest-images/home.jpg",
    locked: false,
  },
  {
    name: "Vicky",
    img: "/streamnest-images/vicky.jpg",
    locked: false,
  },
  {
    name: "TV",
    img: "/streamnest-images/tv.jpg",
    locked: false,
  },
  {
    name: "Children",
    img: "/streamnest-images/children.jpg",
    locked: false,
  },
];

export default function ProfileSelection({ onSelect }) {
  const [showPin, setShowPin] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);

  const handleProfileClick = (profile) => {
    if (profile.locked) {
      setSelectedProfile(profile);
      setShowPin(true);
    } else {
      onSelect(profile.name);
    }
  };

  const handlePinSuccess = () => {
    setShowPin(false);
    onSelect(selectedProfile.name);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-dcplay-canvas text-white px-4 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-br from-[#FFF515]/25 via-[#EDE200]/12 to-transparent rounded-full blur-[160px] pointer-events-none z-0"></div>
      
      <div className="flex flex-col items-center text-center mb-12 z-10">
        <img
          src="/streamnest-images/DCPlay Logo.png"
          alt="DCPLAY Logo"
          className="w-16 h-16 rounded-2xl object-cover border border-[#FFF515]/40 shadow-[0_0_24px_rgba(255,245,21,0.3)] mb-5"
        />
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 font-outfit bg-gradient-to-r from-white via-[#FFF85A] to-[#FFF515] bg-clip-text text-transparent">
          Who's watching?
        </h1>
        <p className="text-gray-400 text-sm md:text-base font-medium">
          Choose a profile to start playing.
        </p>
      </div>

      <div className="flex flex-wrap gap-8 md:gap-10 justify-center max-w-4xl mb-12 z-10">
        {profiles.map((profile) => (
          <div key={profile.name} className="flex flex-col items-center group">
            <button
              onClick={() => handleProfileClick(profile)}
              className="relative w-28 h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden border-2 border-transparent group-hover:border-[#FFF515] shadow-2xl bg-zinc-900 transition-all duration-300 ease-out focus:outline-none ring-offset-4 ring-offset-black focus:ring-2 focus:ring-[#FFF515] transform group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(255,245,21,0.35)]"
            >
              <img
                src={profile.img}
                alt={profile.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {profile.locked && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                  <span className="absolute bottom-2 right-2 flex items-center justify-center" style={{ width: 28, height: 28 }}>
                    <span className="w-full h-full rounded-lg border border-[#FFF515] bg-gradient-to-br from-[#FFF85A] via-[#FFF515] to-[#B2AB0F] flex items-center justify-center shadow-lg backdrop-blur-sm">
                      <Lock className="w-3.5 h-3.5 text-black" />
                    </span>
                  </span>
                </div>
              )}
            </button>
            <span className="mt-4 text-base md:text-lg font-semibold text-gray-400 group-hover:text-white transition-colors duration-300 drop-shadow-md">
              {profile.name}
            </span>
          </div>
        ))}
      </div>

      <button className="px-6 py-2 border border-[#FFF515]/30 text-gray-300 rounded-lg hover:border-[#FFF515] hover:text-[#FFF515] transition-all text-sm font-semibold tracking-wide uppercase hover:bg-[#FFF515]/10 z-10">
        Manage Profiles
      </button>

      <PinModal open={showPin} onClose={() => setShowPin(false)} onSuccess={handlePinSuccess} />
    </div>
  );
}