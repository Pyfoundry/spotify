import React, { useState } from "react";
import { toast } from "react-toastify";

// ✅ અહીં setToken પ્રોપ ઉમેર્યો છે જેથી App.jsx ને ખબર પડે
const Login = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // ✅ હવે તારું પર્સનલ ઈમેલ અને પાસવર્ડ ચેક થશે!
    if (email === "priyaitaliya369@gmail.com" && password === "priya123") {
      const myToken = "admin-secret-token-123"; // ડમી સિક્રેટ કોડ

      // 1. App.jsx માં રહેલા token ના સ્ટેટને અપડેટ કરશે
      setToken(myToken);

      // 2. બ્રાઉઝરની મેમરીમાં સેવ કરશે જેથી રિફ્રેશ કરવાથી લોગઆઉટ ના થાય
      localStorage.setItem("token", myToken);

      toast.success("Welcome Admin Priyanshi! 🎉");
    } else {
      toast.error("Invalid Email or Password ❌");
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center w-full px-4 font-sans">
      <div className="bg-white shadow-xl rounded-2xl px-8 py-10 w-full max-w-md border border-gray-100 transform transition-all">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-gray-800 tracking-tight">
            Admin Panel
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Sign in to manage your music
          </p>
        </div>

        <form onSubmit={onSubmitHandler} className="flex flex-col gap-5">
          {/* Email Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all text-black bg-gray-50"
              placeholder="priyaitaliya369@gmail.com" // ✅ Placeholder પણ બદલી દીધું
              required
            />
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all text-black bg-gray-50"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="mt-4 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-md shadow-green-500/30 active:scale-[0.98]"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
