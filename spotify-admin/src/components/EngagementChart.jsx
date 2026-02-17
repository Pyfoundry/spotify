import React from "react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from "recharts";

// ✅ 1. અહીં આપણે { data } props લીધો છે, જે AdminDashboard માંથી લાઈવ આવશે
const EngagementChart = ({ data }) => {
  // 2. જો ડેટાબેઝ ખાલી હોય તો આ 0 વાળો ગ્રાફ દેખાશે
  const defaultData = [{ name: "No Data", streams: 0 }];

  // 3. જો ડેશબોર્ડમાંથી સાચો ડેટા આવે, તો તે બતાવો, નહીંતર ખાલી ગ્રાફ
  const chartData = data && data.length > 0 ? data : defaultData;

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        {/* ✅ 4. અહી જૂના ડમી 'data' ની જગ્યાએ નવો લાઈવ 'chartData' મૂક્યો છે */}
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            {/* 🟢 Spotify Green Gradient */}
            <linearGradient id="colorStreams" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1db954" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#1db954" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="name"
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            cursor={{
              stroke: "#1db954",
              strokeWidth: 1,
              strokeDasharray: "3 3",
            }}
            contentStyle={{
              borderRadius: "10px",
              border: "none",
              boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
            }}
          />
          <Area
            type="monotone"
            dataKey="streams"
            stroke="#1db954" // 🟢 Spotify Green Color
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorStreams)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EngagementChart;
