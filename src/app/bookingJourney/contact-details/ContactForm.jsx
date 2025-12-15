import { User } from "lucide-react";
import { useState } from "react";

export default function ContactForm({ contact, setContact }) {
  const [errors, setErrors] = useState({});

  // ---------- VALIDATION HELPERS ----------
  const validateName = (value) => {
    if (!value.trim()) return "Full name is required";
    if (value.trim().length < 3) return "Name must be at least 3 characters";
    return "";
  };

  const validateEmail = (value) => {
    if (!value.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Enter a valid email address";
    return "";
  };

  const validatePhone = (value) => {
    if (!value) return "Mobile number is required";
    if (!/^\d+$/.test(value)) return "Only numbers allowed";
    if (value.length !== 10) return "Mobile number must be 10 digits";
    return "";
  };

  const validatePeople = (value) => {
    if (!value) return "Please enter number of people";
    if (!/^\d+$/.test(value)) return "Only numeric values allowed";
    if (Number(value) < 1) return "At least 1 person required";
    return "";
  };

  const validateDecoration = (value) => {
    if (!value) return "Please select decoration option";
    return "";
  };

  // ---------- HANDLE CHANGE ----------
  const handleChange = (field, value, validator) => {
    setContact({ ...contact, [field]: value });

    if (validator) {
      const error = validator(value);
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-300 p-10 py-20 shadow-sm">
      <h2 className="text-2xl text-black font-bold mb-1 flex items-center gap-2">
        <span className="text-white rounded-full p-1 bg-yellow-300 text-xl">
          <User size={18} />
        </span>
        Contact Information
      </h2>

      <p className="text-gray-500 text-md mb-8">
        Enter your contact details and complete secure payment to confirm your slot.
      </p>

      {/* Full Name */}
      <FormField
        label="Full Name"
        placeholder="Enter your full name"
        value={contact.name}
        error={errors.name}
        onChange={(e) =>
          handleChange("name", e.target.value, validateName)
        }
      />

      {/* Email */}
      <FormField
        label="Email Address"
        placeholder="your.email@example.com"
        value={contact.email}
        error={errors.email}
        onChange={(e) =>
          handleChange("email", e.target.value, validateEmail)
        }
      />

      {/* Phone */}
      <FormField
        label="Mobile Number"
        placeholder="10 digit mobile number"
        value={contact.phone}
        error={errors.phone}
        onChange={(e) =>
          handleChange(
            "phone",
            e.target.value.replace(/\D/g, ""), // force numeric
            validatePhone
          )
        }
        maxLength={10}
      />

      {/* Number of People */}
      <FormField
        label="Number of People"
        placeholder="e.g. 4"
        value={contact.people}
        error={errors.people}
        onChange={(e) =>
          handleChange(
            "people",
            e.target.value.replace(/\D/g, ""),
            validatePeople
          )
        }
      />

      {/* Decoration */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Decoration
        </label>
        <select
          value={contact.decoration}
          onChange={(e) =>
            handleChange("decoration", e.target.value, validateDecoration)
          }
          className={`w-full border rounded-lg px-3 py-3 text-black text-sm bg-white ${
            errors.decoration ? "border-red-400" : "border-gray-300"
          }`}
        >
          <option value="">Select</option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        {errors.decoration && (
          <p className="text-red-500 text-xs mt-1">{errors.decoration}</p>
        )}
      </div>
    </div>
  );
}

function FormField({
  label,
  placeholder,
  value,
  onChange,
  error,
  maxLength,
}) {
  return (
    <div className="mb-5">
      <label className="block text-sm font-medium text-black mb-1">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={onChange}
        maxLength={maxLength}
        placeholder={placeholder}
        className={`w-full rounded-lg px-3 py-3 text-black text-sm outline outline-gray-400 focus:ring-2 ${
          error
            ? "border-red-400 focus:ring-red-300"
            : "border-gray-300 focus:ring-yellow-400"
        }`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
