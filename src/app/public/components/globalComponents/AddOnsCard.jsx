"use client";

import Image from "next/image";

export default function AddOnsCard({ title, description, img }) {
  return (
    <div className=" bg-card-bg rounded-2xl p-4 border border-gray-300 shadow-lg transition-all cursor-pointer">
      
      {/* Image */}
      <div className="h-48 mb-6 overflow-hidden rounded-xl">
        <Image
          src={img}
          alt={title}
          width={400}
          height={300}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
      </div>

      {/* Text */}
      <h3 className="font-cinzel text-black text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-500 text-sm">{description}</p>
    </div>
  );
}
