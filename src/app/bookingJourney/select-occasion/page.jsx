"use client";

import { useState } from "react";
import JourneyHeader from "../../public/components/globalComponents/JourneyHeader";
import JourneyFooter from "../../public/components/globalComponents/JourneyFooter";
import StepsIndicator from "../../public/components/globalComponents/StepsIndicator";
import BookingSummary from "../../public/components/globalComponents/BookingSummary";
import OccasionCard from "./OccasionCard";
import { OCCASION_CONFIG } from "./OccasionConfig";
import { motion } from "framer-motion";
import { router } from "next/navigation";
import { useBooking } from "../../../context/BookingContext";

export default function OccasionPage() {
  const [selectedOccasion, setSelectedOccasion] = useState(null);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const handleContinue = () => {
  if (!validateInputs()) return;

   router.push("/bookingJourney/add-cake")
  // console.log("Proceed to next step");
};

// Here is a sample booking object; in a real app, this would come from context or props
  // const booking = {
  //   theatre: "Theatre 2",
  //   dateSlot: "Nov 19, 9:30 AM - 12:30 PM",
  //   basePrice: 2349,
  //   occasion: selectedOccasion || "",
  // };

  const occasions = Object.entries(OCCASION_CONFIG);

  // -------- VALIDATION --------
  const validateInputs = () => {
    const fields = OCCASION_CONFIG[selectedOccasion]?.fields || [];
    const newErrors = {};

    fields.forEach((field) => {
      if (!formData[field.key]?.trim()) {
        newErrors[field.key] = `${field.label} is required`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // -------- INPUT RENDER --------
  const renderInputs = () => {
    if (!selectedOccasion) return null;

    const fields = OCCASION_CONFIG[selectedOccasion]?.fields || [];

    return (
      <div className="mt-10 bg-white p-6 rounded-2xl border shadow-sm">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">
          Details Required
        </h3>

        {fields.map((field) => (
          <motion.div key={field.key} className="mb-4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            >
            <label className="text-sm font-medium text-gray-600">
              {field.label}
            </label>
            <input
            
              type="text"
              value={formData[field.key] || ""}
              onChange={(e) =>
                setFormData({ ...formData, [field.key]: e.target.value })
              }
              className={`w-full mt-2 p-3 text-black outline-0 focus:border-yellow-300 rounded-xl border ${
                errors[field.key] ? "border-red-500" : "border-gray-300"
              }`}
              placeholder={`Enter ${field.label.toLowerCase()}`}
            />
            {errors[field.key] && (
              <p className="text-red-500 text-xs mt-1">{errors[field.key]}</p>
            )}
          </motion.div>
        ))}
      </div>
    );
  };
  // -------- FORM COMPLETION CHECK --------
  const isFormComplete = () => {
    if (!selectedOccasion) return false;
    const fields = OCCASION_CONFIG[selectedOccasion]?.fields || [];
    return fields.every((field) => formData[field.key]?.trim());
  };

  const canContinue = selectedOccasion && isFormComplete();

  return (
    <div className="w-full bg-[#f8f8f8] min-h-screen">
      <JourneyHeader />

      <div className="max-w-7xl mx-auto px-6 pt-5 pb-20">
        <StepsIndicator activeStep={3} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">
          <div className="lg:col-span-2">
            <h2 className="text-xl text-black font-bold mb-6 font-cinzel">
              Select Your Occasion
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {occasions.map(([label, config]) => (
                <OccasionCard
                  key={label}
                  label={label}
                  icon={config.icon}
                  selected={selectedOccasion === label}
                  onClick={() => {
                    setSelectedOccasion(label);
                    setFormData({});
                    setErrors({});
                  }}
                />
              ))}
            </div>

            {renderInputs()}
          </div>

          <BookingSummary booking={booking} canContinue={canContinue} onContinue={handleContinue}/>
          
        </div>
        
      </div>
      <JourneyFooter />
    </div>
  );
}
