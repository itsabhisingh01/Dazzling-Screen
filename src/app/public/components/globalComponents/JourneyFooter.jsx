"use client";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-300 py-6 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-gray-600 text-sm">
        <span className="flex items-center gap-2 text-yellow-600 font-semibold">
           <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
            <Image src="/favicon.ico" width={32} height={32} alt="logo" />
          </div>
          <h1 className="font-cinzel text-black text-xl font-bold">Dazzling Screens</h1>
        </span>

        <p>© 2025 Dazzling Screens. All rights reserved.</p>
      </div>
    </footer>
  );
}
