import React, { useState, useRef, useEffect } from "react";
import { assets } from "../assets/assets";
import axios from "axios";

const AddSong = () => {
  const url = "https://spotify-backend-gn7z.onrender.com"; // backend URL

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [audioFile, setAudioFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [duration, setDuration] = useState(null);

  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0); // ✅ NEW: Progress Tracker
  const [showToast, setShowToast] = useState(false);
  const [albumData, setAlbumData] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    album: "",
    lyrics: "",
  });

  const audioInputRef = useRef();
  const imageInputRef = useRef();
  const videoInputRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAudio = (file) => {
    if (!file) return;
    setAudioFile(file);
    const audio = new Audio(URL.createObjectURL(file));
    audio.addEventListener("loadedmetadata", () => {
      const minutes = Math.floor(audio.duration / 60);
      const seconds = Math.floor(audio.duration % 60);
      setDuration(`${minutes}:${seconds.toString().padStart(2, "0")}`);
    });
  };

  const handleImage = (file) => {
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleVideo = (file) => {
    if (!file) return;
    setVideoFile(file);
  };

  const handleDrop = (e, type) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (type === "audio") handleAudio(file);
    if (type === "image") handleImage(file);
    if (type === "video") handleVideo(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!audioFile || !imageFile) {
      alert("Upload audio and image (Mandatory)");
      return;
    }

    try {
      setLoading(true);
      setUploadProgress(0); // શરૂઆતમાં 0%

      const data = new FormData();
      data.append("name", formData.name);
      data.append("desc", formData.description);
      data.append("album", formData.album);
      data.append("lyrics", formData.lyrics);
      data.append("audio", audioFile);
      data.append("image", imageFile);

      if (videoFile) {
        data.append("video", videoFile);
      }

      // ✅ NEW: Axios Live Progress
      const response = await axios.post(`${url}/api/song/add`, data, {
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

        setFormData({ name: "", description: "", album: "", lyrics: "" });
        setImageFile(null);
        setImagePreview(null);
        setAudioFile(null);
        setVideoFile(null);
        setDuration(null);
      } else {
        alert("Upload failed");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  const loadAlbumData = async () => {
    try {
      const res = await axios.get(`${url}/api/album/list`);
      if (res.data?.success) {
        setAlbumData(res.data.albums);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadAlbumData();
  }, []);

  return (
    <div className="relative w-full max-w-4xl">
      {/* 🟢 PREMIUM LOADING OVERLAY (આખું ફોર્મ બ્લર થઈ જશે) */}
      {loading && (
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl z-50">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 font-bold text-xl text-black">
            Uploading... {uploadProgress}%
          </p>
          <div className="w-64 h-3 bg-gray-300 rounded-full mt-3 overflow-hidden shadow-inner">
            <div
              className="h-full bg-green-500 transition-all duration-300 ease-out"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="text-gray-300 pt-1 pb-6 px-6 relative z-10"
      >
        {showToast && (
          <div className="absolute top-0 right-0 bg-green-500 text-black px-6 py-3 rounded-lg shadow-lg animate-bounce z-50 font-bold">
            Song Uploaded Successfully 🎵
          </div>
        )}

        {/* અગાઉના કલરને મેચ કરવા માટે મેં text-gray-800 રાખ્યું છે */}
        <h1 className="text-3xl font-bold mb-1 text-gray-800">Add New Song</h1>

        {/* UPLOAD SECTION */}
        <div className="flex flex-wrap items-start gap-8 mb-6 mt-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-gray-500 font-semibold">
              Upload Audio *
            </p>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, "audio")}
              onClick={() => audioInputRef.current.click()}
              className="w-40 h-40 bg-[#181818] border border-[#2a2a2a] rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-[#222] transition relative"
            >
              {audioFile ? (
                <div className="flex flex-col items-center">
                  <span className="text-4xl">🎵</span>
                  <p className="text-xs text-green-400 mt-2 px-2 text-center break-all">
                    {audioFile.name.substring(0, 15)}...
                  </p>
                  {duration && (
                    <p className="text-xs text-gray-400 mt-1">{duration}</p>
                  )}
                </div>
              ) : (
                <>
                  <img
                    src={assets.upload_song}
                    className="w-12 h-12 opacity-50 mb-2"
                    alt=""
                  />
                  <span className="text-xs text-gray-400">Select Audio</span>
                </>
              )}
            </div>
            <input
              ref={audioInputRef}
              type="file"
              accept="audio/*"
              hidden
              onChange={(e) => handleAudio(e.target.files[0])}
            />
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm text-gray-500 font-semibold">
              Upload Cover *
            </p>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, "image")}
              onClick={() => imageInputRef.current.click()}
              className="w-40 h-40 bg-[#181818] border border-[#2a2a2a] rounded-2xl flex items-center justify-center cursor-pointer hover:bg-[#222] transition overflow-hidden"
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  className="w-full h-full object-cover"
                  alt=""
                />
              ) : (
                <div className="flex flex-col items-center">
                  <img
                    src={assets.upload_area}
                    className="w-12 h-12 opacity-50 mb-2"
                    alt=""
                  />
                  <span className="text-xs text-gray-400">Select Image</span>
                </div>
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

          <div className="flex flex-col gap-2">
            <p className="text-sm text-gray-500 font-semibold">
              Upload Video (Optional)
            </p>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, "video")}
              onClick={() => videoInputRef.current.click()}
              className={`w-40 h-40 bg-[#181818] border border-dashed ${videoFile ? "border-green-500" : "border-[#2a2a2a]"} rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-[#222] transition`}
            >
              {videoFile ? (
                <div className="flex flex-col items-center">
                  <span className="text-4xl">🎬</span>
                  <p className="text-xs text-green-400 mt-2 text-center px-2">
                    Video Selected
                  </p>
                </div>
              ) : (
                <>
                  <span className="text-4xl opacity-50 mb-2">🎥</span>
                  <span className="text-xs text-gray-400">Select MP4</span>
                </>
              )}
            </div>
            <input
              ref={videoInputRef}
              type="file"
              accept="video/mp4,video/webm"
              hidden
              onChange={(e) => handleVideo(e.target.files[0])}
            />
          </div>
        </div>

        {/* INPUT FIELDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-500 font-semibold">
              Song Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="bg-[#181818] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-green-500 outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-500 font-semibold">
              Description
            </label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="bg-[#181818] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-green-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-500 font-semibold">Album</label>
            <select
              name="album"
              value={formData.album}
              onChange={handleChange}
              className="bg-[#181818] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white cursor-pointer outline-none"
            >
              <option value="">None (Single)</option>
              {albumData.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-500 font-semibold">
              Lyrics
            </label>
            <textarea
              name="lyrics"
              rows="1"
              value={formData.lyrics}
              onChange={handleChange}
              placeholder="Paste lyrics here..."
              className="bg-[#181818] border border-[#2a2a2a] rounded-lg px-4 py-3 text-white focus:ring-1 focus:ring-green-500 outline-none resize-none h-[50px]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 hover:bg-green-400 text-black font-bold px-12 py-3 rounded-full transition flex items-center justify-center gap-2 mt-2 w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Upload Song
        </button>
      </form>
    </div>
  );
};

export default AddSong;
