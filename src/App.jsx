import React, { useContext, useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Player from "./components/Player";
import Display from "./components/Display";
import Navbar from "./components/Navbar";
import SongVideo from "./components/SongVideo";
import Login from "./components/Login";
import Signup from "./components/Signup";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PlayerContext } from "./context/PlayerContext";
import { Routes, Route } from "react-router-dom";

const App = () => {
  const {
    audioRef,
    track,
    songsData,
    isVideoVisible,
    isRightSidebarOpen,
    setIsRightSidebarOpen,
  } = useContext(PlayerContext);

  // --- Sidebar Resize Logic ---
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const savedWidth = localStorage.getItem("sidebar-width");
    return savedWidth ? parseFloat(savedWidth) : 25;
  });

  const [isResizing, setIsResizing] = useState(false);

  useEffect(() => {
    localStorage.setItem("sidebar-width", sidebarWidth);
  }, [sidebarWidth]);

  const startResizing = (e) => {
    e.preventDefault();
    setIsResizing(true);
  };

  const stopResizing = () => setIsResizing(false);

  const resize = (e) => {
    if (isResizing) {
      const newWidth = (e.clientX / window.innerWidth) * 100;
      if (newWidth > 5 && newWidth < 50) {
        setSidebarWidth(newWidth);
      }
    }
  };

  useEffect(() => {
    if (isResizing) {
      window.addEventListener("mousemove", resize);
      window.addEventListener("mouseup", stopResizing);
    } else {
      window.removeEventListener("mousemove", resize);
      window.removeEventListener("mouseup", stopResizing);
    }
    return () => {
      window.removeEventListener("mousemove", resize);
      window.removeEventListener("mouseup", stopResizing);
    };
  }, [isResizing]);

  return (
    <div
      className={`h-screen bg-black font-sans select-none ${isResizing ? "cursor-col-resize" : ""}`}
    >
      <ToastContainer theme="dark" position="bottom-center" />

      <Routes>
        {/* ✅ 1. FULL SCREEN AUTH PAGES */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ✅ 2. MAIN DASHBOARD */}
        <Route
          path="*"
          element={
            <div className="h-full flex flex-col overflow-hidden">
              <Navbar />

              {songsData && songsData.length !== 0 ? (
                <div className="flex flex-1 overflow-hidden p-2 gap-0 pt-0 h-[88%] relative">
                  {/* A. Left Sidebar */}
                  <div
                    style={{ width: `${sidebarWidth}%` }}
                    className="hidden lg:flex flex-col h-full shrink-0"
                  >
                    <Sidebar sidebarWidth={sidebarWidth} />
                  </div>

                  {/* B. Resize Handle */}
                  <div
                    onMouseDown={startResizing}
                    className="w-4 -ml-2 z-50 cursor-col-resize h-full flex items-center justify-center hover:bg-white/5 group transition-all shrink-0"
                  >
                    <div className="w-[2px] h-full bg-transparent group-hover:bg-zinc-600/50 transition-colors rounded-full"></div>
                  </div>

                  {/* C. Main Display Area */}
                  <div
                    className={`h-full relative overflow-hidden bg-[#121212] rounded-lg transition-all duration-500 ease-in-out ${isVideoVisible && isRightSidebarOpen ? "w-[70%] lg:w-[65%]" : "flex-1"}`}
                  >
                    {/* 🔥 TOGGLE ARROW (Spotify Style) */}
                    {/* જ્યારે પેનલ બંધ હોય, ત્યારે જમણી બાજુ આ નાનું તીર દેખાશે */}
                    {!isRightSidebarOpen && isVideoVisible && (
                      <div
                        onClick={() => setIsRightSidebarOpen(true)}
                        className="absolute right-0 top-6 z-40 bg-[#000000]/60 backdrop-blur-md text-neutral-400 hover:text-white p-2 rounded-l-md cursor-pointer hover:bg-[#2a2a2a] transition-all shadow-xl group border border-white/5 border-r-0"
                        title="Show Now Playing View"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={2}
                          stroke="currentColor"
                          className="w-5 h-5 group-hover:scale-110 transition-transform"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 19.5L8.25 12l7.5-7.5"
                          />
                        </svg>
                      </div>
                    )}

                    <Display />
                  </div>

                  {/* D. Right Side Panel (Song Video / Now Playing) */}
                  {isVideoVisible && isRightSidebarOpen && (
                    <div className="hidden lg:block w-[30%] lg:w-[35%] h-full transition-all duration-500 ease-in-out shrink-0 pl-2">
                      <SongVideo />
                    </div>
                  )}
                </div>
              ) : null}

              <div className="h-[12%]">
                <Player />
              </div>

              <audio
                ref={audioRef}
                src={track ? track.file : ""}
                preload="auto"
              ></audio>
            </div>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
