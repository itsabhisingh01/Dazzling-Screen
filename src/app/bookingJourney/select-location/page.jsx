"use client";

import { useRouter } from "next/navigation";
import JourneyHeader from "../../public/components/globalComponents/JourneyHeader";
import JourneyFooter from "../../public/components/globalComponents/JourneyFooter";
import SelectCityAndDateScreen from "../../public/components/sections/SelectLocation";
import { useBooking } from "@/context/BookingContext";

export default function LocationPage() {
  const router = useRouter();
  const { booking } = useBooking();

  // Booking validity
  const canContinue = Boolean(booking.location && booking.date);

  function handleContinue() {
    if (!canContinue) return;
    router.push("/bookingJourney/select-slot");
  }

  return (
    <div>
      <JourneyHeader />

      <SelectCityAndDateScreen onContinue={handleContinue} />

      <JourneyFooter />
    </div>
  );
}
