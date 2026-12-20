import React, { useState, useEffect, useRef } from "react";

const FALLBACK_ADS = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
];

export default function AdPlayer({ onComplete, onUpgrade, skippableAfter = 5, label = "Advertisement", adType = "preroll" }) {
  const videoRef = useRef(null);
  const [adUrl, setAdUrl] = useState(null);
  const [adTitle, setAdTitle] = useState("DC PLAY Premium");
  const [loading, setLoading] = useState(true);
  const [skipIn, setSkipIn] = useState(skippableAfter);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    const loadAd = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/ads?type=${adType}`);
        if (res.ok) {
          const data = await res.json();
          const pool = data.ads?.length
            ? data.ads.map((a) => ({ url: a.videoUrl, title: a.title || a.brand }))
            : (data.fallbackUrls || FALLBACK_ADS).map((url) => ({ url, title: "Sponsored" }));
          const pick = pool[Math.floor(Math.random() * pool.length)];
          setAdUrl(pick.url);
          setAdTitle(pick.title);
        } else {
          const url = FALLBACK_ADS[Math.floor(Math.random() * FALLBACK_ADS.length)];
          setAdUrl(url);
        }
      } catch {
        setAdUrl(FALLBACK_ADS[Math.floor(Math.random() * FALLBACK_ADS.length)]);
      } finally {
        setLoading(false);
      }
    };
    loadAd();
  }, [adType]);

  useEffect(() => {
    if (skipIn <= 0) {
      setCanSkip(true);
      return;
    }
    const t = setTimeout(() => setSkipIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [skipIn]);

  const finish = () => {
    if (onComplete) onComplete();
  };

  if (loading || !adUrl) {
    return (
      <div className="absolute inset-0 bg-black z-30 flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-2 border-[#FFF515] border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-xs text-gray-400">Loading advertisement...</p>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-black z-30 flex flex-col">
      <div className="absolute top-4 left-4 z-40 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] text-black text-[10px] font-black uppercase px-2.5 py-1 rounded tracking-widest shadow-md">
        {label}
      </div>

      <div className="absolute top-4 right-4 z-40 flex items-center space-x-2">
        {canSkip ? (
          <button
            onClick={finish}
            className="bg-white/20 hover:bg-[#FFF515] hover:text-black backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/20 transition-all"
          >
            Skip Ad →
          </button>
        ) : (
          <span className="text-xs font-semibold text-gray-400 bg-black/50 px-3 py-1.5 rounded-lg">
            Skip in <span className="text-[#FFF515] font-bold">{skipIn}s</span>
          </span>
        )}
      </div>

      <video
        ref={videoRef}
        src={adUrl}
        autoPlay
        playsInline
        className="w-full h-full object-contain"
        onEnded={finish}
        onError={finish}
      />

      <div className="absolute bottom-0 left-0 right-0 z-40 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 flex items-end justify-between">
        <div>
          <p className="text-white font-bold text-sm">{adTitle}</p>
          <p className="text-gray-400 text-[11px]">Upgrade for ad-free movies & web series</p>
        </div>
        <button
          onClick={onUpgrade}
          className="px-4 py-2 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black text-[10px] uppercase rounded-full shadow-lg transition-all shrink-0"
        >
          Go Ad-Free · ₹149/mo
        </button>
      </div>
    </div>
  );
}
