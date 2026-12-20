import React, { useState } from "react";
import { Github, Linkedin, LogOut, ShieldAlert, Sparkles, Coins, Home, Upload, Shield, Pencil } from "lucide-react";
import { useUser } from "../../contexts";
import toast from "react-hot-toast";

export default function ProfileModal({ open, onClose, setCurrentSection }) {
  const { currentUser, setCurrentUser, subscription, setSubscription, userRole, setUserRole, logout, selectedProfile, setSelectedProfile } = useUser();
  const [upgrading, setUpgrading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(currentUser?.name || "");
  const [editPhotoUrl, setEditPhotoUrl] = useState(currentUser?.photoUrl || "");
  const [editAge, setEditAge] = useState(currentUser?.age || 18);
  const [editBio, setEditBio] = useState(currentUser?.bio || "");
  const [savingProfile, setSavingProfile] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleStartEdit = () => {
    setEditName(currentUser?.name || "");
    setEditPhotoUrl(currentUser?.photoUrl || "");
    setEditAge(currentUser?.age || 18);
    setEditBio(currentUser?.bio || "");
    setFileName("");
    setIsEditing(true);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => setEditPhotoUrl(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch("http://localhost:5000/api/user/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-username": currentUser.username,
        },
        body: JSON.stringify({
          name: editName,
          age: Number(editAge),
          photoUrl: editPhotoUrl,
          bio: editBio,
        }),
      });

      if (res.ok) {
        const updatedUser = await res.json();
        setCurrentUser(updatedUser);
        localStorage.setItem("currentUser", JSON.stringify(updatedUser));

        if (selectedProfile && setSelectedProfile) {
          const updatedProfile = {
            ...selectedProfile,
            name: editName || selectedProfile.name,
            img: editPhotoUrl || selectedProfile.img,
          };
          localStorage.setItem("selectedProfile", JSON.stringify(updatedProfile));
          setSelectedProfile(updatedProfile);
        }

        toast.success("Profile updated successfully!");
        setIsEditing(false);
      } else {
        toast.error("Failed to update profile details");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Network issue. Please try again.");
    } finally {
      setSavingProfile(false);
    }
  };

  if (!open) return null;

  const isGuest = currentUser?.isGuest;
  const canEdit = !isGuest && currentUser?.username;

  const handleUpgrade = async () => {
    setUpgrading(true);
    try {
      const res = await fetch("http://localhost:5000/api/user/subscription", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-username": currentUser.username,
        },
        body: JSON.stringify({ subscription: "Studio Unlimited" }),
      });

      if (res.ok) {
        const updatedUser = await res.json();
        setCurrentUser(updatedUser);
        setSubscription("Studio Unlimited");
        localStorage.setItem("currentUser", JSON.stringify(updatedUser));
        toast.success("Successfully upgraded to Studio Unlimited! Ad-Free enabled.");
      } else {
        toast.error("Failed to upgrade subscription");
      }
    } catch (error) {
      console.error("Error upgrading:", error);
      toast.error("Network issue. Please try again.");
    } finally {
      setUpgrading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-4">
      <div className="bg-white dark:bg-gradient-to-br dark:from-[#221f07] dark:via-[#121105] dark:to-[#090803] border border-[#FFF515]/30 dark:border-[#FFF515]/25 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] p-7 w-full max-w-[380px] relative overflow-hidden text-gray-900 dark:text-white">

        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-[#FFF515]/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#B2AB0F]/15 rounded-full blur-2xl pointer-events-none" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-[#FFF515] transition-colors text-xl font-semibold leading-none focus:outline-none cursor-pointer"
        >
          ×
        </button>

        <div className="flex flex-col items-center">
          <div className="relative group mb-4">
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFF515] to-[#B2AB0F] rounded-2xl blur-md opacity-40 group-hover:opacity-75 transition-opacity duration-300" />
            {isEditing && editPhotoUrl ? (
              <img
                src={editPhotoUrl}
                alt="Profile Preview"
                className="w-20 h-20 rounded-2xl object-cover shadow-lg relative z-10 border border-white/10"
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150"; }}
              />
            ) : currentUser?.photoUrl ? (
              <img src={currentUser.photoUrl} alt={currentUser.name || "Profile"} className="w-20 h-20 rounded-2xl object-cover shadow-lg relative z-10 border border-white/10" />
            ) : selectedProfile?.img ? (
              <img src={selectedProfile.img} alt={selectedProfile?.name || "Profile"} className="w-20 h-20 rounded-2xl object-cover shadow-lg relative z-10 border border-white/10" />
            ) : (
              <div className="w-20 h-20 rounded-2xl bg-[#FFF515] flex items-center justify-center text-black font-black text-4xl shadow-lg relative z-10 border border-black/10">
                {currentUser?.username ? currentUser.username[0].toUpperCase() : "G"}
              </div>
            )}
          </div>

          <h2 className="text-lg font-extrabold font-outfit text-gray-900 dark:text-white mb-1 break-all text-center px-2 w-full leading-tight">
            {currentUser?.name || currentUser?.username || "Guest User"}
          </h2>
          {currentUser?.username && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 break-all text-center px-2 max-w-full">{currentUser.username}</p>
          )}

          <p className="text-xs font-bold uppercase tracking-wider mb-5 bg-[#FFF515]/15 text-[#FFF515] px-4 py-1.5 rounded-full border border-[#FFF515]/30">
            {currentUser?.role || "Viewer"} Mode
          </p>

          {!isEditing && (
            <div className="w-full bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 p-5 rounded-2xl space-y-3.5 mb-5">
              {isGuest ? (
                <div className="space-y-2 text-center">
                  <div className="flex items-center justify-center space-x-1.5 text-[#FFF515] text-sm font-bold">
                    <ShieldAlert size={16} />
                    <span>Guest Mode</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    Sign in to get 10 coins = 1 ad-free view. After that, upgrade for ad-free or watch with ads.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-gray-500 dark:text-gray-400">Plan:</span>
                    <span className={`px-3 py-1 rounded-lg text-xs font-black ${
                      subscription === "Free Plan"
                        ? "bg-gray-200 dark:bg-white/10 text-gray-600 dark:text-gray-300"
                        : "bg-yellow-500/20 text-yellow-500 border border-yellow-500/20"
                    }`}>
                      {subscription}
                    </span>
                  </div>

                  {currentUser?.role === "viewer" && (
                    <>
                      <div className="flex justify-between items-center text-sm font-semibold border-t border-gray-100 dark:border-white/5 pt-3">
                        <span className="text-gray-500 dark:text-gray-400 flex items-center">
                          <Coins size={16} className="mr-1.5 text-yellow-500" />
                          Coins:
                        </span>
                        <span className="font-extrabold text-yellow-500 text-base">{currentUser?.tokens ?? 0}</span>
                      </div>
                      <div className="flex justify-between items-center text-sm font-semibold">
                        <span className="text-gray-500 dark:text-gray-400">Ad-free views used:</span>
                        <span className="font-bold text-gray-700 dark:text-gray-300">{currentUser?.freeViewsUsed ?? 0}</span>
                      </div>
                    </>
                  )}

                  {subscription === "Free Plan" && currentUser?.role === "viewer" && (
                    <button
                      onClick={handleUpgrade}
                      disabled={upgrading}
                      className="w-full py-2.5 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black rounded-xl text-xs uppercase transition-all shadow-md flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <Sparkles size={14} className="fill-black" />
                      <span>{upgrading ? "Upgrading..." : "Upgrade (₹149/mo)"}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {canEdit && (
            <div className="w-full mb-4">
              {isEditing ? (
                <form onSubmit={handleSaveProfile} className="space-y-3 text-left bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 p-4 rounded-2xl">
                  <div className="text-xs uppercase font-bold text-gray-400 tracking-wider mb-1">Edit Profile</div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Display Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full h-10 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#FFF515]"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Profile Photo</label>
                    <label className="flex items-center w-full h-10 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-3 text-sm cursor-pointer truncate">
                      <Upload size={14} className="mr-2 shrink-0" />
                      <span className="truncate">{fileName || "Choose image..."}</span>
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                    </label>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Age</label>
                    <input
                      type="number"
                      value={editAge}
                      onChange={(e) => setEditAge(e.target.value)}
                      className="w-full h-10 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-3 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#FFF515]"
                      placeholder="18"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Bio</label>
                    <textarea
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      rows={3}
                      className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-[#FFF515] resize-none"
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                  <div className="flex space-x-2 pt-1">
                    <button
                      type="submit"
                      disabled={savingProfile}
                      className="flex-1 py-2.5 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black rounded-xl text-xs uppercase cursor-pointer disabled:opacity-50"
                    >
                      {savingProfile ? "Saving..." : "Save"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="flex-1 py-2.5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 font-extrabold rounded-xl text-xs uppercase cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-3">
                  {(currentUser.name || currentUser.age || currentUser.bio) && (
                    <div className="bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 p-4 rounded-2xl space-y-2 text-sm font-semibold">
                      {currentUser.name && (
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500">Name:</span>
                          <span className="font-bold truncate ml-2">{currentUser.name}</span>
                        </div>
                      )}
                      {currentUser.age !== undefined && (
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500">Age:</span>
                          <span className="font-bold">{currentUser.age}</span>
                        </div>
                      )}
                      {currentUser.bio && (
                        <div>
                          <span className="text-gray-500 block mb-0.5">Bio:</span>
                          <span className="text-gray-700 dark:text-gray-300 text-xs leading-relaxed">{currentUser.bio}</span>
                        </div>
                      )}
                    </div>
                  )}
                  <button
                    onClick={handleStartEdit}
                    className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-gray-200 dark:border-white/10 font-bold rounded-xl text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Pencil size={14} />
                    <span>Edit Profile Details</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {!isEditing && (
            <>
              {currentUser && (currentUser.role === "admin" || currentUser.role === "creator" || currentUser.role === "superadmin") && (
                <div className="w-full pt-2 pb-3 mb-3 border-t border-gray-100 dark:border-white/5">
                  <div className="text-xs uppercase font-bold text-gray-400 mb-2.5 pt-3 tracking-wider text-left">Workspaces & Gateways</div>
                  <div className="space-y-2">
                    <button
                      onClick={() => { setUserRole("viewer"); if (setCurrentSection) setCurrentSection("home"); onClose(); }}
                      className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl transition-all text-sm font-semibold cursor-pointer ${
                        userRole === "viewer" ? "bg-[#FFF515]/15 text-[#FFF515] border border-[#FFF515]/25" : "text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5"
                      }`}
                    >
                      <Home size={16} /><span>Viewer Stream Mode</span>
                    </button>
                    {(currentUser.role === "creator" || currentUser.role === "admin" || currentUser.role === "superadmin") && (
                      <button
                        onClick={() => { setUserRole("admin"); if (setCurrentSection) setCurrentSection("creator-dashboard"); onClose(); }}
                        className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl transition-all text-sm font-semibold cursor-pointer ${
                          userRole === "creator" || userRole === "admin" ? "bg-[#FFF515]/15 text-[#FFF515] border border-[#FFF515]/25" : "text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5"
                        }`}
                      >
                        <Upload size={16} /><span>Video Upload Studio</span>
                      </button>
                    )}
                    {currentUser.role === "superadmin" && (
                      <button
                        onClick={() => { setUserRole("superadmin"); if (setCurrentSection) setCurrentSection("admin-dashboard"); onClose(); }}
                        className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl transition-all text-sm font-semibold cursor-pointer ${
                          userRole === "superadmin" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "text-gray-500 hover:bg-gray-100 dark:hover:bg-white/5"
                        }`}
                      >
                        <Shield size={16} /><span>Super Admin Master Panel</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              <button
                onClick={() => { onClose(); logout(); }}
                className="w-full py-3 bg-gradient-to-r from-[#FFF85A] via-[#FFF515] to-[#C7B900] hover:from-[#FFF515] hover:via-[#EDE200] hover:to-[#B2AB0F] text-black font-black rounded-xl text-base transition-all flex items-center justify-center space-x-2 mb-5 cursor-pointer"
              >
                <LogOut size={18} />
                <span>{isGuest ? "Sign In / Register" : "Sign Out"}</span>
              </button>

              <div className="flex space-x-4">
                <a href="https://github.com/sanjitpoiu" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-200 rounded-full border border-transparent dark:border-white/5">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/sanjit-kumar-sharma-186a76203/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 bg-gray-100 dark:bg-white/5 text-blue-700 dark:text-blue-400 rounded-full border border-transparent dark:border-white/5">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
