"use client";

import JourneyTheatreCard from "../globalComponents/JourneyTheatreCard";
import { ArrowRight } from "lucide-react";

export default function TheatresPreview() {
  const theatres = [
    {
      title: "Royal Cinema Hall",
      description: "Premium private theatre with HD surround experience",
      img: "/Theater_1.png",
      rating: 4.9,
      capacity: "6",
      price: "₹2,999",
    },
    {
      title: "Elite Screening Lounge",
      description: "Intimate setting perfect for couples and small groups",
      img: "/Theater_2.png",
      rating: 4.8,
      capacity: "4",
      price: "₹2,499",
    },
    {
      title: "Grand Celebration Theatre",
      description: "Spacious venue ideal for parties and group celebrations",
      img: "/Theater_3.png",
      rating: 4.7,
      capacity: "10",
      price: "₹4,499",
    },
  ];

  return (
    <section
      id="theatres-preview"
      className="py-24 px-8 bg-section-light"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="font-cinzel text-black text-4xl font-bold mb-4">
            Our Premium Theatres
          </h2>
          <p className="text-gray-500 text-lg">
            Choose from our collection of luxury screening rooms
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {theatres.map((theatre, index) => (
            <JourneyTheatreCard key={index} {...theatre} buttonType="Check Availability" />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="text-center">
          <button className="inline-flex items-center gap-2 cursor-pointer text-black hover:text-yellow-500 font-semibold text-lg transition-colors">
            Explore All Theatres <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
