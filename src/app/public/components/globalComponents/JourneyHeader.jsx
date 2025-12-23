"use client";

import { Calendar, MapPin } from "lucide-react";
import Image from "next/image";
import { useBooking } from "@/context/BookingContext";

export default function JourneyHeader() {
  const { booking } = useBooking();

  const locationLabel = booking.location
    ? booking.location.name
    : "Select location";

  const dateLabel = booking.date
    ? booking.date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Select date";

  return (
    <header className="w-full bg-white border-b border-gray-300 py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
            <Image src="/favicon.ico" width={32} height={32} alt="logo" />
          </div>
          <h1 className="font-cinzel text-black text-xl font-bold">
            Dazzling Screens
          </h1>
        </div>

        {/* Booking Status */}
        <div className="flex items-center gap-4">

          <div className="flex items-center gap-2 bg-yellow-300 text-black px-4 py-2 rounded-full shadow">
            <Calendar size={18} />
            {dateLabel}
          </div>

          <div className="flex items-center gap-2 bg-yellow-300 text-black px-4 py-2 rounded-full shadow">
            <MapPin size={18} />
            {locationLabel}
          </div>
        </div>
      </div>
    </header>
  );
}
