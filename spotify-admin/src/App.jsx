import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Routes, Route } from "react-router-dom";
import AddSong from "./pages/AddSong";
import AddAlbum from "./pages/AddAlbum";
import ListSong from "./pages/ListSong";
import ListAlbum from "./pages/ListAlbum";
import AdminDashboard from "./components/AdminDashboard";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

// ✅ 1. Login કમ્પોનન્ટ ઈમ્પોર્ટ કર્યો
import Login from "./components/Login";

export const url = "https://spotify-backend-gn7z.onrender.com";

const App = () => {
  // ✅ 2. Token State: બ્રાઉઝરના localStorage માંથી ચેક કરશે કે એડમિન પહેલેથી લોગીન છે કે નહીં?
  const [token, setToken] = useState(
    localStorage.getItem("token") ? localStorage.getItem("token") : "",
  );

  return (
    <div className="flex items-start min-h-screen">
      <ToastContainer />

      {/* ✅ 3. મેજિક અહીં છે: Conditional Rendering */}
      {token === "" ? (
        // ❌ જો ટોકન નથી (એટલે કે લોગીન નથી), તો માત્ર Login પેજ બતાવો
        <div className="w-full">
          <Login setToken={setToken} />
        </div>
      ) : (
        // 🟢 જો સાચો પાસવર્ડ નાખ્યો (ટોકન મળી ગયું), તો આખું Admin Panel બતાવો
        <>
          <Sidebar />
          <div className="flex-1 h-screen overflow-y-scroll bg-[#F3FFF7]">
            <Navbar setToken={setToken} />
            <div className="pt-8 pl-5 sm:pt-12 sm:pl-12">
              <Routes>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/add-song" element={<AddSong />} />
                <Route path="/admin/add-album" element={<AddAlbum />} />
                <Route path="/admin/list-song" element={<ListSong />} />
                <Route path="/admin/list-album" element={<ListAlbum />} />
              </Routes>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
