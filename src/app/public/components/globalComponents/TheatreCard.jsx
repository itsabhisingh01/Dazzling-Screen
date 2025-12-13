"use client";

import Image from "next/image";
import { Play, Users, Utensils, Gift } from "lucide-react";

export default function TheatreCard({
  title,
  description,
  img,
  rating,
  capacity,
  price,
}) {
  return (
    <article className="bg-card-bg rounded-3xl  overflow-hidden border transition-all shadow-2xl group">
      {/* Image */}
      <div className="relative h-70 overflow-hidden">
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Watch Video Button */}
        <button
          className="
                absolute bottom-20 left-1/2 -translate-x-1/2
                flex items-center gap-1
                 text-white
                rounded-full px-4 py-2
                border-2 border-yellow-300
                backdrop-blur
                shadow-lg shadow-yellow-300/30
                hover:bg-yellow-300 hover:text-black
                transition-all duration-300
              "
              >
          <Play size={18} className="text-yellow-300 group-hover:text-black" />
          Watch Video
        </button>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-cinzel text-black text-2xl font-bold mb-2">
          {title}
        </h3>
        <p className="text-gray-500 text-sm mb-4">{description}</p>

        {/* Features */}
        <div className="flex items-center gap-6 text-sm mb-4">
          <div className="flex items-center gap-2 text-gray-300">
            <Users className="text-gray-400" size={18} />
            <span className=" text-gray-700">Up to {capacity}</span>
          </div>

          <div className="flex items-center gap-2 text-gray-300">
            <Utensils className="text-gray-400" size={18} />
            <span className=" text-gray-700">Food</span>
          </div>

          <div className="flex items-center gap-2 text-gray-300">
            <Gift className="text-gray-400" size={18} />
            <span className=" text-gray-700">Decor</span>
          </div>
        </div>

        {/* Price & Button */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          <div>
            <div className="text-2xl font-bold text-black">{price}</div>
            <div className="text-xs text-gray-400">{capacity} people</div>
          </div>

          <button className="px-6 py-3 bg-yellow-300 text-black rounded-full font-bold text-sm hover:shadow-lg hover:shadow-yellow-300/50 transition-all">
            Check Availability
          </button>
        </div>
      </div>
    </article>
  );
}
