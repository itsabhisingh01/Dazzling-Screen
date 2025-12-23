"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";
import BookingCalendar from "../globalComponents/BookingCalendar";
import { useBooking } from "@/context/BookingContext";

export default function SelectCityAndDateScreen({ onContinue }) {
  const { booking, setBooking } = useBooking();
  const [showCalendar, setShowCalendar] = useState(false);
  const [peopleCount, setPeopleCount] = useState(47);

  const cities = [
    { id: 1, name: "Pitampura, Delhi" },
    { id: 2, name: "Noida Sector-144" },
  ];

  const dates = [
    { label: "Today", offset: 0, sub: "Thu" },
    { label: "Tomorrow", offset: 1, sub: "Fri" },
    { label: "Sat", offset: 2, sub: "Weekend" },
    { label: "Sun", offset: 3, sub: "Weekend" },
  ];

  /* ------------------ UI EFFECT ------------------ */
  useEffect(() => {
    const interval = setInterval(() => {
      setPeopleCount((p) => (p >= 80 ? 45 : p + 1));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  /* ------------------ HANDLERS ------------------ */
  function handleCitySelect(city) {
    setBooking((prev) => ({ ...prev, location: city }));
  }

  function handleQuickDateSelect(offset) {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    setBooking((prev) => ({ ...prev, date }));
    setShowCalendar(false);
  }

  function handleCalendarSelect(date) {
    setBooking((prev) => ({ ...prev, date }));
    setShowCalendar(false);
  }

  const canContinue = booking.location && booking.date;

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <Image
        src="/LocationTheatre.png"
        alt="Theatre Background"
        fill
        priority
        className="object-center"
      />

      <section className="relative w-full max-w-5xl bg-black/80 rounded-3xl py-10 px-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-2">Select Your City</h1>
        <p className="text-gray-300 mb-8">
          Choose your location to find nearby private theatres
        </p>
        <p className="text-white mb-8">
          Advance amount will be fully refunded if you cancel the booking before
          72 hours
        </p>

        {/* Location Slider */}
        {/* Location Slider */}
<div className="relative w-full max-w-md mx-auto mb-8">
  <div className="relative h-14 rounded-2xl backdrop-blur-md bg-white/10 overflow-hidden">

    {/* Sliding Indicator */}
    <div
      className="absolute top-1 left-1 h-[calc(100%-8px)] w-[calc(50%-8px)]
             bg-yellow-300 rounded-2xl transition-transform duration-300 ease-out"      style={{
        transform:
          booking.location?.id === cities[1].id
            ? "translateX(calc(100% + 8px))"
            : "translateX(0%)",
      }}
    />

    {/* Buttons */}
    <div className="relative z-10 flex h-full">
      {cities.map((city) => {
        const isSelected = booking.location?.id === city.id;

        return (
          <button
            key={city.id}
            onClick={() => handleCitySelect(city)}
            className={`flex-1 flex items-center cursor-pointer justify-center gap-2 text-sm font-semibold px-4 transition-colors
              ${
                isSelected
                  ? "text-black"
                  : "text-white/80 hover:text-yellow-200"
              }`}
          >
            <MapPin size={16} />
            {city.name}
          </button>
        );
      })}
    </div>
  </div>
</div>


        {/* Dates */}
        <div className="grid grid-cols-5 gap-4 mt-6">
          {dates.map((d, i) => {
            const date = new Date();
            date.setDate(date.getDate() + d.offset);
            const isSelected =
              booking.date &&
              date.toDateString() === booking.date.toDateString();

            return (
              <div
                key={i}
                onClick={() => handleQuickDateSelect(d.offset)}
                className={`border border-yellow-300/40 rounded-xl p-7 cursor-pointer transition-all
                  ${
                    isSelected
                      ? "bg-yellow-300 text-black"
                      : "hover:bg-yellow-300/10 text-white"
                  }`}
              >
                <p className="text-xs">{d.label}</p>
                <p className="text-lg font-bold">
                  {date.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </p>
                <p className="text-xs">{d.sub}</p>
              </div>
            );
          })}

          {/* More Dates */}
          <button
            onClick={() => setShowCalendar(true)}
            className={`border border-yellow-300/40 cursor-pointer rounded-xl p-7 transition-all
              ${
                showCalendar
                  ? "bg-yellow-300 text-black"
                  : "hover:bg-yellow-300/10 text-white"
              }`}
          >
            <p className="text-xs">More</p>
            <p className="text-lg font-bold">Choose</p>
            <p className="text-xs">Date</p>
          </button>
        </div>

        {/* Calendar */}
        {showCalendar && (
          <div className="mt-6 flex justify-center">
            <BookingCalendar
              onSelect={handleCalendarSelect}
              onClose={() => setShowCalendar(false)}
            />
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-between items-center mt-8 text-white">
          <p className="text-sm">
            {peopleCount} people are checking availability right now
          </p>

          <button
            onClick={onContinue}
            disabled={!canContinue}
            className={`px-6 py-2 rounded-full cursor-pointer flex items-center gap-2 font-semibold transition-all
              ${
                canContinue
                  ? "bg-yellow-400 text-black hover:bg-yellow-300"
                  : "border border-yellow-400 text-yellow-400 cursor-not-allowed"
              }`}
          >
            Continue <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
