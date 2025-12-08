"use client";

import { useState } from "react";
import Image from "next/image";
import CitySelector from "./CitySelector";
import DateSelector from "./DateSelector";
import ChooseDateModal from "./ChooseDateModal";

export default function SelectCitySection() {
  const [openCalendar, setOpenCalendar] = useState(false);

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
    <section className="relative w-full h-[650px] flex items-center justify-center">
      
      {/* Background Image */}
      <Image
        src="/images/theatre-banner.jpg"
        alt="Select theatre"
        fill
        className="object-cover brightness-50"
      />

      {/* Main Card */}
      <div className="relative z-10 bg-black/70 backdrop-blur-xl p-10 rounded-[30px] w-[90%] max-w-4xl">
        
        {/* Heading */}
        <h2 className="text-white text-4xl font-semibold text-center mb-2">
          Select Your City
        </h2>
        <p className="text-gray-300 text-center">
          Choose your location to find nearby private theatres
        </p>
        <p className="text-gray-400 text-center mt-2 mb-6 text-sm">
          Advance amount will be fully refunded if you cancel the booking before 72 hours
        </p>

        <CitySelector cities={cities} />

        {/* Date Selector */}
        <DateSelector
          dates={dates}
          onOpenCalendar={() => setOpenCalendar(true)}
        />
      </div>

      {/* Calendar Modal */}
      {openCalendar && (
        <ChooseDateModal onClose={() => setOpenCalendar(false)} />
      )}
    </section>
  );
}
