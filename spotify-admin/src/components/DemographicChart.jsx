import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#0088FE", "#FF8042"];

// 🚀 અહી આપણે AdminDashboard માંથી ડેટા મેળવીશું
const DemographicChart = ({ malePlays = 0, femalePlays = 0 }) => {
  // ટકાવારી (Percentage) ગણવાનું લોજિક
  const total = malePlays + femalePlays;
  const malePercent = total > 0 ? Math.round((malePlays / total) * 100) : 0;
  const femalePercent = total > 0 ? Math.round((femalePlays / total) * 100) : 0;

  // ગ્રાફ માટે ડેટા
  const data = [
    { name: "Male", value: malePlays },
    { name: "Female", value: femalePlays },
  ];

  return (
    <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 h-full">
      <h2 className="font-bold mb-4">Demographic Overview (Gender)</h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: "10px",
                border: "none",
                boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* 🚀 નીચેની ટકાવારી પણ હવે લાઈવ થઈ ગઈ! */}
      <div className="flex justify-around text-xs font-bold mt-4">
        <p className="text-blue-500">Male {malePercent}%</p>
        <p className="text-orange-500">Female {femalePercent}%</p>
      </div>
    </div>
  );
};

export default DemographicChart;
