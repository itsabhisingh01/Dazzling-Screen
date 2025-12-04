import Header from "@/app/public/components/ui/Header";
import HeroSection from "@/app/public/components/ui/HeroSection";
import WhyChoseUs from "@/app/public/components/ui/WhyChoseUs";
import TheatreSection from "@/app/public/components/ui/TheatreSection";
import AddOnsSection from "@/app/public/components/ui/AddOnsSection";
import GallerySection from "@/app/public/components/ui/GallerySection";
import TestimonialSection from "@/app/public/components/ui/TestimonialSection";
import HowItWorksSection from "@/app/public/components/ui/HowItWorkSection";
import FaqSection from "@/app/public/components/ui/FaqSection";
import ContactSection from "@/app/public/components/ui/ContactSection";
import Footer from "@/app/public/components/ui/Footer";
import { Contact } from "lucide-react";
export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <WhyChoseUs/>
      <TheatreSection/>
      <AddOnsSection/>
      <GallerySection/>
      <TestimonialSection/>
      <HowItWorksSection/>
      <FaqSection/>
      <ContactSection/>
      <Footer />
    </>
  );
}
