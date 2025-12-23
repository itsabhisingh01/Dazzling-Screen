"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function OccasionCard({ label, icon, selected, onClick }) {
  return (
    <motion.button
      whileTap={{scale: 0.96}}
      transition={{duration: 0.1}}
      onClick={onClick}
      className={`w-full relative overflow-hidden bg-white border cursor-pointer rounded-xl p-6 flex flex-col items-center gap-4
        transition-all 
        ${selected ? "border-yellow-400 shadow-md" : "border-gray-300 hover:shadow-sm"}
      `}
    >
       {/* Sliding background */}
      <AnimatePresence>
        {selected && (
          <motion.div
            animate={{ scale: selected ? 1.08 : 1 }}
            whileTap={{ scale: 0.97 }}
            layoutId="occasionHighlight"
            className="absolute inset-0 bg-linear-to-br shadow-[0_0_20px_rgba(253,224,71,0.6)] from-yellow-200 to-yellow-400  hover:shadow-lg hover:border-yellow-300 z-0"
            initial={{ x: "-100%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>

      {/* <div className="w-10 h-10 relative"> */}
      <div
        className={`relative w-10 h-10 z-10 p-5 flex flex-col items-center transition-colors duration-200 ${
          selected ? "text-black" : "text-gray-700"
        }`}
      >
        <Image src={icon} alt={label} fill className="object-contain" />
      </div>

      <p className="font-inter z-10 text-gray-800 text-sm font-semibold">{label}</p>
    </motion.button>
  );
}
