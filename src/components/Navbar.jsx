import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { PlayerContext } from "../context/PlayerContext";

const Navbar = () => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const {
    setSearchTerm,
    searchTerm = "",
    isLoggedIn,
    setIsLoggedIn,
    userData,
  } = useContext(PlayerContext);

  // લોગઆઉટ ફંક્શન
  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowDropdown(false);
    navigate("/");
  };

  // પ્રોફાઇલ પેજ પર જવા માટે
  const goToProfile = () => {
    navigate("/profile");
    setShowDropdown(false);
  };

  return (
    <div className="w-full flex items-center justify-between p-4 bg-black sticky top-0 z-50 gap-4">
      {/* 🟢 LEFT SECTION */}
      <div className="flex items-center gap-3 flex-1">
        <img
          onClick={() => navigate("/")}
          className="w-8 cursor-pointer invert mr-1"
          src={assets.spotify_logo || assets.logo}
          alt="Spotify"
        />
        <div
          onClick={() => navigate("/")}
          className="bg-[#1f1f1f] p-3 rounded-full cursor-pointer hover:scale-105 transition shrink-0"
        >
          <img className="w-6 invert" src={assets.home_icon} alt="home" />
        </div>
        <div className="flex items-center bg-[#1f1f1f] rounded-full px-4 h-12 w-full max-w-[400px] border border-transparent focus-within:border-zinc-500 focus-within:bg-[#2a2a2a] transition-all group">
          <img
            className="w-5 opacity-70 group-focus-within:opacity-100 invert"
            src={assets.search_icon}
            alt="search"
          />
          <input
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent border-none outline-none ml-3 text-white w-full placeholder-zinc-400 font-normal"
            type="text"
            placeholder="What do you want to play?"
            value={searchTerm}
          />
        </div>
      </div>

      {/* 🟢 RIGHT SECTION */}
      <div className="flex items-center gap-6">
        <button className="bg-white text-black text-[14px] font-bold px-4 py-1.5 rounded-full hidden lg:block hover:scale-105 transition">
          Explore Premium
        </button>

        <div className="flex items-center gap-2 bg-black py-1 px-3 rounded-full text-[14px] font-bold cursor-pointer hover:scale-105 transition text-neutral-300 hover:text-white">
          <img
            className="w-4 invert"
            src={assets.download_icon || assets.arrow_icon}
            alt=""
          />
          <span className="hidden md:block">Install App</span>
        </div>

        {/* 🔥 AUTH LOGIC 🔥 */}
        {!isLoggedIn ? (
          <>
            <p
              onClick={() => navigate("/signup")}
              className="text-neutral-400 font-bold text-[16px] cursor-pointer hover:text-white hover:scale-105 transition tracking-wide"
            >
              Sign up
            </p>
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-black font-bold text-[16px] px-8 py-3 rounded-full cursor-pointer hover:scale-105 transition"
            >
              Log in
            </button>
          </>
        ) : (
          <div className="flex items-center gap-4 relative">
            {/* Notification Bell */}
            <div className="bg-black p-2 rounded-full cursor-pointer hover:bg-[#2a2a2a] transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="white"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
                />
              </svg>
            </div>

            {/* ✅ PROFILE CIRCLE - SHOWS PHOTO OR LETTER */}
            <div
              onClick={() => setShowDropdown(!showDropdown)}
              className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition border-[2px] border-black shadow-lg overflow-hidden bg-[#509bf5]"
            >
              {userData?.profileImage ? (
                // 📸 જો ફોટો હોય તો તે બતાવો
                <img
                  src={userData.profileImage}
                  className="w-full h-full object-cover"
                  alt="profile"
                />
              ) : (
                // 🔠 નહીંતર નામનો પહેલો અક્ષર
                <span className="text-black font-bold text-sm uppercase">
                  {userData?.name ? userData.name.charAt(0) : "U"}
                </span>
              )}
            </div>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div className="absolute top-12 right-0 w-48 bg-[#282828] rounded shadow-2xl z-50 py-1 border border-white/10 overflow-hidden animate-in fade-in zoom-in duration-150">
                <div className="px-4 py-2 hover:bg-white/10 cursor-pointer text-sm font-medium flex justify-between items-center transition">
                  Account <span className="text-[10px] opacity-70">↗</span>
                </div>

                <div
                  onClick={goToProfile}
                  className="px-4 py-2 hover:bg-white/10 cursor-pointer text-sm font-medium transition"
                >
                  Profile
                </div>

                <div className="px-4 py-2 hover:bg-white/10 cursor-pointer text-sm font-medium flex justify-between items-center transition border-b border-white/5">
                  Settings <span className="text-[10px] opacity-70">↗</span>
                </div>

                <div
                  onClick={handleLogout}
                  className="px-4 py-3 hover:bg-white/10 cursor-pointer text-sm font-medium text-red-400 transition"
                >
                  Log out
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
