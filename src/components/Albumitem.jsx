import React from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Albumitem = ({ image, name, desc, _id }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/album/${_id}`)}
      // 🚀 અહી ખાલી w-full રાખ્યું છે
      className="w-full p-4 rounded-lg cursor-pointer hover:bg-[#1a1a1a] transition-all duration-300 group relative flex flex-col"
    >
      <div className="relative shadow-lg w-full aspect-square rounded-md overflow-hidden bg-[#282828] shrink-0">
        {image ? (
          <img
            className="w-full h-full object-cover shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
            src={image}
            alt={name}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <img
              src={assets.music_icon}
              className="w-8 opacity-20"
              alt="Music"
            />
          </div>
        )}

        <div className="absolute right-2 bottom-2 w-10 h-10 bg-[#1db954] rounded-full flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl">
          <img src={assets.play_icon} className="w-4 invert ml-1" alt="play" />
        </div>
      </div>

      <div className="mt-4 flex-1">
        <p className="font-bold mb-1 truncate text-white text-[15px]">{name}</p>
        <p className="text-neutral-400 text-[13px] line-clamp-2 leading-tight">
          {desc}
        </p>
      </div>
    </div>
  );
};

export default Albumitem;
