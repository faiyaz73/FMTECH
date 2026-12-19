
"use client";

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const phoneNumber = "917379622151";

  const message = "Hello FMTECH, I want to know more about your services.";

  return (
    <a
      href={`https://wa.me/${7379622151}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FMTECH on WhatsApp"
      className="whatsapp-float"
    >
      {/* Animated Rings */}
      <span className="whatsapp-ring"></span>
      <span className="whatsapp-ring delay"></span>

      {/* WhatsApp Icon */}
      <span className="whatsapp-icon">
        <FaWhatsapp size={30} />
      </span>

      {/* Tooltip */}
      <span className="whatsapp-tooltip">
        Chat with us
      </span>
    </a>
  );
}
