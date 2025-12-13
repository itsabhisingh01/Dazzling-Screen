"use client";

import Link from "next/link";
import Image from "next/image";
import {useEffect, useState} from 'react';

export default function Header({onBook}) {
    const[showHeader, setShowHeader] = useState(true);
    const[lastScrolly, setLastScrolly] = useState(0);

    useEffect(() => {
      const handleScroll = () => {
        let currentScroll = window.scrollY;

        if (currentScroll > lastScrolly && window.scrollY > 50) {
           // scrolling down → hide header
        setShowHeader(false);
      } else {
        // scrolling up → show header
        setShowHeader(true);
      }
     setLastScrolly(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrolly]);

  return (
    // This is sticky header
    // <header className="fixed top-0 w-full bg-white backdrop-blur-sm border-b border-gray-800/50 z-50">

      // This is hide/show on scroll header
      <header
      className={`fixed top-0 left-0 w-full z-50 bg-white transition-transform duration-400 ${
        showHeader ? "translate-y-0 shadow-md opacity-100 transition-transform duration-500 ease-out" : "-translate-y-full opacity-0"
      } bg-black/80 backdrop-blur-lg text-white p-0`}
    > 
        <h1 className=" bg-amber-300 text-black text-center p-1">Don't miss out-book your slots early and enjoy amazing deals! Reach us at 928-928-9696 to grab your discount.</h1>

      <div className="max-w-7xl text-black mx-auto px-8 py-5 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image 
          className=" bg-yellow-300 rounded-full"
          src="/favicon.ico" width={40} height={40} alt="Dazzling Screens logo" />
          <h1 className=" font-cinzel text-2xl font-bold tracking-wide">
            Dazzling Screens
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-8">
          {["Home", "Theatres", "Gallery", "About", "Contact"].map((item) => (
            <Link
              key={item}
              href="#"
              className=" text-md text-black hover:text-yellow-300 transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-yellow-300 after:transition-all hover:after:w-full"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <button 
        onClick={onBook}
        className="px-8 py-3 cursor-pointer bg-yellow-300 text-gray-900
         rounded-full font-bold text-sm hover:shadow-xl transition-all glow-btn">
          Book Now
        </button>
      </div>
    </header>
  );
}
