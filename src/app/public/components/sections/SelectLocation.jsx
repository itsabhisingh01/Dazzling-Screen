"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";
import BookingCalendar from "../globalComponents/BookingCalendar";

export default function SelectCityAndDateScreen() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);

  const cities = [
    { id: 1, name: "Pitampura, Delhi", selected: true },
    { id: 2, name: "Noida Sector-144", selected: false },
  ];

  const dates = [
    { label: "Today", day: "Dec 12", sub: "Thu" },
    { label: "Tomorrow", day: "Dec 13", sub: "Fri" },
    { label: "Sat", day: "Dec 14", sub: "Weekend" },
    { label: "Sun", day: "Dec 15", sub: "Weekend" },
  ];

  // handle date buttons
   function handleDateCard(dateObj) {
    setSelectedDate(dateObj);
    setShowCalendar(false); // hide calendar if open
  }

  // handle more dates button
  function handleMoreDates() {
    setShowCalendar(true); // show calendar
    setSelectedDate(null); // clear previous selection
  }

  // handle calendar date selection
  function handleCalendarSelect(dateValue) {
    setSelectedDate({ label: "Custom", value: dateValue });
    setShowCalendar(false); // close calendar
  }

  // handle calendar close logic
  const handleCloseCalendar = () => {
  setShowCalendar(false);
};

  return (
    <div 
    onClose={handleCloseCalendar}
    className="relative w-full  min-h-screen flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm">
      <Image
        src="/LocationTheatre.png"
        alt="Theatre Background"
        fill
        priority
        className="object-center brightness-100"
      />

      <section className="relative w-full flex items-center justify-center py-10 bg-black/80 rounded-3xl mx-auto max-w-5xl mt-10">
        <div className="w-full px-6 text-center">
          {/* Heading */}
          <h1 className="text-4xl font-bold text-white mb-2">Select Your City</h1>
          <p className="text-gray-300 mb-6">
            Choose your location to find nearby private theatres
          </p>

          <p className="text-gray-400 text-sm mb-8">
            Advance amount will be fully refunded if you cancel before 72 hours
          </p>

          {/* City Buttons */}
          <div className="flex justify-center w-1/2 bg-blured py-1 rounded-2xl gap-4 mx-auto mb-8 flex-wrap">
            {cities.map((c) => (
              <button
                key={c.id}
                className={`px-6 py-3 rounded-xl flex items-center gap-2 text-sm font-medium transition-all ${
                  c.selected
                    ? "bg-yellow-300 text-black shadow-md"
                    : "bg-white/10 text-white border border-white/30"
                }`}
              >
                <MapPin size={18} />
                {c.name}
              </button>
            ))}
          </div>

          {/* Dates Row */}
         <div className="grid grid-cols-5 gap-4 mt-6">

            {dates.map((d, i) => (
              <div
                key={i}
                onClick={() => handleDateCard(d)}
                className={`border border-yellow-300/40 rounded-xl p-7 text-center cursor-pointer transition-all
                  ${selectedDate?.label === d.label ? "bg-yellow-300 text-black" : "hover:bg-yellow-300/10"}`}
              >
                <p className="text-xs">{d.label}</p>
                <p className="text-lg font-bold">{d.day}</p>
                <p className="text-xs">{d.sub}</p>
              </div>
            ))}


            {/* More Date Button */}
            <button
              onClick={handleMoreDates}
              className={`border border-yellow-300/40 rounded-xl p-7 text-center cursor-pointer transition-all
                ${showCalendar || selectedDate?.label === "Custom" ? "bg-yellow-300 text-black" : "hover:bg-yellow-300/10"}
              `}
            >
              <p className="text-xs">More</p>
              <p className="text-lg font-bold">Choose</p>
              <p className="text-xs">Date</p>
            </button>
          </div>

          {/* Calendar pop up */}
           {showCalendar && (
            <div className="mt-6 flex justify-center">
              <BookingCalendar onSelect={handleCalendarSelect} onClose={handleCloseCalendar} />
            </div>
          )}

          {/* Continue Button */}
          <div className="flex justify-between mt-6 text-white">
            <p>47 people are checking availability right now</p>

            <button
              disabled={!selectedDate}
              className={`
                px-6 py-2 rounded-full flex items-center gap-2 font-semibold transition-all
                ${
                  selectedDate
                    ? "bg-yellow-400 text-black cursor-pointer hover:bg-yellow-300"
                    : "bg-transparent text-yellow-400 cursor-not-allowed border border-yellow-400"
                }
              `}
            >
              Continue
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
