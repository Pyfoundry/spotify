import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { url } from "../App";
import { toast } from "react-toastify";

const ListSong = () => {
  const [data, setData] = useState([]);

  // 🚀 Drag & Drop માટેના જાદુઈ Ref
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  const fetchSongs = async () => {
    try {
      const response = await axios.get(`${url}/api/song/list`);
      if (response.data.success) {
        let songs = response.data.songs;
        songs.sort((a, b) => (a.order || 0) - (b.order || 0));
        setData(songs);
      }
    } catch (error) {
      toast.error("Error fetching songs");
    }
  };

  const removeSong = async (id) => {
    try {
      const response = await axios.post(`${url}/api/song/remove`, { id });
      if (response.data.success) {
        toast.success(response.data.message);
        await fetchSongs();
      }
    } catch (error) {
      toast.error("Error occur");
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  // 🚀 જ્યારે ગીત ખેંચીને મૂકીએ ત્યારે આ ફંક્શન ચાલશે
  const handleSort = () => {
    let _data = [...data];
    const draggedItemContent = _data.splice(dragItem.current, 1)[0];
    _data.splice(dragOverItem.current, 0, draggedItemContent);
    dragItem.current = null;
    dragOverItem.current = null;
    setData(_data);
  };

  const saveOrder = async () => {
    try {
      const orderedIds = data.map((song) => song._id);
      const response = await axios.post(`${url}/api/song/update-order`, {
        orderedIds,
      });
      if (response.data.success) {
        toast.success("Song order saved! Refresh User App to see magic. 🚀");
      } else {
        toast.error("Failed to update order");
      }
    } catch (error) {
      toast.error("API Error while saving order");
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <p className="text-xl font-bold">All Songs List</p>
        <button
          onClick={saveOrder}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-full shadow-lg transition-all active:scale-95"
        >
          💾 Save New Order
        </button>
      </div>

      <div className="flex flex-col gap-3 text-sm">
        <div className="hidden sm:grid grid-cols-[0.5fr_1fr_2fr_1fr_0.5fr] items-center gap-2.5 p-3 border border-gray-300 bg-gray-100 font-bold rounded-md">
          <b>Drag</b>
          <b>Image</b>
          <b>Name</b>
          <b>Album</b>
          <b>Action</b>
        </div>

        {data.map((item, index) => {
          return (
            <div
              key={item._id}
              // 🚀 અહી Drag & Drop નો કોડ લગાવ્યો છે
              draggable
              onDragStart={(e) => (dragItem.current = index)}
              onDragEnter={(e) => (dragOverItem.current = index)}
              onDragEnd={handleSort}
              onDragOver={(e) => e.preventDefault()}
              className="grid grid-cols-[1fr_1fr_1fr] sm:grid-cols-[0.5fr_1fr_2fr_1fr_0.5fr] items-center gap-2.5 p-3 border border-gray-300 rounded-md bg-white hover:shadow-lg transition-all cursor-grab active:cursor-grabbing"
            >
              <div
                className="flex items-center text-gray-400 hover:text-black text-2xl"
                title="Drag to move"
              >
                ⠿ {/* આ ડોટ્સ વાળો આઈકન છે */}
              </div>

              <img
                className="w-12 h-12 rounded object-cover pointer-events-none"
                src={item.image}
                alt=""
              />
              <p className="font-semibold truncate">{item.name}</p>

              {/* 🚀 આલ્બમ ક્રેશ ના થાય તેના માટેનું સેફ્ટી કવચ */}
              <p className="truncate text-gray-500">
                {item.album && typeof item.album === "object"
                  ? item.album.name
                  : item.album || "Single"}
              </p>

              <p
                className="cursor-pointer text-red-500 font-bold hover:underline"
                onClick={() => removeSong(item._id)}
              >
                Delete
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ListSong;
