"use client";
import Image from "next/image";

import { MapPin, Calendar as CalendarIcon } from "lucide-react";

export default function SelectCityAndDateScreen() {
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

  return (
    <div>
      <Image
        src="/Theater_1.png" // or external URL
        alt="Theatre Background"
        fill
        priority
        className="object-cover object-center -z-10"
      />

      {/* Black overlay (optional, for darkening the image) */}
      {/* <div className="absolute inset-0 bg-black/40 -z-10" /> */}
    <section className=" relative w-full flex items-center justify-center py-20 bg-black/90 backdrop-blur-none rounded-3xl mx-auto max-w-5xl mt-10">
      {/* Background Image */}
      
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
        <div className="flex justify-center w-1/2 items-center bg-blured py-1 rounded-2xl gap-4 mx-auto mb-8 flex-wrap">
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
          {/* Date Boxes */}
          {dates.map((d, i) => (
            <div
              key={i}
              className="border border-yellow-300/40 rounded-xl p-4 text-center cursor-pointer hover:bg-yellow-300/10 transition-all"
            >
              <p className="text-xs text-gray-300">{d.label}</p>
              <p className="text-lg text-white font-bold">{d.day}</p>
              <p className="text-xs text-gray-400">{d.sub}</p>
            </div>
          ))}

          {/* Choose Date Button */}
          <button
            // onClick={onChooseDate}
            className="bg-yellow-300 text-black rounded-xl flex flex-col items-center justify-center p-4 font-semibold shadow hover:shadow-lg transition-all"
          >
            <CalendarIcon size={20} className="mb-1" />
            <span className="text-sm">More</span>
            <span className="text-lg font-bold">Choose</span>
            <span className="text-xs">Date</span>
          </button>
        </div>
      </div>
    </section>
    </div>
  );
}
