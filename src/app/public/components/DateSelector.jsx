"use client";

export default function DateSelector({ dates, onOpenCalendar }) {
  return (
    <div className="grid grid-cols-5 gap-4 mt-8">
      
      {/* Normal date boxes */}
      {dates.map((item, i) => (
        <div
          key={i}
          className="
            border border-yellow-300/40 rounded-xl p-4 
            text-center cursor-pointer hover:bg-yellow-300/10 
            transition-all
          "
        >
          <p className="text-xs text-gray-300">{item.label}</p>
          <p className="text-lg text-white font-bold mt-1">{item.day}</p>
          <p className="text-xs text-gray-400">{item.sub}</p>
        </div>
      ))}

      {/* Choose Date Button */}
      <button
        onClick={onOpenCalendar}
        className="
          bg-yellow-300 text-black rounded-xl p-4 font-semibold
          flex flex-col items-center justify-center shadow-md
          hover:bg-yellow-400 transition-all
        "
      >
        <p className="text-sm">More</p>
        <p className="text-lg font-bold">Choose</p>
        <p className="text-sm mt-1">Date</p>
      </button>

    </div>
  );
}
