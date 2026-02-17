import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Player = () => {
  const navigate = useNavigate();
  const [showPopUp, setShowPopUp] = useState(false);
  const [isLyricsOpen, setIsLyricsOpen] = useState(false);
  const {
    track,
    audioRef,
    seekBg,
    seekBar,
    playStatus,
    play,
    pause,
    time,
    previous,
    next,
    seekSong,
    isShuffle,
    toggleShuffle,
    isLoop,
    toggleLoop,
    changeVolume,
    myPlaylist,
    addToMyPlaylist,
    allPlaylists,
    createNewPlaylist,
    addSongToPlaylist,
    likedSongs,
    toggleLike,
    isRightSidebarOpen,
    setIsRightSidebarOpen,
    url,
  } = useContext(PlayerContext);

  useEffect(() => {
    if (track && audioRef.current) {
      audioRef.current.load();

      // ✅ 1. અહી if પૂરો થઈ જાય છે
      if (playStatus) {
        audioRef.current.play();
      }

      // 🚀 2. API Call (With Demographic Data)
      try {
        const backendUrl = url || "https://spotify-backend-gn7z.onrender.com";

        // 🪄 ટેસ્ટિંગ માટે: આપણે રેન્ડમલી નક્કી કરીએ છીએ કે આ ગીત કોણે વગાડ્યું
        const randomGender = Math.random() > 0.4 ? "Male" : "Female";

        // 🚀 અહી આપણે id ની સાથે gender પણ મોકલી રહ્યા છીએ
        axios
          .post(`${backendUrl}/api/song/play`, {
            id: track._id,
            gender: randomGender,
          })
          .then((res) =>
            console.log(
              `🎵 Song played by ${randomGender}! Count increased:`,
              res.data,
            ),
          )
          .catch((err) => console.log("Could not increase play count", err));
      } catch (e) {
        console.log(e);
      }
    }
  }, [track]);

  return track ? (
    <div className="fixed bottom-0 left-0 w-full h-[90px] bg-black text-white flex items-center px-6 border-t border-neutral-900 z-[1000] select-none">
      {/* 1. LEFT SIDE — SONG INFO & PLUS POPUP */}
      <div className="flex items-center gap-4 w-[30%] min-w-[200px] relative">
        <img
          onClick={() => navigate(`/album/${track.albumId}`)}
          className="w-14 h-14 rounded object-cover shadow-lg cursor-pointer"
          src={track.image}
          alt={track.name}
        />
        <div className="leading-tight overflow-hidden">
          <p className="text-[14px] font-bold hover:underline cursor-pointer truncate">
            {track.name}
          </p>
          <p className="text-[11px] text-neutral-400 truncate mt-1">
            {track.desc}
          </p>
        </div>

        {/* પ્લસ આઈકોન અને પ્લેલિસ્ટ લોજિક */}
        <div className="relative ml-2">
          <img
            onClick={() => setShowPopUp(!showPopUp)}
            src={assets.plus_icon}
            className={`w-5 cursor-pointer transition-all duration-200 ${
              myPlaylist.find((s) => s._id === track._id) ||
              likedSongs.find((s) => s._id === track._id)
                ? "brightness-150 scale-110"
                : "opacity-50 hover:opacity-100"
            }`}
            alt="Add"
          />

          {showPopUp && (
            <div className="absolute bottom-[60px] left-0 bg-[#282828] w-72 p-3 rounded-md shadow-2xl z-[1001] border border-white/5 animate-in fade-in slide-in-from-bottom-3 duration-300">
              <p className="text-[12px] font-extrabold pb-3 text-zinc-100 text-left">
                Add to playlist
              </p>

              <div className="flex flex-col gap-1 mb-2">
                <div className="relative mb-2">
                  <img
                    src={assets.search_icon}
                    className="absolute left-2 top-2 w-3.5 opacity-50"
                    alt=""
                  />
                  <input
                    type="text"
                    placeholder="Find a playlist"
                    className="w-full bg-[#3e3e3e] py-1.5 pl-8 pr-4 rounded text-[11px] outline-none placeholder:text-zinc-500"
                  />
                </div>
                <div
                  onClick={() => {
                    createNewPlaylist();
                    setShowPopUp(false);
                  }}
                  className="flex items-center gap-3 p-2 hover:bg-[#3e3e3e] cursor-pointer rounded transition-all group"
                >
                  <p className="text-xl font-light text-zinc-400 group-hover:text-white">
                    +
                  </p>
                  <p className="text-[12px] font-bold text-zinc-100">
                    New playlist
                  </p>
                </div>
              </div>

              <div className="h-[1px] bg-white/5 mb-2 mx-1"></div>

              <div className="max-h-48 overflow-y-auto scrollbar-hide">
                {/* Liked Songs */}
                <div
                  onClick={() => {
                    toggleLike(track);
                    setShowPopUp(false);
                  }}
                  className="flex items-center justify-between p-2 hover:bg-[#3e3e3e] rounded cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gradient-to-br from-[#450af5] to-[#c4efd9] rounded flex items-center justify-center shadow-md">
                      <img
                        src={assets.like_icon}
                        className="w-4 invert opacity-70"
                        alt=""
                      />
                    </div>
                    <div className="flex flex-col text-left">
                      <p className="text-[13px] font-bold group-hover:text-white">
                        Liked Songs
                      </p>
                      <p className="text-[10px] text-zinc-400">
                        📌 {likedSongs.length} songs
                      </p>
                    </div>
                  </div>
                  {likedSongs.find((s) => s._id === track._id) && (
                    <img src={assets.tick_icon} className="w-4 invert" alt="" />
                  )}
                </div>

                {/* All Playlists Mapping */}
                {allPlaylists?.map((playlist) => (
                  <div
                    key={playlist.id}
                    onClick={() => {
                      addSongToPlaylist(playlist.id, track);
                      setShowPopUp(false);
                    }}
                    className="flex items-center justify-between p-2 hover:bg-[#3e3e3e] rounded cursor-pointer"
                  >
                    <div className="flex items-center gap-3 text-left">
                      <div className="w-9 h-9 bg-[#333] rounded overflow-hidden">
                        <img
                          src={
                            playlist.songs.length > 0
                              ? playlist.songs[0].image
                              : assets.music_icon
                          }
                          className="w-full h-full object-cover"
                          alt=""
                        />
                      </div>
                      <p className="text-[13px] font-bold truncate max-w-[120px]">
                        {playlist.name}
                      </p>
                    </div>
                    {playlist.songs?.find((s) => s._id === track._id) && (
                      <img
                        src={assets.tick_icon}
                        className="w-4 invert"
                        alt=""
                      />
                    )}
                  </div>
                ))}
              </div>
              <button
                onClick={() => setShowPopUp(false)}
                className="w-full text-center text-[12px] font-bold p-2 mt-2 text-zinc-400 border-t border-white/5"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. MIDDLE — CONTROLS & SEEK BAR */}
      <div className="flex flex-col items-center gap-2 w-[40%] m-auto">
        <div className="flex items-center gap-6">
          <img
            onClick={toggleShuffle}
            src={assets.shuffle_icon}
            className={`w-4 cursor-pointer ${isShuffle ? "brightness-150" : "opacity-50"}`}
            alt=""
          />
          <img
            onClick={previous}
            src={assets.prev_icon}
            className="w-5 cursor-pointer hover:scale-110"
            alt=""
          />
          <div
            onClick={playStatus ? pause : play}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white cursor-pointer hover:scale-110 transition active:scale-95"
          >
            <img
              src={playStatus ? assets.pause_icon : assets.play_icon}
              className="w-5 invert"
              alt=""
            />
          </div>
          <img
            onClick={next}
            src={assets.next_icon}
            className="w-5 cursor-pointer hover:scale-110"
            alt=""
          />
          <img
            onClick={toggleLoop}
            src={assets.loop_icon}
            className={`w-4 cursor-pointer ${isLoop ? "brightness-150" : "opacity-50"}`}
            alt=""
          />
        </div>
        <div className="flex items-center gap-3 w-full group px-2">
          <p className="text-[11px] text-neutral-400 w-8 text-right">
            {time.currentTime.minute}:
            {time.currentTime.second.toString().padStart(2, "0")}
          </p>
          <div
            ref={seekBg}
            onClick={seekSong}
            className="flex-1 h-1 bg-neutral-700 rounded-full cursor-pointer relative group/bar"
          >
            <div
              ref={seekBar}
              className="h-full bg-white rounded-full relative group-hover/bar:bg-[#1db954]"
            >
              <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover/bar:opacity-100 shadow-xl"></div>
            </div>
          </div>
          <p className="text-[11px] text-neutral-400 w-8">
            {time.totalTime.minute}:
            {time.totalTime.second.toString().padStart(2, "0")}
          </p>
        </div>
      </div>

      {/* ✅ 2. લિરિક્સ ઓવરલે સેક્શન */}
      {isLyricsOpen && (
        <div className="fixed bottom-[90px] left-0 w-full h-[calc(100vh-200px)] bg-[#121212] text-white z-[999] overflow-y-auto p-10 animate-in slide-in-from-bottom duration-500">
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-3xl font-bold">{track.name} - Lyrics</h2>
              <button
                onClick={() => setIsLyricsOpen(false)}
                className="text-3xl opacity-50 hover:opacity-100"
              >
                ✕
              </button>
            </div>
            {/* ગીતના લિરિક્સ અહીં બતાવશે */}
            <p className="text-2xl md:text-4xl font-bold leading-relaxed whitespace-pre-line text-zinc-400">
              {track.lyrics || "Lyrics are not available for this song yet."}
            </p>
          </div>
        </div>
      )}

      {/* 3. RIGHT SIDE — VOLUME, MIC & SIDEBAR */}
      <div className="hidden lg:flex items-center gap-3 ml-auto w-[30%] justify-end pr-4">
        {/* 🎤 MIC ICON (Lyrics) - પાછું સેટ કર્યું */}
        <img
          onClick={() => {
            window.location.pathname.includes("lyrics")
              ? navigate("/")
              : navigate("/lyrics");
          }}
          className={`w-4 cursor-pointer transition-all ${window.location.pathname.includes("lyrics") ? "brightness-200 scale-125" : "opacity-70 hover:opacity-100"}`}
          src={assets.mic_icon}
          alt="lyrics"
        />

        <img
          className="w-4 opacity-70 hover:opacity-100 cursor-pointer"
          src={assets.queue_icon}
          alt="queue"
        />
        <img
          className="w-4 opacity-70 hover:opacity-100 cursor-pointer"
          src={assets.speaker_icon}
          alt="speaker"
        />

        {/* Volume Control */}
        <div className="flex items-center gap-2 group">
          <img
            src={assets.volume_icon}
            className="w-4 opacity-60 group-hover:opacity-100"
            alt="volume"
          />
          <input
            type="range"
            min="0"
            max="100"
            defaultValue="100"
            onChange={changeVolume}
            className="w-20 h-1 bg-neutral-700 rounded-full appearance-none cursor-pointer accent-[#1db954]"
          />
        </div>

        <div className="w-[1px] h-6 bg-white/10 mx-1"></div>

        {/* Sidebar Toggle */}
        <div
          onClick={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
          className={`cursor-pointer p-1 rounded hover:bg-white/10 transition ${isRightSidebarOpen ? "text-green-500" : "text-neutral-400"}`}
          title="Now Playing"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
            />
          </svg>
        </div>

        {/* Fullscreen */}
        <div
          onClick={() => {
            if (!document.fullscreenElement) {
              document.documentElement.requestFullscreen();
            } else {
              document.exitFullscreen();
            }
          }}
          className="cursor-pointer p-1 text-neutral-400 hover:text-white transition-all"
          title="Full Screen"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
            />
          </svg>
        </div>
      </div>
    </div>
  ) : null;
};

export default Player;
