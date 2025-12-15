"use client";

import { useState } from "react";
import JourneyHeader from "../../public/components/globalComponents/JourneyHeader";
import JourneyFooter from "../../public/components/globalComponents/JourneyFooter";
import StepsIndicator from "../../public/components/globalComponents/StepsIndicator";
import ContactForm from "./ContactForm";
import BookingSummary from "../../public/components/globalComponents/BookingSummary";

export default function ContactPage() {
  // ✅ CORRECT STATE
  const [contact, setContact] = useState({
    name: "",
    email: "",
    phone: "",
    people: "",
    decoration: "",
  });

  // ✅ DERIVED VALIDATION (CORRECT)
  const isContactFormComplete =
    contact.name.trim() !== "" &&
    contact.email.trim() !== "" &&
    contact.phone.trim() !== "" &&
    contact.people !== "" &&
    contact.decoration !== "";

  // Booking data (mock / coming from previous steps later)
  const booking = {
    theatre: "Theatre 2",
    dateSlot: "Nov 19, 9:30 AM - 12:30 PM",
    basePrice: 2349,
  };

  return (
    <div className="w-full bg-[#f8f8f8] min-h-screen">
      <JourneyHeader />

      <div className="max-w-7xl mx-auto px-6 py-5 pb-20">
        <StepsIndicator activeStep={2} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">
          {/* LEFT */}
          <div className="lg:col-span-2">
            <ContactForm
              contact={contact}
              setContact={setContact}
            />
          </div>

          {/* RIGHT */}
          <BookingSummary
            booking={booking}
            canContinue={isContactFormComplete}
          />
        </div>
      </div>

      <JourneyFooter />
    </div>
  );
}
