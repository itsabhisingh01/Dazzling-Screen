"use client";

import { useState } from "react";
import SelectLcation from "../../public/components/SelectLocation";
import BookingCalender from "../../public/components/BookingCalender";

export default function DemoPage() {
  const [showCalendar, setShowCalendar] = useState(false);

  return (
    <>
      <SelectLcation onChooseDate={() => setShowCalendar(true)} />

      {showCalendar && (
        <BookingCalender onClose={() => setShowCalendar(false)} />
      )}
    </>
  );
}
