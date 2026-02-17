import React, { useState, useRef } from "react";
import axios from "axios";
import { assets } from "../assets/assets";
import { url } from "../App";
import { toast } from "react-toastify";

const AddAlbum = () => {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [colour, setColour] = useState("#1db954"); // ડિફોલ્ટ Spotify ગ્રીન કલર
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0); // 🟢 NEW: પ્રોગ્રેસ ટ્રેકર
  const [showToast, setShowToast] = useState(false);

  const imageInputRef = useRef();

  // ડ્રેગ એન્ડ ડ્રોપ માટે
  const handleImage = (file) => {
    if (!file) return;
    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleImage(file);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!image) {
      toast.error("Please upload an album cover image.");
      return;
    }

    setLoading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("desc", desc);
      formData.append("image", image);
      formData.append("bgColour", colour);

      // ✅ NEW: લાઈવ પ્રોગ્રેસ ટ્રેકિંગ સાથે Axios
      const response = await axios.post(`${url}/api/album/add`, formData, {
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );
          setUploadProgress(percentCompleted);
        },
      });

      if (response.data.success) {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);

        // ફોર્મ રીસેટ
        setName("");
        setDesc("");
        setImage(null);
        setImagePreview(null);
        setColour("#1db954");
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      toast.error("Error occurred while adding album!");
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="relative w-full max-w-3xl p-4 sm:p-8 text-black">
      {/* 🟢 PREMIUM LOADING OVERLAY */}
      {loading && (
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl z-50">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 font-bold text-xl text-gray-800">
            Creating Album... {uploadProgress}%
          </p>
          <div className="w-64 h-3 bg-gray-200 rounded-full mt-3 overflow-hidden shadow-inner">
            <div
              className="h-full bg-green-500 transition-all duration-300 ease-out"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* 🟢 SUCCESS TOAST */}
      {showToast && (
        <div className="absolute top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce z-50 font-bold">
          Album Added Successfully 💿
        </div>
      )}

      <h1 className="text-3xl font-black mb-8 text-gray-800">Add New Album</h1>

      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col gap-8 relative z-10"
      >
        {/* Upload Image (Drag & Drop) */}
        <div className="flex flex-col gap-3">
          <p className="font-semibold text-gray-600">
            Upload Album Cover <span className="text-red-500">*</span>
          </p>
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => imageInputRef.current.click()}
            className="w-40 h-40 bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition overflow-hidden shadow-sm"
          >
            {imagePreview ? (
              <img
                src={imagePreview}
                className="w-full h-full object-cover"
                alt="Preview"
              />
            ) : (
              <>
                <img
                  src={assets.upload_area}
                  className="w-12 h-12 opacity-50 mb-2"
                  alt="Upload"
                />
                <span className="text-xs text-gray-500 font-medium">
                  Click or Drag Image
                </span>
              </>
            )}
          </div>
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => handleImage(e.target.files[0])}
          />
        </div>

        {/* Inputs Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-600">Album Name</label>
            <input
              type="text"
              placeholder="E.g. Top 50 Global"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="bg-white border border-gray-300 rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none shadow-sm transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-semibold text-gray-600">Theme Colour</label>
            <div className="flex items-center gap-4 bg-white border border-gray-300 rounded-lg px-4 py-2 shadow-sm">
              <input
                type="color"
                value={colour}
                onChange={(e) => setColour(e.target.value)}
                className="w-10 h-10 rounded cursor-pointer border-none bg-transparent"
              />
              <span className="text-sm font-mono text-gray-500 font-bold uppercase">
                {colour}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-600">
            Album Description
          </label>
          <textarea
            placeholder="Describe the mood or genre of this album..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
            rows="3"
            className="bg-white border border-gray-300 rounded-lg px-4 py-3 text-black focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none shadow-sm transition-all resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 hover:bg-green-600 text-white font-bold px-12 py-3 rounded-full transition shadow-md w-full sm:w-auto self-start"
        >
          {loading ? "Adding Album..." : "Add Album"}
        </button>
      </form>
    </div>
  );
};

export default AddAlbum;
