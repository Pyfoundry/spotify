import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { useParams } from "react-router-dom";
import { PlayerContext } from "../context/PlayerContext";
import { toast } from "react-toastify";

const PlaylistPage = () => {
  const { id } = useParams();
  const {
    songsData,
    myPlaylist,
    allPlaylists,
    addToMyPlaylist,
    removeFromPlaylist,
    playWithId,
  } = useContext(PlayerContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);

  const currentPlaylistData = id
    ? allPlaylists?.find((p) => p.id === Number(id))?.songs || []
    : myPlaylist;
  const playlistName = id
    ? allPlaylists?.find((p) => p.id === Number(id))?.name || "New Playlist"
    : "My Playlist #4";

  // ✅ અહીં safety check ઉમેર્યું: song && song?.name
  const filteredSongs = songsData.filter(
    (song) =>
      song &&
      !currentPlaylistData.some((pSong) => pSong?._id === song._id) &&
      song?.name?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div
      className="p-0 min-h-full text-white select-none scrollbar-hide -mx-6 -mt-2"
      style={{
        background: `linear-gradient(180deg, #30041fa5 0%, #085c5c77 100%)`,
      }}
      onClick={() => setOpenMenuId(null)}
    >
      <div className="flex items-end gap-6 p-8 pt-12">
        <div className="w-48 h-48 md:w-56 md:h-56 bg-[#282828] shadow-2xl flex items-center justify-center shrink-0">
          {currentPlaylistData.length > 0 ? (
            <img
              src={currentPlaylistData[0]?.image}
              className="w-full h-full object-cover"
              alt=""
            />
          ) : (
            <img src={assets.music_icon} className="w-20 opacity-20" alt="" />
          )}
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold uppercase tracking-widest">
            Public Playlist
          </p>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter">
            {playlistName}
          </h1>
          <p className="text-sm font-bold opacity-70 mt-2">
            Priyanshi • {currentPlaylistData.length} songs
          </p>
        </div>
      </div>

      <div className="px-8 py-4 bg-gradient-to-b from-transparent to-[#121212]">
        {currentPlaylistData.length > 0 ? (
          <div className="flex flex-col mb-10">
            <div className="grid grid-cols-[40px_2fr_1fr_100px] gap-2 text-[#b3b3b3] border-b border-white/10 pb-2 mb-4 uppercase text-[11px] font-bold tracking-wider">
              <p className="text-center">#</p>
              <p>Title</p>
              <p className="hidden sm:block">Album</p>
              <p className="text-right pr-4">
                <img
                  src={assets.clock_icon}
                  className="w-4 ml-auto opacity-70"
                  alt=""
                />
              </p>
            </div>

            {currentPlaylistData.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-[40px_2fr_1fr_100px] gap-2 items-center py-2 hover:bg-white/10 rounded-md group cursor-pointer relative"
              >
                <p
                  className="text-center text-[#b3b3b3] group-hover:text-white text-sm"
                  onClick={() => playWithId(item._id)}
                >
                  {index + 1}
                </p>
                <div
                  className="flex items-center gap-4"
                  onClick={() => playWithId(item._id)}
                >
                  <img
                    src={item?.image}
                    className="w-10 h-10 rounded shadow-md"
                    alt=""
                  />
                  <p className="text-white font-semibold text-sm truncate">
                    {item?.name || "Unknown Song"}
                  </p>
                </div>
                {/* ✅ અહીં null ચેક સાથેનો ફિક્સ */}
                <p className="text-[#b3b3b3] text-sm hidden sm:block truncate">
                  {item?.album && typeof item.album === "object"
                    ? item.album.name
                    : item?.album || "Single"}
                </p>

                <div className="flex items-center justify-end pr-4 gap-4 relative">
                  <p className="text-[#b3b3b3] text-sm">
                    {item?.duration || "4:20"}
                  </p>
                  <div className="relative">
                    <p
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenuId(
                          openMenuId === item._id ? null : item._id,
                        );
                      }}
                      className="text-lg font-bold opacity-0 group-hover:opacity-100 hover:text-white transition-all px-2"
                    >
                      ...
                    </p>
                    {openMenuId === item._id && (
                      <div className="absolute right-0 top-6 bg-[#282828] w-48 shadow-2xl rounded-md z-[100] border border-white/5 p-1 animate-in fade-in zoom-in duration-200">
                        <div
                          onClick={() => {
                            removeFromPlaylist(item._id, id);
                            setOpenMenuId(null);
                          }}
                          className="flex items-center gap-3 p-3 hover:bg-[#3e3e3e] text-red-500 rounded-sm"
                        >
                          <p className="text-xs font-bold text-white">
                            Remove from this playlist
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center opacity-40 border-b border-white/5 mb-10">
            <p className="text-lg">This playlist is empty. Add songs below!</p>
          </div>
        )}
      </div>

      <div className="px-8 pb-20">
        <h2 className="text-2xl font-bold mb-1">Recommended</h2>
        <p className="text-sm text-zinc-400 mb-8 font-medium">
          Based on what's in this playlist
        </p>
        <div className="flex flex-col gap-1">
          {filteredSongs?.slice(0, 6).map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 hover:bg-white/5 rounded-md group transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item?.image}
                  className="w-10 h-10 rounded shadow-sm"
                  alt=""
                />
                <div className="min-w-0">
                  <p className="font-bold text-sm truncate">
                    {item?.name || "Unknown Song"}
                  </p>
                  {/* ✅ અહીં પણ એ જ ફિક્સ લગાવ્યો છે */}
                  <p className="text-xs opacity-60 font-medium">
                    {item?.album && typeof item.album === "object"
                      ? item.album.name
                      : item?.album || "Single"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  addToMyPlaylist(item);
                  toast.success(`${item?.name} added!`);
                }}
                className="border border-white/30 px-6 py-1.5 rounded-full text-xs font-bold hover:scale-105 transition-all hover:border-white"
              >
                Add
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlaylistPage;
