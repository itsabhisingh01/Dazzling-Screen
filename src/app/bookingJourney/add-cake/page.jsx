"use client";
import JourneyHeader from "../../public/components/globalComponents/JourneyHeader";
import JourneyFooter from "../../public/components/globalComponents/JourneyFooter";
import StepsIndicator from "../../public/components/globalComponents/StepsIndicator";
import BookingSummary from "../../public/components/globalComponents/BookingSummary";
import CakesList from "./CakesList";
import { useState } from "react";
import { router } from "next/navigation";

export default function OccasionPage(){
    const [selectedCakes, setSelectedCakes] = useState([]);

    const booking = {
        theatre: "Theatre 2",
        dateSlot: "Nov 19, 9:30 AM - 12:30 PM",
        basePrice: 2349,
        occasion: "Birthday",
        cakes: selectedCakes,
    }
    return(
        <div className=" w-full bg-[#f8f8f8] min-h-screen">
        <JourneyHeader />
        <div className="max-w-7xl mx-auto px-6 pt-5 pb-20">
            <StepsIndicator activeStep={4} />

        <div className=" grid grid-cols-1 lg:grid-cols-3 gap-10 mt-12">
            <div className=" lg:col-span-2">
                <CakesList 
                selectedCakes={selectedCakes} 
                setSelectedCakes={setSelectedCakes}/>
            </div>
            <BookingSummary
            booking={booking}
            canContinue={true}
            />
        </div>
        </div>

        <JourneyFooter />
        </div>
    )
}