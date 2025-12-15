"use client";

import { useState } from "react";
import StepsIndicator from "../../public/components/globalComponents/StepsIndicator";
import BookingSummary from "../../public/components/globalComponents/BookingSummary";
import OccasionCard from "./OccasionCard";
import JourneyHeader from "../../public/components/globalComponents/JourneyHeader";

export default function OccasionPage() {
  const [selectedOccasion, setSelectedOccasion] = useState(null);
  const [formData, setFormData] = useState({
    birthdayName: "",
    partner1: "",
    partner2: "",
    genericName: "",
  });

  const [errors, setErrors] = useState({});
  const [isContinueActive, setIsContinueActive] = useState(false);

  const booking = {
    theatre: "Theatre 2",
    dateSlot: "Nov 19, 9:30 AM - 12:30 PM",
    basePrice: 2349,
    occasion: selectedOccasion || "",
  };

  const occasions = [
    { id: 1, label: "Birthday", icon: "/icons/birthday.png" },
    { id: 2, label: "Anniversary", icon: "/icons/anniversary.png" },
    { id: 3, label: "Proposal", icon: "/icons/proposal.png" },
    { id: 4, label: "Romantic Date", icon: "/icons/romantic.png" },
    { id: 5, label: "Bride to be", icon: "/icons/bride.png" },
    { id: 6, label: "Farewell", icon: "/icons/farewell.png" },
    { id: 7, label: "Congratulations", icon: "/icons/congratulations.png" },
    { id: 8, label: "Baby Shower", icon: "/icons/baby.png" },
  ];

  /* -------------------------------------------- */
  /* VALIDATION ON CONTINUE CLICK                 */
  /* -------------------------------------------- */
  const validateInputs = () => {
    let newErrors = {};

    if (selectedOccasion === "Birthday" && !formData.birthdayName) {
      newErrors.birthdayName = "Birthday person's name is required.";
    }

    if (selectedOccasion === "Anniversary") {
      if (!formData.partner1) newErrors.partner1 = "Partner 1 name required.";
      if (!formData.partner2) newErrors.partner2 = "Partner 2 name required.";
    }

    if (
      [
        "Proposal",
        "Romantic Date",
        "Bride to be",
        "Farewell",
        "Congratulations",
        "Baby Shower",
      ].includes(selectedOccasion) &&
      !formData.genericName
    ) {
      newErrors.genericName = "This field is required.";
    }

    setErrors(newErrors);
    setIsContinueActive(Object.keys(newErrors).length === 0);
  };

  /* -------------------------------------------- */
  /* RENDER OCCASION-SPECIFIC INPUT FIELDS        */
  /* -------------------------------------------- */
  const renderOccasionInputs = () => {
    if (!selectedOccasion) return null;

    return (
      <div className="mt-10 bg-white p-6 rounded-2xl border shadow-sm">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">Details Required</h3>

        {/* Birthday */}
        {selectedOccasion === "Birthday" && (
          <div>
            <label className="text-sm font-medium text-gray-600">
              Birthday Person Name
            </label>
            <input
              type="text"
              className={`w-full text-black mt-2 p-3 rounded-xl border ${
                errors.birthdayName ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter name"
              value={formData.birthdayName}
              onChange={(e) =>
                setFormData({ ...formData, birthdayName: e.target.value })
              }
            />
            {errors.birthdayName && (
              <p className="text-red-500 text-xs mt-1">{errors.birthdayName}</p>
            )}
          </div>
        )}

        {/* Anniversary */}
        {selectedOccasion === "Anniversary" && (
          <>
            <div>
              <label className="text-sm font-medium text-gray-600">
                Partner 1 Name
              </label>
              <input
                type="text"
                className={`w-full text-black mt-2 p-3 rounded-xl border ${
                  errors.partner1 ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter partner name"
                value={formData.partner1}
                onChange={(e) =>
                  setFormData({ ...formData, partner1: e.target.value })
                }
              />
              {errors.partner1 && (
                <p className="text-red-500 text-xs mt-1">{errors.partner1}</p>
              )}
            </div>

            <div className="mt-4">
              <label className="text-sm font-medium text-gray-600">
                Partner 2 Name
              </label>
              <input
                type="text"
                className={`w-full mt-2 p-3 rounded-xl text-black border ${
                  errors.partner2 ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter partner name"
                value={formData.partner2}
                onChange={(e) =>
                  setFormData({ ...formData, partner2: e.target.value })
                }
              />
              {errors.partner2 && (
                <p className="text-red-500 text-xs mt-1">{errors.partner2}</p>
              )}
            </div>
          </>
        )}

        {/* Generic Input for Other Occasions */}
        {[
          "Proposal",
          "Romantic Date",
          "Bride to be",
          "Farewell",
          "Congratulations",
          "Baby Shower",
        ].includes(selectedOccasion) && (
          <div>
            <label className="text-sm font-medium text-gray-600">
              {selectedOccasion === "Bride to be"
                ? "Bride Name"
                : selectedOccasion === "Baby Shower"
                ? "Mother's Name"
                : selectedOccasion === "Farewell"
                ? "Person Leaving"
                : selectedOccasion === "Congratulations"
                ? "Recipient Name"
                : "Partner Name"}
            </label>
            <input
              type="text"
              className={`w-full text-black mt-2 p-3 rounded-xl border ${
                errors.genericName ? "border-red-500" : "border-gray-300"
              }`}
              placeholder="Enter name"
              value={formData.genericName}
              onChange={(e) =>
                setFormData({ ...formData, genericName: e.target.value })
              }
            />
            {errors.genericName && (
              <p className="text-red-500 text-xs mt-1">{errors.genericName}</p>
            )}
          </div>
        )}

        <button
          onClick={validateInputs}
          className={`w-full mt-6 p-4 rounded-xl font-semibold transition-all ${
            isContinueActive
              ? "bg-yellow-400 text-black"
              : "bg-gray-300 text-gray-600 cursor-not-allowed"
          }`}
        >
          Continue →
        </button>
      </div>
    );
  };

  /* -------------------------------------------- */
  /* FINAL PAGE RENDER                            */
  /* -------------------------------------------- */
  return (
    <div className="w-full bg-[#f8f8f8] min-h-screen pb-32">
      <JourneyHeader />

      <div className="max-w-7xl mx-auto px-6 pt-5">
        <StepsIndicator activeStep={3} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2">
            <h2 className="text-xl text-black font-bold mb-6 font-cinzel">
              Select Your Occasion
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {occasions.map((o) => (
                <OccasionCard
                  key={o.id}
                  label={o.label}
                  icon={o.icon}
                  selected={selectedOccasion === o.label}
                  onClick={() => {
                    setSelectedOccasion(o.label);
                    setErrors({});
                    setIsContinueActive(false);
                  }}
                />
              ))}
            </div>

            {renderOccasionInputs()}
          </div>

          {/* RIGHT SIDE – Booking Summary */}
          <BookingSummary booking={booking} />
        </div>
      </div>
    </div>
  );
}
