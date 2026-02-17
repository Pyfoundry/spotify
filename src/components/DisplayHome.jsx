import React, { useContext, useState } from "react";
import Albumitem from "./Albumitem";
import SongItem from "./Songitem";
import { PlayerContext } from "../context/PlayerContext";

const DisplayHome = () => {
  const {
    songsData = [],
    albumsData = [],
    searchTerm,
  } = useContext(PlayerContext);

  const filteredSongs = songsData.filter((song) =>
    song.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const currentHour = new Date().getHours();
  let greetingText = "";
  let defaultTimeColor = "#1e3a8a";

  if (currentHour < 12) {
    greetingText = "Good Morning";
    defaultTimeColor = "#07231bd9";
  } else if (currentHour < 18) {
    greetingText = "Good Afternoon";
    defaultTimeColor = "#09173eb4";
  } else {
    greetingText = "Good Evening";
    defaultTimeColor = "#280619d9";
  }

  const [bgColor, setBgColor] = useState(() => {
    const savedColor = localStorage.getItem("spotify-custom-color");
    return savedColor ? savedColor : defaultTimeColor;
  });

  const handleColorChange = (e) => {
    const newColor = e.target.value;
    setBgColor(newColor);
    localStorage.setItem("spotify-custom-color", newColor);
  };

  return (
    <>
      <div className="outline-none border-none pb-24 scroll-smooth">
        {!searchTerm ? (
          <div
            style={{
              background: `linear-gradient(to bottom, ${bgColor} 0%, #041a0cc7 100%)`,
            }}
            className={`-mx-4 -mt-2 px-4 pt-4 min-h-[80vh] transition-colors duration-500`}
          >
            <div className="flex items-center justify-between mb-6 mt-4 px-2">
              <h1 className="text-3xl font-bold text-white drop-shadow-lg">
                {greetingText}
              </h1>

              <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 hover:bg-black/40 transition">
                <span className="text-xs text-neutral-300 font-medium hidden sm:block">
                  Theme
                </span>
                <div className="relative w-6 h-6 rounded-full overflow-hidden border-2 border-white/50 cursor-pointer shadow-md">
                  <input
                    type="color"
                    value={bgColor}
                    onChange={handleColorChange}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] p-0 m-0 cursor-pointer opacity-100"
                    title="Change Background Color"
                  />
                </div>
              </div>
            </div>

            {/* આલ્બમ સેક્શન */}
            <div className="mb-10 px-2">
              <div className="flex items-center justify-between mb-4">
                <h1 className="font-bold text-2xl text-white">
                  Featured Charts
                </h1>
                <p className="text-xs font-bold text-neutral-400 hover:underline cursor-pointer">
                  Show all
                </p>
              </div>
              {/* 🚀 અહી CSS Grid વાપરી છે જે જગ્યાને પરફેક્ટ ભરી દેશે */}
              <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-6">
                {albumsData.map((item, index) => (
                  <Albumitem key={index} {...item} />
                ))}
              </div>
            </div>

            {/* ગીતોનું સેક્શન */}
            <div className="mb-10 px-2">
              <h1 className="font-bold text-2xl mb-4 text-white">
                Today's biggest hits
              </h1>
              {/* 🚀 અહી પણ Grid લગાવી દીધી છે */}
              <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-6">
                {songsData.map((item, index) => (
                  <SongItem key={index} index={index} {...item} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-10 px-4 min-h-[60vh] pt-6">
            <h1 className="font-bold text-2xl mb-6 text-white">
              Search Results for "{searchTerm}"
            </h1>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-6">
              {filteredSongs.length > 0 ? (
                filteredSongs.map((item, index) => (
                  <SongItem key={index} index={index} {...item} />
                ))
              ) : (
                <div className="w-full text-center mt-20 col-span-full">
                  <p className="text-neutral-400 text-lg">
                    No songs found for "{searchTerm}"
                  </p>
                  <p className="text-sm text-neutral-500 mt-2">
                    Please check the spelling or try another name.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default DisplayHome;
