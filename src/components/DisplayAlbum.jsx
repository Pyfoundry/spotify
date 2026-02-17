import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";
import { toast } from "react-toastify";

const DisplayAlbum = () => {
  const { id } = useParams();
  const {
    playWithId,
    albumsData,
    songsData,
    playStatus,
    pause,
    play,
    isShuffle,
    toggleShuffle,
    track,
    addToLibrary,
  } = useContext(PlayerContext);

  const [albumData, setAlbumData] = useState(null);

  useEffect(() => {
    if (albumsData && albumsData.length > 0) {
      const foundAlbum = albumsData.find(
        (item) =>
          String(item._id) === String(id) || String(item.id) === String(id),
      );
      if (foundAlbum) setAlbumData(foundAlbum);
    }
  }, [id, albumsData]);

  if (!albumData || !songsData) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-[#121212]">
        <p className="text-white text-lg animate-pulse">Loading album...</p>
      </div>
    );
  }

  const albumSongs = songsData.filter(
    (song) =>
      song.album === albumData.name ||
      (song.album?._id && song.album._id === albumData._id),
  );

  const handlePlayPause = () => {
    if (playStatus && track?.album === albumData.name) {
      pause();
    } else {
      if (albumSongs.length > 0) {
        !track || track.album !== albumData.name
          ? playWithId(albumSongs[0]._id)
          : play();
      }
    }
  };

  const handleAddToLibrary = () => {
    if (addToLibrary && albumData) {
      addToLibrary(albumData);
      toast("Added to Your Library.", {
        position: "bottom-center",
        autoClose: 2000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: true,
        style: {
          background: "#fff",
          color: "#000",
          fontWeight: "bold",
          borderRadius: "4px",
          fontSize: "14px",
          textAlign: "center",
        },
      });
    }
  };

  return (
    // ✅ FIX: -mx-6 અને -mt-2 થી ડાબી-જમણી બાજુની કાળી જગ્યા કવર થઈ જશે
    <div
      className="-mx-6 -mt-2 h-full overflow-auto relative scrollbar-hide select-none"
      style={{
        // ✅ અહીં મેં albumData.bgColour કાઢી નાખ્યું છે, એટલે હવે હંમેશા Pink જ દેખાશે
        background: `linear-gradient(180deg, #7a2c5f4a 0%, #1149215b 100%)`,
      }}
    >
      <div className="px-6 pt-12 pb-8 flex flex-col md:flex-row md:items-end gap-8 transition-all duration-700">
        <img
          className="w-48 h-48 md:w-60 md:h-60 rounded shadow-2xl object-cover"
          src={albumData.image || assets.img1}
          alt=""
        />
        <div className="flex flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-widest text-white">
            Album
          </p>
          <h2 className="text-5xl font-extrabold md:text-8xl text-white tracking-tighter">
            {albumData.name}
          </h2>
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <img
              className="w-6 h-6 rounded-full"
              src={assets.spotify_logo}
              alt=""
            />
            <span className="hover:underline cursor-pointer">Spotify</span>
            <span className="text-gray-300">
              • 1,323,154 likes • <b>{albumSongs.length} songs</b>
            </span>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="px-6 py-6 bg-gradient-to-b from-transparent to-[#121212]">
        <div className="flex items-center gap-8 mb-8">
          <button
            onClick={handlePlayPause}
            className="w-14 h-14 flex items-center justify-center rounded-full bg-[#1db954] hover:bg-[#1ed760] hover:scale-105 active:scale-95 transition-all shadow-xl"
          >
            <img
              src={
                playStatus && track?.album === albumData.name
                  ? assets.pause_icon
                  : assets.play_icon
              }
              className="w-5"
              alt=""
            />
          </button>
          <img
            onClick={toggleShuffle}
            src={assets.shuffle_icon}
            className={`w-7 cursor-pointer transition-all ${isShuffle ? "opacity-100 brightness-150" : "opacity-40 hover:opacity-100"}`}
            alt=""
          />
          <img
            onClick={handleAddToLibrary}
            src={assets.plus_icon}
            className="w-7 opacity-40 hover:opacity-100 cursor-pointer transition-all hover:scale-110"
            alt=""
          />
        </div>

        {/* Songs Table Header */}
        <div className="grid grid-cols-[40px_2fr_1fr_60px] gap-2 mb-4 px-4 text-[#b3b3b3] border-b border-[#ffffff1a] pb-2 text-sm font-semibold uppercase">
          <p className="text-center">#</p>
          <p>Title</p>
          <p className="hidden sm:block">Album</p>
          <div className="flex justify-center">
            <img className="w-4 opacity-70" src={assets.clock_icon} alt="" />
          </div>
        </div>

        {/* Songs List Rendering */}
        <div className="flex flex-col mb-24">
          {albumSongs.map((item, index) => (
            <div
              key={item._id}
              onClick={() => playWithId(item._id)}
              className="grid grid-cols-[40px_2fr_1fr_60px] gap-2 px-4 py-3 items-center text-[#b3b3b3] hover:bg-white/10 rounded-md cursor-pointer group transition-all"
            >
              <div className="flex justify-center items-center">
                <p
                  className={`${track?._id === item._id ? "text-[#1db954]" : "group-hover:hidden"} text-sm font-medium`}
                >
                  {index + 1}
                </p>
                <p
                  className={`${track?._id === item._id ? "hidden" : "hidden group-hover:block text-white text-xs"}`}
                >
                  ▶
                </p>
              </div>
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  className="w-10 h-10 rounded shadow-md object-cover"
                  alt=""
                />
                <div className="min-w-0">
                  <p
                    className={`font-semibold truncate text-[15px] ${track?._id === item._id ? "text-[#1db954]" : "text-white"}`}
                  >
                    {item.name}
                  </p>
                  <p className="text-xs group-hover:text-white truncate font-medium">
                    Arjit Singh
                  </p>
                </div>
              </div>
              <p className="hidden sm:block text-sm truncate group-hover:text-white">
                {albumData.name}
              </p>
              <p className="text-center text-sm group-hover:text-white">
                {item.duration || "4:21"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DisplayAlbum;
