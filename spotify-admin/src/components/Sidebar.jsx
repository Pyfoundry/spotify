import React from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate, Outlet } from "react-router-dom"; // ✅ Outlet ઉમેર્યું

const AdminPage = () => {
  const navigate = useNavigate();
  const linkClass =
    "flex items-center gap-5 w-full py-3 px-5 rounded-md shadow-md transition font-medium text-[15px]";

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar Section */}
      <div className="w-[250px] bg-[#062f12] text-white flex flex-col justify-between sticky top-0 h-screen">
        <div>
          <div className="p-5 border-b border-white/10">
            <img src={assets.logo} alt="Logo" className="w-[120px]" />
          </div>

          <div className="p-4">
            <button
              onClick={() => navigate("/admin")}
              className="w-full bg-white text-black py-2 rounded-md font-semibold hover:bg-gray-200 transition"
            >
              Dashboard
            </button>
          </div>

          <div className="px-4 flex flex-col gap-4">
            <NavLink
              to="/admin/add-song"
              className={({ isActive }) =>
                `${linkClass} ${isActive ? "bg-white text-black border-l-4 border-green-500" : "bg-white/10 hover:bg-white/20"}`
              }
            >
              <img src={assets.song_icon} className="w-5 h-5" alt="" /> Add Song
            </NavLink>
            <NavLink
              to="/admin/list-song"
              className={({ isActive }) =>
                `${linkClass} ${isActive ? "bg-white text-black border-l-4 border-green-500" : "bg-white/10 hover:bg-white/20"}`
              }
            >
              <img src={assets.album_icon} className="w-5 h-5" alt="" /> List
              Song
            </NavLink>
            <NavLink
              to="/admin/add-album"
              className={({ isActive }) =>
                `${linkClass} ${isActive ? "bg-white text-black border-l-4 border-green-500" : "bg-white/10 hover:bg-white/20"}`
              }
            >
              <img src={assets.add_album} className="w-5 h-5" alt="" /> Add
              Album
            </NavLink>
            <NavLink
              to="/admin/list-album"
              className={({ isActive }) =>
                `${linkClass} ${isActive ? "bg-white text-black border-l-4 border-green-500" : "bg-white/10 hover:bg-white/20"}`
              }
            >
              <img src={assets.album_icon} className="w-5 h-5" alt="" /> List
              Album
            </NavLink>
          </div>
        </div>
        <div className="p-4 text-xs text-white/50 text-center border-t border-white/10">
          Admin Panel
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 h-screen overflow-y-auto bg-[#F3F4F6]">
        {/* ✅ આ લાઈન સૌથી મહત્વની છે, આનાથી જ તારા પેજ દેખાશે */}
        <Outlet />
      </div>
    </div>
  );
};

export default AdminPage;
