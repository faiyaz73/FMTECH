
"use client";

import { FaPhoneAlt } from "react-icons/fa";

export default function CallButton() {
  const phoneNumber = "+917379622151";

  return (
    <a
      href={`tel:${7379622151}`}
      aria-label="Call FMTECH"
      className="call-float"
    >
      {/* Animated Rings */}
      <span className="call-ring"></span>
      <span className="call-ring delay"></span>

      {/* Phone Icon */}
      <span className="call-icon">
        <FaPhoneAlt size={21} />
      </span>

      {/* Tooltip */}
      <span className="call-tooltip">
        Call Us
      </span>
    </a>
  );
}
