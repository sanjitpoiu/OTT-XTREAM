import React, { useState } from "react";
import { X, Sparkles, Crown, Zap, Check } from "lucide-react";
import toast from "react-hot-toast";

export default function UpgradePlanModal({ open, onClose, currentUser, setCurrentUser, setSubscription, onContinueWithAds }) {
  const [upgrading, setUpgrading] = useState(false);

  if (!open) return null;

  const handleUpgrade = async (plan) => {
    setUpgrading(true);
    try {
      const res = await fetch("http://localhost:5000/api/user/subscription", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-username": currentUser.username,
        },
        body: JSON.stringify({ subscription: plan }),
      });
      if (res.ok) {
        const updatedUser = await res.json();
        setCurrentUser(updatedUser);
        setSubscription(plan);
        localStorage.setItem("currentUser", JSON.stringify(updatedUser));
        toast.success(`Upgraded to ${plan}! Enjoy ad-free streaming.`);
        onClose(true);
      } else {
        toast.error("Upgrade failed. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setUpgrading(false);
    }
  };

  const plans = [
    {
      id: "Studio Unlimited",
      name: "Studio Unlimited",
      price: "₹149",
      period: "/mo",
      icon: Crown,
      color: "from-yellow-500 to-amber-600",
      features: ["Ad-free streaming", "4K Ultra HD", "Download offline", "Watch on 4 devices"],
      recommended: true,
    },
    {
      id: "Creator Pro",
      name: "Creator Pro",
      price: "₹299",
      period: "/mo",
      icon: Zap,
      color: "from-violet-500 to-purple-600",
      features: ["Everything in Studio", "Upload 15 videos", "Creator analytics", "Priority support"],
      recommended: false,
    },
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md px-3">
      <div className="bg-[#0b0a10] border border-white/10 rounded-2xl shadow-2xl p-5 w-full max-w-[420px] relative text-white max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => onClose(false)}
          className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        <div className="text-center mb-5">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-600/20 border border-yellow-500/30 flex items-center justify-center mx-auto mb-3">
            <Sparkles size={22} className="text-yellow-500" />
          </div>
          <h2 className="text-lg font-black font-outfit mb-1">Upgrade Your Plan</h2>
          <p className="text-[11px] text-gray-400 leading-relaxed px-2">
            Your 10 coins are used up. Upgrade for unlimited ad-free streaming, or continue watching movies & web series with ads.
          </p>
        </div>

        <div className="space-y-3 mb-4">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.id}
                className={`relative border rounded-xl p-3.5 ${
                  plan.recommended ? "border-yellow-500/40 bg-yellow-500/5" : "border-white/10 bg-white/5"
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-2 left-3 bg-yellow-500 text-black text-[8px] font-black uppercase px-2 py-0.5 rounded-full">
                    Best Value
                  </span>
                )}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${plan.color} flex items-center justify-center`}>
                      <Icon size={14} className="text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{plan.name}</div>
                      <div className="text-[10px] text-gray-400">
                        <span className="text-white font-black">{plan.price}</span>{plan.period}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleUpgrade(plan.id)}
                    disabled={upgrading}
                    className={`px-3 py-1.5 bg-gradient-to-r ${plan.color} text-white font-black text-[10px] uppercase rounded-lg transition-all hover:scale-105 disabled:opacity-50`}
                  >
                    {upgrading ? "..." : "Upgrade"}
                  </button>
                </div>
                <ul className="space-y-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center space-x-1.5 text-[10px] text-gray-400">
                      <Check size={10} className="text-green-500 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => {
            onClose(false);
            if (onContinueWithAds) onContinueWithAds();
          }}
          className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-bold rounded-xl text-xs transition-all"
        >
          Continue with Ads (Free)
        </button>
      </div>
    </div>
  );
}
