import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { PlayerContext } from "../context/PlayerContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const { setIsLoggedIn, setUserData } = useContext(PlayerContext);

  // 🚀 યુઝર જે લખે તે સાચવવા માટે State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🚀 અસલી બેકએન્ડ લોગીન લોજિક
  const handleLogin = async () => {
    // જો ખાલી હોય તો પહેલા જ રોકી લો
    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    try {
      // બેકએન્ડને પૂછવા મોકલો
      const response = await axios.post(
        "https://spotify-backend-gn7z.onrender.com/api/user/login",
        {
          email,
          password,
        },
      );

      if (response.data.success) {
        // 🟢 ૧. લોગીન સક્સેસ!
        toast.success(response.data.message);

        // 🟢 ૨. બ્રાઉઝરમાં સિક્યોરિટી ટિકિટ (Token) સેવ કરો
        localStorage.setItem("token", response.data.token);

        // 🟢 ૩. Context માં ડેટા સેટ કરો (અહી અત્યારે ખાલી નામ છે, તું ધારે તો બેકએન્ડમાંથી નામ મંગાવી શકે)
        setIsLoggedIn(true);
        setUserData({ name: email.split("@")[0] }); // ઈમેલનો આગળનો ભાગ નામ તરીકે વાપરો

        // 🟢 ૪. હોમ પેજ પર મોકલો
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      // 🔴 જો પાસવર્ડ ખોટો હોય તો બેકએન્ડ અહીથી એરર મોકલશે
      toast.error(error.response?.data?.message || "Login failed!");
    }
  };

  const socialBtnStyle =
    "w-full flex items-center justify-center gap-4 border border-[#535353] text-white font-bold py-3 rounded-full hover:border-white transition cursor-pointer relative bg-transparent hover:bg-[#121212]";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1f1f1f] to-black flex flex-col items-center py-10">
      <div className="w-full flex justify-center mb-6">
        <img
          onClick={() => navigate("/")}
          src={assets.spotify_logo}
          className="w-24 cursor-pointer invert hover:scale-105 transition"
          alt="Spotify"
        />
      </div>

      <div className="bg-black w-full max-w-[734px] rounded-lg flex flex-col items-center px-4">
        <h1 className="text-[40px] md:text-[56px] font-bold text-white mb-10 tracking-tighter text-center leading-tight">
          Welcome back
        </h1>

        <div className="w-full max-w-[324px] flex flex-col gap-3">
          <div className="flex flex-col gap-2 w-full">
            <label className="text-white font-bold text-sm">
              Email or username
            </label>
            <input
              type="email"
              value={email} // 🚀 State સાથે જોડ્યું
              onChange={(e) => setEmail(e.target.value)} // 🚀 જે લખે તે સેવ થાય
              placeholder="Email or username"
              className="p-3 rounded-[4px] bg-[#121212] border border-[#727272] focus:border-white outline-none text-white transition hover:border-white"
            />
          </div>

          <div className="flex flex-col gap-2 w-full mt-2">
            <label className="text-white font-bold text-sm">Password</label>
            <input
              type="password"
              value={password} // 🚀 State સાથે જોડ્યું
              onChange={(e) => setPassword(e.target.value)} // 🚀 જે લખે તે સેવ થાય
              placeholder="Password"
              className="p-3 rounded-[4px] bg-[#121212] border border-[#727272] focus:border-white outline-none text-white transition hover:border-white"
            />
          </div>

          <button
            onClick={handleLogin}
            className="bg-[#1ed760] text-black font-bold py-3.5 rounded-full mt-4 hover:scale-105 hover:bg-[#1fdf64] transition w-full text-[15px] tracking-wide uppercase"
          >
            Log In
          </button>

          <p className="text-white/80 underline text-sm text-center mt-2 cursor-pointer hover:text-[#1ed760]">
            Forgot your password?
          </p>

          <div className="w-full h-[1px] bg-[#292929] my-6 relative">
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-4 text-white text-xs font-bold tracking-widest uppercase">
              or
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <button className={socialBtnStyle}>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                className="w-5 absolute left-8"
                alt=""
              />
              Continue with Google
            </button>
            <button className={socialBtnStyle}>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg"
                className="w-5 absolute left-8"
                alt=""
              />
              Continue with Facebook
            </button>
            <button className={socialBtnStyle}>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/31/Apple_logo_white.svg"
                className="w-5 absolute left-8"
                alt=""
              />
              Continue with Apple
            </button>
          </div>

          <div className="w-full h-[1px] bg-[#292929] my-8"></div>

          <p className="text-center text-zinc-400 text-[15px]">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-white underline cursor-pointer hover:text-[#1ed760] font-bold"
            >
              Sign up for Spotify
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
