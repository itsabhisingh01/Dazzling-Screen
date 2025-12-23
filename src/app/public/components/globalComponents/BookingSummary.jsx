import { Check, MessageCircleDashed } from "lucide-react";

export default function BookingSummary({ booking, canContinue, onContinue }) {
  const {
    theatre,
    dateSlot,
    basePrice = 0,
    occasion,
    extras = [],
    coupon,
  } = booking;

  const extrasTotal = extras.reduce((sum, e) => sum + e.price, 0);
  const discount = coupon?.discount || 0;
  const total = basePrice + extrasTotal - discount;

  return (
    <div className="bg-white rounded-2xl border border-gray-300 p-8 shadow-sm w-full">
      <h3 className="font-cinzel text-lg font-bold mb-6 text-black">
        Your Booking Summary
      </h3>

      {/* Theatre */}
      {theatre && <SummaryRow label="Theatre" value={theatre} hideDivider />}

      {/* Date & Slot */}
      {dateSlot && (
        <SummaryRow label="Date & Slot" value={dateSlot} hideDivider />
      )}

      {/* Base Price */}
      {basePrice > 0 && (
        <SummaryRow label="Base Price" value={`₹${basePrice}`} />
      )}

      {/* Occasion (ONLY if selected) */}
      {occasion && <SummaryRow label="Occasion" value={occasion} />}

      {/* Extras (ONLY if added) */}
      {extras.length > 0 && (
        <div className="border-b border-gray-300 pb-3 mb-4">
          <p className="text-gray-500 text-sm mb-2">Added Extras</p>

          {extras.map((extra, idx) => (
            <div
              key={idx}
              className="flex justify-between text-sm text-gray-700 mb-1"
            >
              <span>{extra.name}</span>
              <span>₹{extra.price}</span>
            </div>
          ))}
        </div>
      )}

      {/* Coupon input (always available) */}
      <input
        type="text"
        placeholder="Enter coupon code"
        className="w-full border border-gray-300 outline-0 ring-1 ring-gray-300 rounded-lg px-3 py-3 my-4 text-gray-800 text-sm mb-3 bg-white"
      />

      <p className="text-gray-400 text-xs border-b border-black pb-2 mb-6">
        Offers auto-applied at checkout
      </p>

      {/* Subtotal */}
      <SummaryRow
        label="Subtotal"
        value={`₹${basePrice + extrasTotal}`}
        hideDivider
      />
      <div className="text-gray-500 text-xs mt-1 mb-5">Inclusive of GST</div>

      {/* Discount (ONLY if applied) */}
      {discount > 0 && <SummaryRow label="Discount" value={`-₹${discount}`} />}

      {/* Total */}
      <div className="flex text-gray-600 justify-between text-lg font-bold mb-6">
        <span>Total Amount</span>
        <span className=" text-black">₹{total}</span>
      </div>

      {/* Continue Button */}
      <button
        disabled={!canContinue}
        onClick={onContinue}
        className={`w-full py-3 mb-5 cursor-pointer duration-300 rounded-xl font-semibold ${
          canContinue
            ? "bg-yellow-300 text-black border-b border-yellow-300 hover:bg-yellow-400 shadow-lg"
            : "bg-gray-200 text-gray-500 cursor-not-allowed"
        }`}
      >
        Continue
      </button>

      <p className="flex items-center justify-center gap-2 text-xs border-t border-black pt-2 text-gray-500">
        <Check size={16} className="bg-green-500 text-white rounded-full" />
        <span>Instant confirmation</span>
      </p>

      <p className="flex items-center justify-center gap-2 text-xs text-gray-500 mt-2">
        <MessageCircleDashed size={16} className="text-green-500 " />
        <span>WhatsApp & Email Ticket Sent</span>
      </p>
    </div>
  );
}
function SummaryRow({ label, value, hideDivider }) {
  return (
    <div
      className={`flex justify-between pb-3 ${ hideDivider ? "" : "border-b border-black"}`}
    >
      <span className="text-gray-500 text-sm">{label}</span>
      <span className="text-gray-800 text-sm font-medium">{value}</span>
    </div>
  );
}
