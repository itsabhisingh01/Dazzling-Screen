"use client";

import JourneyTheatre from "../../public/components/globalComponents/JourneyTheatre";
import JourneyHeader from "../../public/components/globalComponents/JourneyHeader";
import JourneyFooter from "../../public/components/globalComponents/JourneyFooter";
import { useRouter } from "next/navigation";
import { useBooking } from "../../../context/BookingContext";
import { useEffect } from "react";

export default function SelectSlot() {
  const router = useRouter();
  const { booking } = useBooking();

  // Guard: cannot access without location & date
  useEffect(() => {
    if (!booking.location || !booking.date) {
      router.replace("/bookingJourney/select-location");
    }
  }, [booking, router]);

  const canContinue = booking.theatre && booking.slot;

  function handleContinue() {
    if (!canContinue) return;
    router.push("/bookingJourney/contact-details"); // next step
  }

  return (
    <div>
      <JourneyHeader />

      <div className=" min-h-screen bg-section-light mx-auto px-6 py-8">
        <h1 className="text-center text-black text-3xl font-cinzel font-bold">
          Premium Private Theatres
        </h1>
        <p className="text-center text-gray-500 mt-4">
          Experience cinema like never before in our luxury private screens
        </p>

        {/* Theatre Cards */}
        <JourneyTheatre onContinue={handleContinue} />
      </div>

      <JourneyFooter />
    </div>
  );
}
