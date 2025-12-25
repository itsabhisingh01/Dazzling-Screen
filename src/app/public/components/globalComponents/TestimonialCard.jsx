"use client";

import Image from "next/image";
import StarRating from "../globalComponents/TestimonialStars";

export default function TestimonialCard({
  name,
  avatar,
  review,
}) {
  return (
    <div className="bg-card-bg rounded-2xl p-8 border shadow-xl border-gray-400">
      {/* User */}
      <div className="flex items-center gap-4 mb-6">
        <Image
          src={avatar}
          alt={name}
          width={64}
          height={64}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h4 className="font-bold text-black text-lg">{name}</h4>
          <div className="mt-1">
            <StarRating count={5} />
          </div>
        </div>
      </div>

      {/* Review */}
      <p className="text-gray-500">"{review}"</p>
    </div>
  );
}
