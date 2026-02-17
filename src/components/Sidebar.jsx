import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { PlayerContext } from "../context/PlayerContext";

const Sidebar = ({ sidebarWidth }) => {
  const navigate = useNavigate();
  const {
    myPlaylist = [],
    allPlaylists = [],
    likedSongs = [],
  } = useContext(PlayerContext);
  const [showMenu, setShowMenu] = useState(false);

  const isCompact = sidebarWidth < 20;

  return (
    <div className="w-full h-full p-2 flex flex-col gap-2 text-white hidden lg:flex relative">
      {/* ✅ ફેરફાર: અહીં ગ્રેડિઅન્ટ બેકગ્રાઉન્ડ સેટ કર્યું છે */}
      <div
        className="rounded-lg h-full overflow-hidden flex flex-col relative"
        style={{
          background: `linear-gradient(180deg,  #30041fa5 0%, #085c5c77 100%)`,
        }}
      >
        {/* ૧. Header Section */}
        <div
          className={`p-4 flex items-center ${isCompact ? "justify-center" : "justify-between"}`}
        >
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img
              className="w-6 opacity-70 group-hover:opacity-100 transition"
              src={assets.stack_icon}
              alt=""
            />
            {!isCompact && (
              <p className="font-semibold text-zinc-400 group-hover:text-white">
                Your Library
              </p>
            )}
          </div>

          {!isCompact && (
            <div className="relative">
              <img
                onClick={() => setShowMenu(!showMenu)}
                className="w-5 cursor-pointer opacity-70 hover:opacity-100"
                src={assets.plus_icon}
                alt=""
              />
              {showMenu && (
                <div className="absolute right-0 top-10 bg-[#282828] p-1 rounded shadow-2xl z-50 w-48 border border-white/5 animate-in fade-in zoom-in duration-200">
                  <div
                    onClick={() => {
                      navigate("/playlist/new");
                      setShowMenu(false);
                    }}
                    className="flex items-center gap-3 p-3 hover:bg-[#3e3e3e] cursor-pointer rounded-sm"
                  >
                    <img
                      src={assets.music_icon}
                      className="w-5 opacity-70"
                      alt=""
                    />
                    <div className="flex flex-col">
                      <p className="text-sm font-medium">Create playlist</p>
                      <p className="text-[10px] text-zinc-400">
                        Create a new playlist
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ૨. Playlist List Section */}

        <div className="flex-1 overflow-y-auto px-2 custom-scrollbar">
          {/* --- A) COMPACT MODE (જ્યારે સાઇડબાર નાનું હોય) --- */}
          {isCompact ? (
            <div className="flex flex-col items-center gap-4 mt-4">
              {/* 1. Liked Songs Icon */}
              <div
                onClick={() => navigate("/liked")}
                className="w-12 h-12 bg-gradient-to-br from-[#450af5] to-[#c4efd9] rounded flex items-center justify-center opacity-80 hover:opacity-100 shadow-lg cursor-pointer transition hover:scale-105 overflow-hidden"
                title="Liked Songs"
              >
                <img src={assets.like_icon} className="w-5 invert" alt="" />
              </div>

              {/* 2. My Playlist Icon */}
              <div
                onClick={() => navigate("/playlist/new")}
                className="w-12 h-12 bg-[#282828] rounded flex items-center justify-center cursor-pointer hover:scale-105 transition overflow-hidden shadow-lg"
                title="My Playlist"
              >
                {myPlaylist.length > 0 && myPlaylist[0].image ? (
                  <img
                    src={myPlaylist[0].image}
                    className="w-full h-full object-cover"
                    alt=""
                  />
                ) : (
                  <img
                    src={assets.music_icon}
                    className="w-6 opacity-20"
                    alt=""
                  />
                )}
              </div>

              {/* 3. All Other Playlists Icons (Dynamic Loop) */}
              {allPlaylists.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/playlist/${item.id}`)}
                  className="w-12 h-12 bg-[#282828] rounded flex items-center justify-center cursor-pointer hover:scale-105 transition overflow-hidden shadow-lg"
                  title={item.name}
                >
                  {item.songs && item.songs.length > 0 ? (
                    <img
                      src={item.songs[0].image}
                      className="w-full h-full object-cover"
                      alt=""
                    />
                  ) : (
                    <img
                      src={assets.music_icon}
                      className="w-6 opacity-20"
                      alt=""
                    />
                  )}
                </div>
              ))}
            </div>
          ) : (
            // --- B) FULL MODE (જ્યારે સાઇડબાર મોટું હોય) ---
            <>
              {/* 1. Liked Songs Row */}
              <div
                onClick={() => navigate("/liked")}
                className="flex items-center gap-3 p-2 hover:bg-[#1f1f1f] rounded-md cursor-pointer group mb-2"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#450af5] to-[#c4efd9] rounded flex items-center justify-center opacity-80 group-hover:opacity-100 shadow-lg shrink-0">
                  <img src={assets.like_icon} className="w-5 invert" alt="" />
                </div>
                <div className="leading-tight">
                  <p className="font-semibold text-sm group-hover:text-white text-zinc-200">
                    Liked Songs
                  </p>
                  <p className="text-xs text-zinc-400">
                    📌 {likedSongs.length} songs
                  </p>
                </div>
              </div>

              {/* 2. Default Playlist Row */}
              <div
                onClick={() => navigate("/playlist/new")}
                className="flex items-center gap-3 p-2 hover:bg-[#1f1f1f] rounded-md cursor-pointer group mb-2"
              >
                <div className="w-12 h-12 bg-[#282828] rounded flex items-center justify-center shrink-0 shadow-lg overflow-hidden">
                  {myPlaylist.length > 0 && myPlaylist[0].image ? (
                    <img
                      src={myPlaylist[0].image}
                      className="w-full h-full object-cover rounded"
                      alt=""
                    />
                  ) : (
                    <img
                      src={assets.music_icon}
                      className="w-6 opacity-20"
                      alt=""
                    />
                  )}
                </div>
                <div className="leading-tight">
                  <p className="font-semibold text-sm">My Playlist</p>
                  <p className="text-xs text-zinc-400">Playlist • Priyanshi</p>
                </div>
              </div>

              {/* 3. All Other Playlists Rows */}
              {allPlaylists.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/playlist/${item.id}`)}
                  className="flex items-center gap-3 p-2 hover:bg-[#1f1f1f] rounded-md cursor-pointer group"
                >
                  <div className="w-12 h-12 bg-[#282828] rounded flex items-center justify-center shrink-0 overflow-hidden">
                    {item.songs && item.songs.length > 0 ? (
                      <img
                        src={item.songs[0].image}
                        className="w-full h-full object-cover"
                        alt=""
                      />
                    ) : (
                      <img
                        src={assets.music_icon}
                        className="w-6 opacity-20"
                        alt=""
                      />
                    )}
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-zinc-300 group-hover:text-white truncate max-w-[140px]">
                      {typeof item.name === "string"
                        ? item.name
                        : "New Playlist"}
                    </p>
                    <p className="text-xs text-zinc-400">
                      Playlist • Priyanshi
                    </p>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
