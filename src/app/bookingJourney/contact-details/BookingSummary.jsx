export default function BookingSummary({ booking = {} }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-300 p-8 shadow-sm w-full">

      <h3 className="font-cinzel text-lg font-bold mb-6 text-yellow-600">
        Your Booking Summary
      </h3>

      {/* Theatre */}
      <SummaryRow label="Theatre" value={booking.theatre} />

      {/* Date & Slot */}
      <SummaryRow label="Date & Slot" value={booking.date} />

      {/* Base Price */}
      <SummaryRow label="Base Price" value={`₹${booking.basePrice}`} />

      {/* Occasion */}
      <SummaryRow label="Occasion" value="Not Selected" />

      {/* Extras */}
      <div className="border-b border-gray-300 pb-3 mb-4">
        <p className="text-gray-500 text-sm">Added Extras</p>
        <p className="text-gray-400 text-sm mt-1">No extras added yet</p>
      </div>

      {/* Coupon */}
      <input
        type="text"
        placeholder="Enter coupon code"
        className="w-full border border-gray-300 rounded-lg px-3 py-3 text-sm mb-3 bg-white"
      />

      <p className="text-gray-400 text-xs mb-6">Offers auto-applied at checkout</p>

      <SummaryRow label="Subtotal" value={`₹${booking.basePrice}`} hideDivider />
      <div className="text-gray-500 text-xs mt-1 mb-5">Inclusive of GST</div>

      {/* Total */}
      <div className="flex justify-between text-xl font-bold mb-6">
        <span>Total Amount</span>
        <span>₹{booking.basePrice}</span>
      </div>

      {/* Continue Button */}
      <button className="w-full bg-gray-200 text-gray-500 font-semibold py-3 rounded-xl cursor-not-allowed">
        Continue
      </button>

      <p className="text-xs text-center text-gray-500 mt-4">
        ✓ Instant confirmation • WhatsApp & Email Ticket Sent
      </p>
    </div>
  );
}

function SummaryRow({ label, value, hideDivider }) {
  return (
    <div className={`flex justify-between pb-3 mb-4 ${hideDivider ? "" : "border-b border-gray-300"}`}>
      <span className="text-gray-500 text-sm">{label}</span>
      <span className="text-gray-800 text-sm font-medium">{value}</span>
    </div>
  );
}
