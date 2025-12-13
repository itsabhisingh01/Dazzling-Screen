"use client";
import JourneyHeader from "../../public/components/globalComponents/JourneyHeader";
import JourneyFooter from "../../public/components/globalComponents/JourneyFooter";
import { useState } from "react";
import SelectLocation from "../../public/components/sections/SelectLocation";
import BookingCalender from "../../public/components/globalComponents/BookingCalendar";

export default function LocationPage() {
  const [showCalendar, setShowCalendar] = useState(false);

  return (
    <div>
      <JourneyHeader />
      <SelectLocation />

      {showCalendar && (
        <BookingCalender onClose={() => setShowCalendar(false)} />
      )}
      <JourneyFooter />
    </div>
  );
}
