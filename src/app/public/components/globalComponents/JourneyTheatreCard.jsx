"use client";

import Image from "next/image";
import { Play, Users, Utensils, Gift } from "lucide-react";

export default function TheatreCard({
  theatreId, // ✅ REQUIRED
  title,
  description,
  buttonType, // "Continue" | "Check Availability"
  img,
  capacity,
  price,
  slots = [],
  availableSlots,
  selectedBooking, // { theatreId, slotIndex } | null
  onSlotSelect, // function
}) {
  // ✅ Is this card the one that has the selected slot?
  const isThisCardSelected =
    selectedBooking && selectedBooking.theatreId === theatreId;

  return (
    <article className="bg-white rounded-3xl overflow-hidden border w-auto border-gray-200 shadow-xl group">
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <button
          className="absolute bottom-6 left-1/2 -translate-x-1/2
          flex items-center gap-2
          text-white font-medium
          rounded-full px-5 py-2 cursor-pointer
          border-2 border-yellow-400
          backdrop-blur bg-yellow-400/20
          shadow-lg shadow-yellow-300/40
          hover:bg-yellow-400 hover:text-black
          transition-all duration-300"
        >
          <Play size={18} />
          Watch Video
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-cinzel text-xl font-bold text-gray-900">
          {title}
        </h3>

        {/* Features */}
        <div className="flex items-center gap-6 text-sm mb-">
          <div className="flex items-center gap-2 text-gray-600">
            <Users size={18} />
            <span>Up to {capacity}</span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <Utensils size={18} />
            <span>Food</span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <Gift size={18} />
            <span>Decoration (₹700)</span>
          </div>
        </div>

        {/* AVAILABLE SLOTS */}
        <p className="text-sm font-semibold text-gray-600 py-2">
          {availableSlots}
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          {slots.map((slot, index) => {
            const isSelected =
              isThisCardSelected && selectedBooking.slotIndex === index;

            return (
              <div
                key={index}
                onClick={() => onSlotSelect(index)}
                className={`px-3 py-1 rounded-full text-sm border cursor-pointer transition-all
                  ${
                    isSelected
                      ? "bg-yellow-300 border-yellow-400 text-black font-semibold"
                      : slot.special
                      ? "bg-yellow-200 border-yellow-400 text-yellow-900 font-semibold"
                      : "bg-gray-100 border-gray-300 text-gray-700"
                  }`}
              >
                {slot.time}
                {slot.special && (
                  <span className="ml-2 text-xs font-bold">
                    ₹{slot.specialPrice} less
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Pricing & Continue */}
        <div className="flex items-center justify-between pt-1 border-t border-gray-200">
          <div>
            <div className="text-2xl font-bold text-gray-900">{price}</div>
            <div className="text-xs text-gray-500">
              For up to {capacity} people
            </div>
            <p className="text-xs text-gray-500">(+300 per extra person)</p>
          </div>

          {/* ✅ Two buttons "Continue" and "Check Availability" button logic ONLY */}
          <div>
            {buttonType == "Continue" && (
              <button
                disabled={!isThisCardSelected}
                className={`px-6 py-3 rounded-full font-bold text-sm transition-all
              ${
                isThisCardSelected
                  ? "bg-yellow-300 text-black cursor-pointer hover:shadow-lg hover:shadow-yellow-300/50"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
              >
                Continue →
              </button>
            )}

            {buttonType == "Check Availability" && (
              <button
                className="px-6 py-3 rounded-full font-bold text-sm transition-all bg-yellow-300 text-black 
              cursor-pointer hover:shadow-lg hover:shadow-yellow-300/50"
              >
                Check Availability
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
