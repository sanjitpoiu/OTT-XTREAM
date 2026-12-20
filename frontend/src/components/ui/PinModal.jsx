import React, { useState } from "react";

export default function PinModal({ open, onClose, onSuccess }) {
  const [pin, setPin] = useState(["", "", "", ""]);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleChange = (idx, value) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newPin = [...pin];
    newPin[idx] = value;
    setPin(newPin);
    setError("");
    // Move to next input if filled
    if (value && idx < 3) {
      document.getElementById(`pin-input-${idx + 1}`).focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin.join("") === "2003") {
      setPin(["", "", "", ""]);
      setError("");
      onSuccess();
    } else {
      setError("Incorrect PIN. Try again.");
      setPin(["", "", "", ""]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-4">
      <div className="bg-white dark:bg-gradient-to-br dark:from-[#221f07] dark:via-[#121105] dark:to-[#090803] border border-[#FFF515]/30 dark:border-[#FFF515]/25 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] p-8 w-full max-w-sm relative overflow-hidden">
        {/* Decorative corner glow */}
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#FFF515]/15 rounded-full blur-2xl pointer-events-none"></div>

        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-[#FFF515] transition-colors text-2xl font-semibold leading-none focus:outline-none"
        >
          ×
        </button>
        <form onSubmit={handleSubmit} className="flex flex-col items-center">
          <h2 className="text-xl font-bold font-outfit text-center text-gray-900 dark:text-white mb-6">
            Profile PIN Protection
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm text-center mb-6">
            Enter your PIN to access this profile.
          </p>
          
          <div className="flex space-x-3 mb-6">
            {pin.map((digit, idx) => (
              <input
                key={idx}
                id={`pin-input-${idx}`}
                type="password"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(idx, e.target.value)}
                className="w-14 h-14 text-2xl text-center border-2 border-gray-200 dark:border-white/15 rounded-2xl focus:outline-none focus:border-[#FFF515] dark:focus:border-[#FFF515] focus:ring-4 focus:ring-[#FFF515]/20 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white transition-all font-semibold"
                autoFocus={idx === 0}
                inputMode="numeric"
              />
            ))}
          </div>

          {error && <div className="text-red-500 dark:text-red-400 mb-6 text-sm font-semibold text-center">{error}</div>}
          
          <div className="flex space-x-3 w-full">
            <button 
              type="submit" 
              className="flex-1 px-5 py-3 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black rounded-xl font-black transition-all shadow-[0_4px_15px_rgba(255,245,21,0.25)] hover:shadow-[0_4px_25px_rgba(255,245,21,0.4)] focus:ring-4 focus:ring-[#FFF515]/25"
            >
              Unlock
            </button>
            <button 
              type="button" 
              onClick={onClose} 
              className="flex-1 px-5 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10 text-gray-700 dark:text-gray-200 border border-transparent dark:border-white/5 rounded-xl font-bold transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}