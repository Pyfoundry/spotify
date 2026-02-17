import React, { useState, useEffect, useContext } from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { PlayerContext } from "../context/PlayerContext";
import axios from "axios";
import { toast } from "react-toastify";

const Signup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showError, setShowError] = useState(false);

  // 🚀 અહી આપણે setIsLoggedIn ઉમેર્યું જેથી એપને ખબર પડે કે તું અંદર આવી ગઈ છે!
  const { setUser, setIsLoggedIn } = useContext(PlayerContext);

  // 🚀 ડબલ ક્લિક રોકવા માટેનું નવું State
  const [isLoading, setIsLoading] = useState(false);

  // Form Data State
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    day: "",
    month: "",
    year: "",
    gender: "",
  });

  const [validations, setValidations] = useState({
    hasLetter: false,
    hasNumSpecial: false,
    hasLength: false,
  });

  useEffect(() => {
    const pwd = formData.password;
    setValidations({
      hasLetter: /[a-zA-Z]/.test(pwd),
      hasNumSpecial: /[0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd),
      hasLength: pwd.length >= 10,
    });
  }, [formData.password]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === "password") setShowError(false);
  };

  const handleNextStep2 = () => {
    if (
      validations.hasLetter &&
      validations.hasNumSpecial &&
      validations.hasLength
    ) {
      setStep(3);
    } else {
      setShowError(true);
    }
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  // 🚀 THE MAGIC: Connect to Backend API
  const submitSignup = async () => {
    if (isLoading) return; // જો પહેલેથી લોડ થતું હોય તો અહીથી જ પાછા ફરો!

    setIsLoading(true); // 🟢 બટનને "Signing up..." મોડમાં મૂકો

    try {
      const dob = `${formData.day} ${formData.month} ${formData.year}`;

      const userData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        dob: dob,
        gender: formData.gender,
      };

      const response = await axios.post(
        "http://localhost:4000/api/user/register",
        userData,
      );

      if (response.data.success) {
        toast.success("Account created successfully! 🎉");

        localStorage.setItem("token", response.data.token);

        // 🚀 હોમ પેજ પર સક્સેસફુલ એન્ટ્રી માટેના ૨ કમાન્ડ
        setUser({ name: formData.name });
        setIsLoggedIn(true); // આનાથી તારું હોમ પેજ 'Login' થયેલું દેખાશે!

        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setIsLoading(false); // 🔴 કામ પતે એટલે બટન પાછું નોર્મલ કરી દો
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col font-sans text-white">
      {/* 🟢 HEADER (Logo) */}
      <div className="w-full py-8 flex justify-center">
        <img
          onClick={() => navigate("/")}
          src={assets.spotify_logo}
          className="w-24 cursor-pointer invert"
          alt="Spotify"
        />
      </div>

      {/* 🟢 MAIN FORM CONTAINER */}
      <div className="flex-1 flex flex-col items-center px-4 max-w-[450px] mx-auto w-full">
        <div className="w-full h-1 bg-[#292929] mb-8 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1ed760] transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          ></div>
        </div>

        {/* --- STEP 1: EMAIL --- */}
        {step === 1 && (
          <div className="w-full flex flex-col gap-5 animate-in fade-in slide-in-from-right duration-300">
            <h1 className="text-[32px] md:text-[40px] font-bold tracking-tighter text-center">
              Sign up to <br /> start listening
            </h1>

            <div className="flex flex-col gap-2">
              <label className="font-bold text-sm">Email address</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                placeholder="name@domain.com"
                className="p-3 rounded-[4px] bg-[#121212] border border-[#727272] focus:border-white outline-none transition"
              />
            </div>

            <p className="text-[#1ed760] underline text-sm cursor-pointer font-medium">
              Use phone number instead.
            </p>

            <button
              onClick={nextStep}
              disabled={!formData.email.includes("@")}
              className="bg-[#1ed760] text-black font-bold py-3.5 rounded-full mt-2 hover:scale-105 transition w-full uppercase disabled:opacity-50"
            >
              Next
            </button>

            <div className="w-full h-[1px] bg-[#292929] my-4 relative">
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#121212] px-4 text-xs font-bold uppercase">
                or
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <button className="social-btn border border-[#727272] py-3 rounded-full font-bold flex items-center justify-center gap-4 hover:border-white">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                  className="w-5"
                  alt=""
                />
                Sign up with Google
              </button>
              <button className="social-btn border border-[#727272] py-3 rounded-full font-bold flex items-center justify-center gap-4 hover:border-white">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg"
                  className="w-5"
                  alt=""
                />
                Sign up with Facebook
              </button>
            </div>

            <div className="h-[1px] bg-[#292929] my-4"></div>
            <p className="text-center text-zinc-400 text-sm">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-white underline cursor-pointer hover:text-[#1ed760]"
              >
                Log in here.
              </span>
            </p>
          </div>
        )}

        {/* --- STEP 2: PASSWORD (VALIDATION LOGIC) --- */}
        {step === 2 && (
          <div className="w-full flex flex-col gap-5 animate-in fade-in slide-in-from-right duration-300">
            <div
              onClick={prevStep}
              className="text-zinc-400 cursor-pointer hover:text-white mb-2 flex items-center gap-1"
            >
              <span className="text-2xl">‹</span> Back
            </div>
            <h1 className="text-2xl font-bold">Create a password</h1>
            <div className="flex flex-col gap-2">
              <label className="font-bold text-sm">Password</label>
              <input
                name="password"
                value={formData.password}
                onChange={handleChange}
                type="password"
                className={`p-3 rounded-[4px] bg-[#121212] border outline-none transition ${showError ? "border-red-500" : "border-[#727272] focus:border-white"}`}
              />
            </div>
            <div className="text-sm font-medium">
              <p className="mb-2 text-white">
                Your password must contain at least
              </p>
              <div
                className={`flex items-center gap-2 mb-1 ${validations.hasLetter ? "text-[#1ed760]" : showError ? "text-red-500" : "text-white"}`}
              >
                {validations.hasLetter ? "✅" : showError ? "❌" : "○"} 1 letter
              </div>
              <div
                className={`flex items-center gap-2 mb-1 ${validations.hasNumSpecial ? "text-[#1ed760]" : showError ? "text-red-500" : "text-white"}`}
              >
                {validations.hasNumSpecial ? "✅" : showError ? "❌" : "○"} 1
                number or special character
              </div>
              <div
                className={`flex items-center gap-2 mb-1 ${validations.hasLength ? "text-[#1ed760]" : showError ? "text-red-500" : "text-white"}`}
              >
                {validations.hasLength ? "✅" : showError ? "❌" : "○"} 10
                characters
              </div>
            </div>
            <button
              onClick={handleNextStep2}
              className="bg-[#1ed760] text-black font-bold py-3.5 rounded-full mt-4 hover:scale-105 transition w-full uppercase"
            >
              Next
            </button>
          </div>
        )}

        {/* --- STEP 3: DETAILS --- */}
        {step === 3 && (
          <div className="w-full flex flex-col gap-5 animate-in fade-in slide-in-from-right duration-300">
            <div
              onClick={prevStep}
              className="text-zinc-400 cursor-pointer hover:text-white mb-2 flex items-center gap-1"
            >
              <span className="text-2xl">‹</span> Back
            </div>
            <h1 className="text-2xl font-bold">Tell us about yourself</h1>
            <div className="flex flex-col gap-2">
              <label className="font-bold text-sm">Name</label>
              <p className="text-xs text-zinc-400">
                This name will appear on your profile
              </p>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                className="p-3 rounded-[4px] bg-[#121212] border border-[#727272] focus:border-white outline-none transition"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-bold text-sm">Date of birth</label>
              <div className="flex gap-4">
                <input
                  name="year"
                  onChange={handleChange}
                  placeholder="yyyy"
                  className="w-[30%] p-3 rounded bg-[#121212] border border-[#727272] text-center"
                />
                <select
                  name="month"
                  onChange={handleChange}
                  className="w-[40%] p-3 rounded bg-[#121212] border border-[#727272]"
                >
                  <option value="">Month</option>
                  <option>January</option>
                  <option>February</option>
                  <option>March</option>
                  <option>April</option>
                  <option>May</option>
                  <option>June</option>
                  <option>July</option>
                  <option>August</option>
                  <option>September</option>
                  <option>October</option>
                  <option>November</option>
                  <option>December</option>
                </select>
                <input
                  name="day"
                  onChange={handleChange}
                  placeholder="dd"
                  className="w-[20%] p-3 rounded bg-[#121212] border border-[#727272] text-center"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-bold text-sm">Gender</label>
              <div className="flex flex-wrap gap-4 text-sm mt-2">
                {[
                  "Man",
                  "Woman",
                  "Non-binary",
                  "Something else",
                  "Prefer not to say",
                ].map((g) => (
                  <label
                    key={g}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="gender"
                      value={g}
                      onChange={handleChange}
                      className="accent-[#1ed760] scale-125"
                    />
                    {g}
                  </label>
                ))}
              </div>
            </div>
            <button
              onClick={nextStep}
              className="bg-[#1ed760] text-black font-bold py-3.5 rounded-full mt-4 hover:scale-105 transition w-full uppercase"
            >
              Next
            </button>
          </div>
        )}

        {/* --- STEP 4: TERMS --- */}
        {step === 4 && (
          <div className="w-full flex flex-col gap-5 animate-in fade-in slide-in-from-right duration-300">
            <div
              onClick={prevStep}
              className="text-zinc-400 cursor-pointer hover:text-white mb-2 flex items-center gap-1"
            >
              <span className="text-2xl">‹</span> Back
            </div>
            <h1 className="text-2xl font-bold">Terms & Conditions</h1>
            <div className="bg-[#2a2a2a] p-4 rounded-md flex gap-3 items-start">
              <input
                type="checkbox"
                className="mt-1 accent-[#1ed760] scale-125"
              />
              <p className="text-sm">
                I would prefer not to receive marketing messages from Spotify
              </p>
            </div>
            <div className="bg-[#2a2a2a] p-4 rounded-md flex gap-3 items-start">
              <input
                type="checkbox"
                className="mt-1 accent-[#1ed760] scale-125"
              />
              <p className="text-sm">
                Share my registration data with Spotify's content providers for
                marketing purposes.
              </p>
            </div>
            <p className="text-xs text-zinc-400 mt-4">
              By clicking on sign-up, you agree to Spotify's{" "}
              <span className="text-[#1ed760] underline">
                Terms and Conditions of Use
              </span>
              .
            </p>

            {/* 🚀 Loading state વારુ નવું બટન */}
            <button
              onClick={submitSignup}
              disabled={isLoading}
              className={`bg-[#1ed760] text-black font-bold py-3.5 rounded-full mt-4 transition w-full uppercase ${
                isLoading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
              }`}
            >
              {isLoading ? "Signing up..." : "Sign up"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Signup;
