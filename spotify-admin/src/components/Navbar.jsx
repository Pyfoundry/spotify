import React from "react";

// ✅ 1. setToken ને props તરીકે લીધું
const Navbar = ({ setToken }) => {
  // ✅ 2. Logout ફંક્શન: જે ટોકન ડિલીટ કરશે
  const logout = () => {
    setToken(""); // સ્ટેટ ખાલી કરશે
    localStorage.removeItem("token"); // બ્રાઉઝરમાંથી ટોકન કાઢી નાખશે
  };

  return (
    <div className="w-full border-b border-gray-200 px-8 py-5 flex items-center justify-between bg-white shadow-sm">
      <h2 className="text-xl font-black text-gray-800 tracking-tight">
        Admin Dashboard
      </h2>

      <div className="flex items-center gap-6">
        {/* Profile Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-md">
            P
          </div>
          <p className="text-sm font-bold text-gray-700 font-sans hidden sm:block">
            Priyanshi
          </p>
        </div>

        {/* ✅ 3. Premium Logout બટન */}
        <button
          onClick={logout}
          className="bg-red-50 hover:bg-red-500 text-red-500 hover:text-white border border-red-500 hover:border-transparent font-bold py-1.5 px-4 rounded-full text-sm transition-all shadow-sm"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
