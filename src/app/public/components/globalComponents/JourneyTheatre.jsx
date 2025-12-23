"use client";

import TheatreCard from "./JourneyTheatreCard";
import { useEffect, useState } from "react";
import { useBooking } from "@/context/BookingContext";

export default function TheatreList() {
  const [theatres, setTheatres] = useState([]);
  const {selectedBooking, setSelectedBooking} = useBooking();

  useEffect(() => {
    async function loadTheatres() {
      // TEMP dummy data (replace with API later)
      setTheatres([
        {
          id: 1,
          title: "Theatre 1",
          description: "Up to 2 people · Food · Decoration (₹700)",
          img: "/Theater_1.png",
          rating: 4.7,
          capacity: 2,
          price: "₹2,149",
          slots: [
            { time: "09:00 AM - 12:00 PM" },
            { time: "12:30 PM - 03:30 PM" },
            { time: "04:00 PM - 05:30 PM", special: true, specialPrice: 149 },
            { time: "06:00 PM - 09:00 PM" },
            { time: "09:30 PM - 12:30 AM" },
          ],
        },

        {
          id: 2,
          title: "Theatre 2",
          description: "Up to 6 people · Food · Decoration (₹700)",
          img: "/Theater_2.png",
          rating: 4.9,
          capacity: 6,
          price: "₹2,349",
          slots: [
            { time: "09:30 AM - 12:30 PM" },
            { time: "01:00 PM - 04:00 PM" },
            { time: "04:30 PM - 06:00 PM", special: true, specialPrice: 200 },
            { time: "09:00 PM - 12:00 AM" },
          ],
        },

        {
          id: 3,
          title: "Theatre 3",
          description: "Up to 10 people · Food · Decoration (₹700)",
          img: "/Theater_3.png",
          rating: 4.7,
          capacity: 10,
          price: "₹2,549",
          slots: [
            { time: "10:00 AM - 01:00 PM" },
            { time: "01:30 PM - 04:30 PM" },
            { time: "05:00 PM - 08:00 PM" },
            { time: "08:30 PM - 11:30 PM", special: true, specialPrice: 99 },
          ],
        },
      ]);
    }

    loadTheatres();
  }, []);

  return (
    <section className="py-15">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {theatres.map((t) => (
            <TheatreCard
              key={t.id}
              theatreId={t.id} 
              title={t.title}
              description={t.description}
              img={t.img}
              rating={t.rating}
              capacity={t.capacity}
              price={t.price}
              slots={t.slots}
              availableSlots="Available Slots"
              buttonType="Continue"

           // 🔑 controlled selection
              selectedBooking={selectedBooking}
              onSlotSelect={(slotIndex) =>
                setSelectedBooking({
                  theatreId: t.id,
                  slotIndex,
                })
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
