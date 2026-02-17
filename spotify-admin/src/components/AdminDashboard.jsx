import React, { useState, useEffect } from "react";
import axios from "axios";
import { url } from "../App";
import StatCard from "./StatCard";
import EngagementChart from "./EngagementChart";
import DemographicChart from "./DemographicChart";

const AdminDashboard = () => {
  const [songsData, setSongsData] = useState([]);
  const [graphData, setGraphData] = useState([]);
  const [totalPlays, setTotalPlays] = useState(0);

  // 🚀 NEW: સ્ત્રી અને પુરુષના આંકડા માટે નવા સ્ટેટ
  const [malePlays, setMalePlays] = useState(0);
  const [femalePlays, setFemalePlays] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get(`${url}/api/song/list`);
        if (response.data.success) {
          const songs = response.data.songs;
          setSongsData(songs);

          const dayCounts = {
            Mon: 0,
            Tue: 0,
            Wed: 0,
            Thu: 0,
            Fri: 0,
            Sat: 0,
            Sun: 0,
          };

          let tMale = 0;
          let tFemale = 0;

          songs.forEach((song) => {
            // 1️⃣ આજના દિવસનો ગ્રાફ અપડેટ કરવા
            if (song.playHistory && song.playHistory.length > 0) {
              song.playHistory.forEach((dateString) => {
                const date = new Date(dateString);
                const dayName = date.toLocaleDateString("en-US", {
                  weekday: "short",
                });
                if (dayCounts[dayName] !== undefined) {
                  dayCounts[dayName] += 1;
                }
              });
            }

            // 2️⃣ 🚀 સ્ત્રી/પુરુષ ના આંકડા ગણવા
            tMale += song.malePlays || 0;
            tFemale += song.femalePlays || 0;
          });

          const dynamicGraph = [
            { name: "Mon", streams: dayCounts["Mon"] },
            { name: "Tue", streams: dayCounts["Tue"] },
            { name: "Wed", streams: dayCounts["Wed"] },
            { name: "Thu", streams: dayCounts["Thu"] },
            { name: "Fri", streams: dayCounts["Fri"] },
            { name: "Sat", streams: dayCounts["Sat"] },
            { name: "Sun", streams: dayCounts["Sun"] },
          ];

          setGraphData(dynamicGraph);

          // સ્ટેટ અપડેટ કર્યા
          setMalePlays(tMale);
          setFemalePlays(tFemale);

          const total = songs.reduce((sum, song) => sum + (song.plays || 0), 0);
          setTotalPlays(total);
        }
      } catch (error) {
        console.log("Fetch Error:", error);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <div className="p-8 bg-[#f8f9fa] min-h-screen text-black font-sans text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard
          title="Total Streams"
          value={totalPlays.toString()}
          percentage="Live 🔴"
          bgColor="bg-blue-100 text-blue-900"
        />
        <StatCard
          title="Total Listeners"
          value="1,245"
          percentage="+2.4%"
          bgColor="bg-orange-100 text-orange-900"
        />
        <StatCard
          title="Weekly Growth"
          value="+12%"
          percentage="Trending ↗"
          bgColor="bg-pink-100 text-pink-900"
        />
        <StatCard
          title="Songs Count"
          value={songsData.length.toString()}
          percentage="Active"
          bgColor="bg-green-100 text-green-900"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 min-h-[400px]">
          <h2 className="text-2xl font-black mb-8 text-left">
            Engagement overview (Daily Streams)
          </h2>
          <EngagementChart data={graphData} />
        </div>

        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-8 text-left">Top 3 Favorites</h2>
          <div className="flex flex-col gap-6">
            {songsData && songsData.length > 0 ? (
              [...songsData]
                .sort((a, b) => (b.plays || 0) - (a.plays || 0))
                .slice(0, 3)
                .map((song, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4 text-left">
                      <img
                        src={song.image}
                        className="w-12 h-12 rounded-lg object-cover"
                        alt=""
                      />
                      <div className="text-left">
                        <p className="font-bold text-sm leading-tight">
                          {song.name ? song.name : "New Song"}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {song.album
                            ? typeof song.album === "object"
                              ? song.album.name
                              : song.album
                            : "Single"}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-green-500">
                        {song.plays || 0}
                      </p>
                      <p className="text-[10px] text-zinc-400">Plays</p>
                    </div>
                  </div>
                ))
            ) : (
              <p className="text-sm text-gray-400 italic">No songs found.</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-8">
        {/* 🚀 અહી આપણે ગ્રાફને ડેટા મોકલીએ છીએ! */}
        <DemographicChart malePlays={malePlays} femalePlays={femalePlays} />
      </div>
    </div>
  );
};

export default AdminDashboard;
