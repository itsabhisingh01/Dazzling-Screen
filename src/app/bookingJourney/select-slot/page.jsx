import JourneyTheatre from "../../public/components/JourneyTheatre";
import JourneyHeader from "../../public/components/JourneyHeader";
// import JourneyFooter from "../../public/components/JourneyFooter";

export default function SelectSlot({ theatres }) {

  return (
    <>
    <header> <JourneyHeader/> </header>

    <div className=" min-h-screen bg-section-light mx-auto px-6 py-12">

      <h1 className="text-center text-black text-3xl font-cinzel font-bold">
        Premium Private Theatres
      </h1>
      <p className="text-center text-gray-500 mt-4">
        Experience cinema like never before in our luxury private screens
      </p>

      {/* Theatre Cards */}
      <JourneyTheatre/>
    </div>

    {/* <footer> <JourneyFooter/> </footer> */}
    </>
  );
}
