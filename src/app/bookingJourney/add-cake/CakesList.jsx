"use client";

import CakeCard from "./CakeCard";
import { CAKES } from "./cakeData";

export default function CakesList({ selectedCakes, setSelectedCakes }) {
  const toggleCake = (item) => {
    const exists = selectedCakes.find((e) => e.id === item.id);

    if (exists) {
      setSelectedCakes(selectedCakes.filter((e) => e.id !== item.id));
    } else {
      setSelectedCakes([...selectedCakes, item]);
    }
  };

  return (
    <>
      <h2 className="text-xl font-bold text-black mb-2">
        Make Your Celebration Unforgettable ✨
      </h2>

      <p className="text-gray-500 mb-6">
        Add cakes, decor, and special moments to elevate your private screening.
      </p>

      <h3 className="font-semibold text-gray-800 mb-4">
        🎂 Cakes & Desserts
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CAKES.map((item) => (
          <CakeCard
            key={item.id}
            item={item}
            isAdded={selectedCakes.some((e) => e.id === item.id)}
            onToggle={() => toggleCake(item)}
          />
        ))}
      </div>
    </>
  );
}
