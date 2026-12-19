
"use client";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const socialLinks = [
  { name: "Facebook", icon: FaFacebookF, url: "https://facebook.com" },
  { name: "Instagram", icon: FaInstagram, url: "https://instagram.com" },
  { name: "LinkedIn", icon: FaLinkedinIn, url: "https://linkedin.com" },
  { name: "YouTube", icon: FaYoutube, url: "https://youtube.com" },
];

export default function SocialLinks() {
  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-[999] animate-socialSlide">

      {/* Parent - Fixed Width */}
      <div className="flex flex-col gap-2 w-[50px] p-2 bg-[#111318]/90 backdrop-blur-xl border border-white/10 border-l-0 rounded-r-2xl shadow-xl">

        {socialLinks.map(({ name, icon: Icon, url }) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="social-icon rounded-xl text-white/80 bg-white/[0.03] border border-white/5 hover:bg-[#ED7908] hover:text-white hover:border-[#ED7908] hover:shadow-[0_5px_20px_rgba(237,121,8,0.35)]"
          >
            <Icon size={15} />

            <span className="social-name text-sm font-semibold">
              {name}
            </span>
          </a>
        ))}

      </div>
    </div>
  );
}
