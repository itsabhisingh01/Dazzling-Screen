"use client";

import JourneyHeader from "../../public/components/globalComponents/JourneyHeader";
import StepsIndicator from "./StepsIndicator";
import ContactForm from "./ContactForm";
import BookingSummary from "./BookingSummary";

export default function ContactPage() {
  const booking = {
    theatre: "Theatre 2",
    date: "Nov 19, 9:30 AM - 12:30 PM",
    basePrice: 2349,
  };

  return (
    <div className="w-full bg-[#f8f8f8] min-h-screen pb-32">
        <JourneyHeader/>
      <div className="max-w-7xl mx-auto px-6 py-5">

        {/* Stepper */}
        <StepsIndicator className=" pt-5" activeStep={2} />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">

          {/* LEFT */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          {/* RIGHT */}
          <BookingSummary booking={booking} />
        </div>
      </div>
    </div>
  );
}
