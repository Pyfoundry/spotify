import React from "react";

const StatCard = ({ title, value, percentage, bgColor }) => {
  return (
    <div
      className={`${bgColor} p-6 rounded-2xl shadow-sm border border-black/5 flex flex-col gap-2 transition-transform hover:scale-105`}
    >
      <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest">
        {title}
      </p>
      <h2 className="text-3xl font-black">
        {/* ✅ જો value ભૂલથી ઓબ્જેક્ટ હોય તો તે એપને ક્રેશ નહીં કરે */}
        {typeof value === "object" ? "0" : value}
      </h2>
      <p className="text-[11px] font-bold text-green-700 bg-white/40 w-fit px-2 py-0.5 rounded-full">
        {percentage} ↗
      </p>
    </div>
  );
};

export default StatCard;
