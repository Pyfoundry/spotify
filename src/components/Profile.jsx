import React, { useContext, useState, useRef } from "react";
import { PlayerContext } from "../context/PlayerContext";

const Profile = () => {
  const { userData, setUserData, songsData } = useContext(PlayerContext);
  const fileInputRef = useRef(null);

  // States
  const [showOptions, setShowOptions] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState(userData?.name || "");
  const [newImage, setNewImage] = useState(userData?.profileImage || null);

  // 📸 Photo Handlers
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setUserData({
      ...userData,
      name: newName,
      profileImage: newImage,
    });
    setIsModalOpen(false);
    setShowOptions(false);
  };

  const removePhoto = () => setNewImage(null);

  return (
    <div className="min-h-full bg-gradient-to-b from-[#07231bd9] to-[#121212] p-8 text-white relative font-sans">
      {/* 🟢 PROFILE HEADER SECTION */}
      <div className="flex items-end gap-6 mt-10 mb-8">
        <div
          onClick={() => setIsModalOpen(true)}
          className="w-40 h-40 md:w-52 md:h-52 bg-[#282828] rounded-full flex items-center justify-center shadow-2xl overflow-hidden group relative cursor-pointer"
        >
          {userData?.profileImage ? (
            <img
              src={userData.profileImage}
              className="w-full h-full object-cover"
              alt="profile"
            />
          ) : (
            <div className="text-8xl opacity-20">👤</div>
          )}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
            <p className="text-sm font-bold">Edit photo</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold uppercase tracking-wider">Profile</p>
          <h1
            onClick={() => setIsModalOpen(true)}
            className="text-5xl md:text-8xl font-black tracking-tighter cursor-pointer hover:scale-[1.01] transition"
          >
            {userData?.name || "User"}
          </h1>
          <p className="text-sm mt-2 font-medium">1 Public Playlist</p>
        </div>
      </div>

      {/* 🟢 3-DOTS MENU */}
      <div className="flex items-center gap-6 py-6 relative">
        <div
          onClick={() => setShowOptions(!showOptions)}
          className="text-zinc-400 hover:text-white cursor-pointer p-2 rounded-full hover:bg-white/5 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-8 h-8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
            />
          </svg>
        </div>
        {showOptions && (
          <div className="absolute top-16 left-0 bg-[#282828] w-48 shadow-2xl rounded py-1 z-50 border border-white/5">
            <p
              onClick={() => {
                setIsModalOpen(true);
                setShowOptions(false);
              }}
              className="px-4 py-3 hover:bg-white/10 cursor-pointer text-sm font-medium"
            >
              Edit profile
            </p>
            <p className="px-4 py-3 hover:bg-white/10 cursor-pointer text-sm font-medium">
              Copy link to profile
            </p>
          </div>
        )}
      </div>

      <div className="h-[1px] bg-white/10 w-full mb-12"></div>

      {/* 🟢 TOP ARTISTS SECTION (Image 1 Jevu) */}
      <div className="mb-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold hover:underline cursor-pointer">
            Top artists this month
          </h2>
          <p className="text-zinc-400 text-sm font-bold hover:underline cursor-pointer">
            Show all
          </p>
        </div>
        <p className="text-zinc-400 text-sm mb-6">Only visible to you</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {/* Mapping Dummy Artists for Look */}
          {[
            "Shashwat Sachdev",
            "Adele",
            "Sachet-Parampara",
            "Anuv Jain",
            "Sachin-Jigar",
          ].map((artist, index) => (
            <div
              key={index}
              className="bg-[#181818] p-4 rounded-md hover:bg-[#282828] transition cursor-pointer group"
            >
              <div className="relative mb-4">
                <div className="w-full aspect-square bg-[#333] rounded-full shadow-lg overflow-hidden">
                  <img
                    src={`https://picsum.photos/200?sig=${index}`}
                    alt={artist}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <p className="font-bold truncate">{artist}</p>
              <p className="text-zinc-400 text-sm">Artist</p>
            </div>
          ))}
        </div>
      </div>

      {/* 🟢 TOP TRACKS SECTION (Image 2 Jevu) */}
      <div className="mb-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold hover:underline cursor-pointer">
            Top tracks this month
          </h2>
          <p className="text-zinc-400 text-sm font-bold hover:underline cursor-pointer">
            Show all
          </p>
        </div>
        <p className="text-zinc-400 text-sm mb-6">Only visible to you</p>

        <div className="flex flex-col">
          {songsData?.slice(0, 4).map((item, index) => (
            <div
              key={index}
              className="group flex items-center justify-between p-2 rounded-md hover:bg-white/10 transition cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <p className="text-zinc-400 w-4 text-center">{index + 1}</p>
                <img
                  src={item.image}
                  className="w-10 h-10 rounded shadow-lg"
                  alt=""
                />
                <div>
                  <p className="font-medium group-hover:text-white">
                    {item.name}
                  </p>
                  <p className="text-zinc-400 text-sm">
                    {item.desc?.slice(0, 30)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-10">
                <p className="text-zinc-400 text-sm hidden md:block">
                  Album Name
                </p>
                <p className="text-zinc-400 text-sm mr-4">{item.duration}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🟢 EMPTY STATE (Image 3 Jevu) - ફક્ત જો ડેટા ના હોય તો */}
      {(!songsData || songsData.length === 0) && (
        <div className="py-20 text-center">
          <p className="text-zinc-400 text-sm italic">
            Listen to more songs to see your top tracks here.
          </p>
        </div>
      )}

      {/* 🟢 EDIT MODAL (Unchanged) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-[#282828] w-full max-w-[500px] rounded-xl p-6 relative shadow-2xl animate-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Profile details</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-zinc-400 hover:text-white text-2xl"
              >
                &times;
              </button>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-44 h-44 bg-[#333] rounded-full flex items-center justify-center relative group overflow-hidden cursor-pointer shadow-black/50">
                {newImage ? (
                  <img
                    src={newImage}
                    className="w-full h-full object-cover opacity-80"
                    alt=""
                  />
                ) : (
                  <div className="text-6xl opacity-10">👤</div>
                )}
                <div
                  onClick={() => fileInputRef.current.click()}
                  className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition"
                >
                  <span className="text-2xl">✎</span>
                  <p className="text-xs font-bold">Choose photo</p>
                </div>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                className="hidden"
                accept="image/*"
              />
              <div className="flex-1 w-full">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Add a display name"
                  className="w-full bg-[#3e3e3e] border border-transparent focus:bg-[#454545] outline-none p-3 rounded text-sm text-white"
                />
                <div className="flex justify-end mt-10">
                  <button
                    onClick={handleSave}
                    className="bg-white text-black font-bold py-2.5 px-8 rounded-full hover:scale-105 transition"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
