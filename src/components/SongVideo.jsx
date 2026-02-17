import React, { useContext, useEffect, useRef } from "react";
import { PlayerContext } from "../context/PlayerContext";

const SongVideo = () => {
  const { track, audioRef, playStatus, setIsRightSidebarOpen } =
    useContext(PlayerContext);
  const videoRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    const video = videoRef.current;
    if (!audio || !video) return;

    const handlePlay = () => video.play().catch((e) => console.log(e));
    const handlePause = () => video.pause();
    const handleSeek = () => {
      video.currentTime = audio.currentTime;
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("seeked", handleSeek);

    if (playStatus) video.play().catch((e) => console.log(e));

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("seeked", handleSeek);
    };
  }, [track, audioRef, playStatus]);

  return (
    <div className="h-full w-full bg-[#121212] rounded-lg overflow-hidden ml-1 shadow-lg relative group flex flex-col">
      {/* Video Content */}
      <div className="flex-1 w-full h-full">
        {track && track.video ? (
          <video
            ref={videoRef}
            src={track.video}
            className="w-full h-full object-cover"
            muted
            playsInline
          />
        ) : (
          <div className="w-full h-full bg-zinc-900 flex items-center justify-center text-zinc-500 font-bold">
            No Video Available
          </div>
        )}
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 via-transparent">
        <h2 className="text-white font-black text-2xl mb-1">{track?.name}</h2>
        <p className="text-zinc-300 font-medium">{track?.desc}</p>
      </div>
    </div>
  );
};

export default SongVideo;
