"use client";

import { createContext, useContext, useState } from "react";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [booking, setBooking] = useState({
    location: null,     // { id, name }
    date: null,         // Date

    theatre: null,      // { id, title, capacity, price }
    slot: null,         // { index, time, specialPrice }

    addons: [],

    pricing: {
      base: 0,
      extras: 0,
      total: 0,
    },

    contact: {
      name: "",
      email: "",
      phone: "",
    },
  });

  return (
    <BookingContext.Provider value={{ booking, setBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used inside BookingProvider");
  }
  return ctx;
}
