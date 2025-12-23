"use client";

import Image from "next/image";
import { Check } from "lucide-react";

export default function CakeCard({ item, isAdded, onToggle }) {
  return (
    <div className="bg-gray-100 border rounded-xl p-4 shadow-sm">
      <div className="relative w-full h-40 rounded-lg overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
        />
        <span className="absolute top-2 right-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full">
          ₹{item.price}
        </span>
      </div>

      <h4 className="text-md font-bold text-gray-800 mt-3">
        {item.name}
      </h4>
      <p className="text-xs text-gray-500 font-semibold">{item.description}</p>

      <p className="flex items-center justify-center text-xs text-center gap-2 text-gray-500 font-semibold">
        <Check size={12} className="bg-gray-800 text-white rounded-full" />
        <span>{item.weight1}</span>
        <span>{item.weight2}</span>
      </p>

      <button
        onClick={onToggle}
        className={`w-full mt-3 py-2 cursor-pointer rounded-lg text-sm font-semibold transition ${
          isAdded
            ? "bg-yellow-300 text-black"
            : "bg-gray-200 text-gray-700 hover:bg-yellow-200 border border-gray-300 hover:border-yellow-300"
        }`}
      >
        {isAdded ? "✓ Added" : "+ Add"}
      </button>
    </div>
  );
}
