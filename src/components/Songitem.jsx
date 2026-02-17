import React, { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";
import { assets } from "../assets/assets";

const Songitem = ({ index, name, image, desc, id, _id }) => {
  const { playWithId, track } = useContext(PlayerContext);
  const songId = _id || id;

  return (
    <div
      onClick={() => playWithId(songId)}
      // 🚀 અહી ખાલી w-full રાખ્યું છે
      className="w-full p-4 rounded-lg cursor-pointer hover:bg-[#1a1a1a] transition-all duration-300 group relative flex flex-col"
    >
      <div className="relative shadow-lg w-full aspect-square rounded-md overflow-hidden shrink-0">
        {image && (
          <img src={image} alt={name} className="w-full h-full object-cover" />
        )}
        <div className="absolute right-2 bottom-2 w-10 h-10 bg-[#1db954] rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
          <img src={assets.play_icon} className="w-4 invert ml-1" alt="play" />
        </div>
      </div>

      <div className="mt-4 flex-1">
        <p
          className={`font-bold mb-1 truncate text-[15px] ${track?._id === songId ? "text-[#1db954]" : "text-white"}`}
        >
          {name}
        </p>
        <p className="text-neutral-400 text-[13px] truncate font-medium">
          {desc}
        </p>
      </div>
    </div>
  );
};

export default Songitem;
