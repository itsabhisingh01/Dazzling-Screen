"use client";

import Image from "next/image";

export default function OccasionCard({ label, icon, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full bg-white border cursor-pointer rounded-xl p-6 flex flex-col items-center gap-4
        transition-all 
        ${selected ? "border-yellow-400 shadow-md" : "border-gray-300 hover:shadow-sm"}
      `}
    >
      <div className="w-10 h-10 relative">
        <Image src={icon} alt={label} fill className="object-contain" />
      </div>

      <p className="font-medium font-inter text-gray-800 text-sm">{label}</p>
    </button>
  );
}
