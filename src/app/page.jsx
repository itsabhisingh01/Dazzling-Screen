"use client";
import React from "react";
import { useRouter } from "next/navigation";

import Header from "@/app/public/components/sections/Header";
import HeroSection from "@/app/public/components/sections/HeroSection";
import WhyChoseUs from "@/app/public/components/sections/WhyChoseUs";
import TheatreSection from "@/app/public/components/sections/TheatreSection";
import AddOnsSection from "@/app/public/components/sections/AddOnsSection";
import GallerySection from "@/app/public/components/sections/GallerySection";
import TestimonialSection from "@/app/public/components/sections/TestimonialSection";
import HowItWorksSection from "@/app/public/components/sections/HowItWorkSection";
import FaqSection from "@/app/public/components/sections/FaqSection";
import ContactSection from "@/app/public/components/sections/ContactSection";
import Footer from "@/app/public/components/sections/Footer";

export default function Home() {
  const router = useRouter();

  return (
    <>
      <Header onBook={() => router.push("/bookingJourney/select-location")} />
      <HeroSection onBook={() => router.push("/bookingJourney/select-location")} />
      <WhyChoseUs />
      <TheatreSection />
      <AddOnsSection />
      <GallerySection />
      <TestimonialSection />
      <HowItWorksSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </>
  );
}
