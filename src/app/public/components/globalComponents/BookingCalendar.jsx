"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function BookingCalendar({ onSelect, onClose }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const monthName = currentMonth.toLocaleString("default", { month: "long" });

  const startOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDay = startOfMonth.getDay();

  const days = [];
  for (let i = 0; i < startDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  function handleDateClick(day) {
    if (!day) return;
    const selectedDate = new Date(year, month, day);
    onSelect(selectedDate);
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-black border-[0.5] opacity-0 animate-fadeUp delay-500 border-yellow-200 rounded-2xl w-[380px] shadow-xl p-5 py-8">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-2 cursor-pointer p-2 rounded-full hover:bg-white/10"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="flex items-center justify-between mb-4 text-white">
          <button
            onClick={() => setCurrentMonth(new Date(year, month - 1))}
            className="p-2 rounded-full bg-gray-200 text-black"
          >
            <ChevronLeft size={20} />
          </button>

          <h3 className="font-semibold text-lg">
            {monthName} {year}
          </h3>

          <button
            onClick={() => setCurrentMonth(new Date(year, month + 1))}
            className="p-2 rounded-full bg-gray-200 text-black"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 text-center text-sm text-yellow-400 mb-3">
          {["S", "M", "T", "W", "T", "F", "S"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-7 gap-2 text-center">
          {days.map((day, idx) => (
            <div
              key={idx}
              onClick={() => handleDateClick(day)}
              className={`p-2 rounded-lg text-sm transition-all
                ${
                  day
                    ? "cursor-pointer text-white hover:bg-yellow-300 hover:text-black"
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
