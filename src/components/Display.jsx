import React, { useContext, useEffect, useRef, useMemo } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import DisplayHome from "./DisplayHome";
import PlaylistPage from "./PlaylistPage";
import DisplayAlbum from "./DisplayAlbum";
import { PlayerContext } from "../context/PlayerContext";
import LikedSongs from "./LikedSongs";
import Profile from "./Profile";
import Lyrics from "./Lyrics";

const Display = () => {
  const { albumsData = [] } = useContext(PlayerContext);
  const displayRef = useRef(null);
  const location = useLocation();

  const isAlbumRoute = location.pathname.startsWith("/album/");
  const albumId = isAlbumRoute ? location.pathname.split("/")[2] : null;

  const currentAlbum = useMemo(() => {
    return albumsData.find(
      (album) => album?._id === albumId || album?.id === albumId,
    );
  }, [albumId, albumsData]);

  useEffect(() => {
    if (currentAlbum?.bgColor && isAlbumRoute) {
      displayRef.current.style.background = `linear-gradient(${currentAlbum.bgColor}, #121212)`;
    } else {
      displayRef.current.style.background = "#121212";
    }
  }, [currentAlbum, isAlbumRoute]);

  return (
    <div
      ref={displayRef}
      className="w-full h-full overflow-y-auto custom-scrollbar px-6 pb-10"
    >
      <Routes>
        <Route path="/" element={<DisplayHome />} />
        <Route path="/album/:id" element={<DisplayAlbum />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/lyrics" element={<Lyrics />} />
        <Route path="/playlist/new" element={<PlaylistPage />} />
        <Route path="/playlist/:id" element={<PlaylistPage />} />
        <Route path="/liked" element={<LikedSongs />} />
      </Routes>
    </div>
  );
};

export default Display;
