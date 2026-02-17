import React, { useContext, useEffect, useState } from "react";
import { PlayerContext } from "../context/PlayerContext";

const Lyrics = () => {
  // ✅ FIX: albumsData ને default value [] આપી દીધી જેથી error ન આવે
  const { track, albumsData = [] } = useContext(PlayerContext);
  const [bgColor, setBgColor] = useState("#121212");

  useEffect(() => {
    // ✅ FIX: albumsData?.length લખ્યું જેથી ડેટા ન હોય તો ક્રેશ ન થાય
    if (track && albumsData?.length > 0) {
      const foundAlbum = albumsData.find(
        (item) => item._id === track.album || item.name === track.album,
      );

      if (foundAlbum && foundAlbum.bgColor) {
        setBgColor(foundAlbum.bgColor);
      } else {
        setBgColor("#121212");
      }
    }
  }, [track, albumsData]);

  return (
    <div
      style={{ background: `linear-gradient(to bottom, ${bgColor}, #121212)` }}
      className="flex flex-col md:flex-row gap-10 p-8 min-h-screen text-white select-none pb-32"
    >
      {/* Left Side: Image */}
      <div className="flex flex-col items-center md:items-start w-full md:w-[40%] h-fit sticky top-8">
        <img
          className="w-full max-w-[350px] rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.5)] object-cover aspect-square"
          src={track?.image}
          alt={track?.name}
        />
        <div className="mt-6 text-center md:text-left">
          <p className="text-sm font-bold uppercase tracking-widest text-white/60 mb-2">
            Now Playing
          </p>
          <h1 className="text-3xl md:text-4xl font-black leading-tight">
            {track?.name}
          </h1>
          <p className="text-white/70 text-lg mt-2 font-medium">
            {track?.desc}
          </p>
        </div>
      </div>

      {/* Right Side: Lyrics */}
      <div className="w-full md:w-[60%]">
        <p className="text-lg md:text-xl font-semibold text-white/80 whitespace-pre-wrap leading-loose tracking-wide cursor-default hover:text-white transition-colors">
          {track?.lyrics
            ? track.lyrics
            : "Lyrics not available yet.\n\n(You can add them from the Admin Panel)"}
        </p>
      </div>
    </div>
  );
};

export default Lyrics;
