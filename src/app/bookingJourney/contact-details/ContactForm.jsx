import { User } from "lucide-react";

export default function ContactForm() {
  return (
    <div className="bg-white rounded-2xl border border-gray-300 p-10 shadow-sm">
      <h2 className="text-2xl text-black font-bold mb-1 flex items-center gap-2">
        <span className="text-white rounded-full p-1 bg-yellow-300 text-xl"><User size={18} /></span>
        Contact Information
      </h2>

      <p className="text-gray-500 text-md mb-8">
        Enter your contact details and complete secure payment to confirm your slot.
      </p>

      {/* INPUT FIELD */}
      <FormField label="Full Name" placeholder="Enter your full name" />
      <FormField label="Email Address" placeholder="your.email@example.com" />
      <FormField label="Mobile Number" placeholder="+91 XXXXX XXXXX" />
      <FormField label="Number of People" placeholder="e.g. 4" />

      {/* Decoration */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Decoration
        </label>
        <select className="w-full border border-gray-300 rounded-lg px-3 py-3 text-black text-sm bg-white">
          <option>Yes</option>
          <option>No</option>
        </select>
      </div>
    </div>
  );
}

function FormField({ label, placeholder }) {
  return (
    <div className="mb-5">
      <label className="block text-sm font-medium text-black mb-1">
        {label}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full border border-gray-300 rounded-lg px-3 py-3 text-black text-sm focus:ring-yellow-400 focus:ring-2 outline-none"
      />
    </div>
  );
}
