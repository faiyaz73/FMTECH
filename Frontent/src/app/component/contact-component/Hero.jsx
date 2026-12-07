
import React from 'react';
import Link from 'next/link';
export default function ContactHero() {
  return (
    <section className="relative w-full verflow-hidden m-0 p-0 leading-none">

      {/* Responsive Full Image */}
      <img
        src="/Build%20Something%20Great%20Together.png"
        alt="FMTECH Contact Us"
        className="w-full h-auto block"
      />

      {/* Buttons */}
      <div className="absolute bottom-[5%] left-[5%] z-10 flex flex-wrap items-center gap-2 sm:gap-4">

        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-3 py-2 sm:px-5 sm:py-3 md:px-7 md:py-4 bg-[#A66B25] hover:bg-[#8D581D] text-white text-[10px] sm:text-sm md:text-base font-semibold rounded-md transition-all duration-300 shadow-lg"
        >
          Get In Touch
        </Link>

        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-3 py-2 sm:px-5 sm:py-3 md:px-7 md:py-4 border border-white text-white hover:bg-white hover:text-[#16110E] text-[10px] sm:text-sm md:text-base font-semibold rounded-md transition-all duration-300"
        >
          Book a Free Consultation
        </Link>

      </div>



    </section>
  );
}
