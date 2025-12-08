"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function CalendarModal({ onClose }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthName = currentMonth.toLocaleString("default", { month: "long" });
  const year = currentMonth.getFullYear();

  const startOfMonth = new Date(year, currentMonth.getMonth(), 1);
  const daysInMonth = new Date(year, currentMonth.getMonth() + 1, 0).getDate();
  const startDay = startOfMonth.getDay();

  const days = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const prevMonth = () => {
    setCurrentMonth(new Date(year, currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(year, currentMonth.getMonth() + 1));
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl w-[380px] shadow-xl p-6 relative">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 bg-black/10 rounded-full"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevMonth} className="p-2 bg-gray-200 rounded-full">
            <ChevronLeft size={20} />
          </button>

          <h3 className="font-semibold text-lg">
            {monthName} {year}
          </h3>

          <button onClick={nextMonth} className="p-2 bg-gray-200 rounded-full">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Day Labels */}
        <div className="grid grid-cols-7 text-center text-sm text-gray-600 mb-3">
          {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2 text-center">
          {days.map((day, idx) => (
            <div
              key={idx}
              className={`p-2 rounded-lg text-sm ${
                day
                  ? "cursor-pointer hover:bg-yellow-300 hover:text-black transition-all"
                  : ""
              }`}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
