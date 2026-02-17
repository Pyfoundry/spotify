import React, { useContext, useState } from "react";
import { PlayerContext } from "../context/PlayerContext";
import { assets } from "../assets/assets";

const LikedSongs = () => {
  const { likedSongs, playWithId, toggleLike } = useContext(PlayerContext);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [showViewMenu, setShowViewMenu] = useState(false);
  const [viewType, setViewType] = useState("list");

  return (
    <div
      className="-mx-6 -mt-2 p-8 bg-gradient-to-b from-[#5038a0] to-[#121212] min-h-full text-white select-none pb-24"
      onClick={() => {
        setOpenMenuId(null);
        setShowViewMenu(false);
      }}
    >
      {/* ૧. Header Section */}
      <div className="flex items-end gap-6 mb-6 mt-2">
        <div className="w-52 h-52 bg-gradient-to-br from-[#450af5] to-[#c4efd9] flex items-center justify-center shadow-2xl rounded">
          <img
            src={assets.like_icon}
            className="w-24 invert opacity-50"
            alt=""
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-bold uppercase">Playlist</p>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter">
            Liked Songs
          </h1>
          <div className="flex items-center gap-2 mt-4">
            <img src={assets.spotify_logo} className="w-6" alt="" />
            <p className="font-bold text-sm">
              Priyanshi • {likedSongs.length} songs
            </p>
          </div>
        </div>
      </div>

      {/* ૨. Control Panel */}
      <div className="flex items-center justify-between mb-6 relative">
        <div className="flex items-center gap-6">
          <div
            onClick={() =>
              likedSongs.length > 0 && playWithId(likedSongs[0]._id)
            }
            className="w-14 h-14 bg-[#1db954] rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-lg hover:bg-[#1ed760]"
          >
            <img
              src={assets.play_icon}
              className="w-6 ml-1 invert grayscale brightness-0"
              alt=""
            />
          </div>

          {/* ✅ Shuffle Icon (Updated) */}
          <div className="cursor-pointer opacity-70 hover:opacity-100 transition">
            <img
              src={assets.shuffle_icon}
              className="w-7 invert"
              alt="shuffle"
            />
          </div>

          <div className="cursor-pointer opacity-70 hover:opacity-100 transition">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6 border-2 border-white/50 rounded-full p-1"
            >
              <path d="M12 15L12 3"></path>
              <path d="M7 10L12 15L17 10"></path>
            </svg>
          </div>
        </div>

        {/* View As Menu */}
        <div className="relative">
          <div
            onClick={(e) => {
              e.stopPropagation();
              setShowViewMenu(!showViewMenu);
            }}
            className="flex items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition"
          >
            <span className="text-sm font-semibold">List</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M15 14.5H5V13h10v1.5zm0-5.75H5v-1.5h10v1.5zM15 3H5V1.5h10V3zM3 3H1V1.5h2V3zm0 11.5H1V13h2v1.5zm0-5.75H1v-1.5h2v1.5z" />
            </svg>
          </div>
          {showViewMenu && (
            <div className="absolute right-0 top-8 bg-[#282828] p-1 rounded shadow-2xl z-50 w-40 border border-white/5 animate-in fade-in zoom-in duration-100">
              <p className="text-[11px] font-bold text-zinc-400 p-2">View as</p>
              <div
                onClick={() => setViewType("compact")}
                className={`flex items-center justify-between p-2 rounded cursor-pointer ${viewType === "compact" ? "text-[#1db954]" : "text-zinc-200 hover:bg-[#3e3e3e]"}`}
              >
                <div className="flex items-center gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <path d="M1 3h14v1.5H1V3zm0 5.75h14v1.5H1v-1.5zm0 5.75h14V13H1v1.5z" />
                  </svg>
                  <span className="text-sm">Compact</span>
                </div>
                {viewType === "compact" && (
                  <img src={assets.tick_icon} className="w-3 invert" alt="" />
                )}
              </div>
              <div
                onClick={() => setViewType("list")}
                className={`flex items-center justify-between p-2 rounded cursor-pointer ${viewType === "list" ? "text-[#1db954]" : "text-zinc-200 hover:bg-[#3e3e3e]"}`}
              >
                <div className="flex items-center gap-3">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <path d="M15 14.5H5V13h10v1.5zm0-5.75H5v-1.5h10v1.5zM15 3H5V1.5h10V3zM3 3H1V1.5h2V3zm0 11.5H1V13h2v1.5zm0-5.75H1v-1.5h2v1.5z" />
                  </svg>
                  <span className="text-sm">List</span>
                </div>
                {viewType === "list" && (
                  <img src={assets.tick_icon} className="w-4 invert" alt="" />
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ૩. Songs List Headers */}
      <div className="grid grid-cols-[40px_2fr_1fr_120px] gap-2 text-[#b3b3b3] mb-4 uppercase text-[11px] font-bold tracking-wider px-2 py-2">
        <p className="text-center">#</p>
        <p>Title</p>
        <p className="hidden sm:block">Album</p>
        <p className="text-right pr-8">Duration</p>
      </div>

      {/* ૪. Songs List Items */}
      <div className="flex flex-col">
        {likedSongs.length > 0 ? (
          likedSongs.map((item, index) => (
            <div
              key={index}
              onClick={() => playWithId(item._id)}
              className={`grid grid-cols-[40px_2fr_1fr_120px] gap-2 items-center px-2 hover:bg-white/10 rounded-md cursor-pointer group relative transition-colors ${viewType === "compact" ? "py-1" : "py-2"}`}
            >
              <p className="text-center text-[#b3b3b3] group-hover:text-white text-sm">
                {index + 1}
              </p>
              <div className="flex items-center gap-4">
                {viewType === "list" && (
                  <img
                    src={item.image}
                    className="w-10 h-10 rounded shadow-md object-cover"
                    alt=""
                  />
                )}
                <div className="flex flex-col overflow-hidden">
                  <p
                    className={`font-bold text-white truncate ${viewType === "compact" ? "text-xs" : "text-sm"}`}
                  >
                    {item.name}
                  </p>
                  <p className="text-xs text-zinc-400 truncate group-hover:text-white">
                    {item.desc}
                  </p>
                </div>
              </div>
              <p className="text-[#b3b3b3] text-sm hidden sm:block truncate group-hover:text-white">
                {typeof item.album === "object"
                  ? item.album.name
                  : item.album || "Single"}
              </p>
              <div className="flex items-center justify-end pr-4 gap-3 relative">
                <p className="text-[#b3b3b3] text-sm">
                  {item.duration || "4:20"}
                </p>
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenMenuId(openMenuId === item._id ? null : item._id);
                  }}
                  className="opacity-0 group-hover:opacity-100 text-white font-bold hover:scale-110 transition-all cursor-pointer"
                >
                  •••
                </div>
                {openMenuId === item._id && (
                  <div className="absolute right-0 top-8 bg-[#282828] w-56 shadow-2xl rounded-md z-[100] border border-white/5 p-1 animate-in fade-in zoom-in duration-200">
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(item);
                        setOpenMenuId(null);
                      }}
                      className="flex items-center gap-3 p-3 hover:bg-[#3e3e3e] text-zinc-200 rounded-sm hover:text-white cursor-pointer"
                    >
                      <p className="text-sm font-medium text-red-500">
                        Remove from your Liked Songs
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 opacity-50">
            <p className="text-xl font-bold">Songs you like will appear here</p>
            <p className="text-sm mt-2">
              Save songs by tapping the heart icon.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LikedSongs;
