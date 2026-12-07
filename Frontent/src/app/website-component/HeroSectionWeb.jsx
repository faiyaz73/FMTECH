
"use client";

import React, { useEffect, useState } from "react";
import {
  MessageCircle,
  Phone,
  ArrowUpRight,
  Star,
  Check,
} from "lucide-react";

const businessTypes = [
  "restaurant",
  "salon",
  "clinic",
  "café",
  "gym",
  "real estate",
];

export default function HeroSectionWeb() {
  const [businessIndex, setBusinessIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBusinessIndex((prev) => (prev + 1) % businessTypes.length);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#0B0D10] py-12 sm:py-14 lg:py-16">
      {/* Background Glows */}
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#E64A19]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#FF4500]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[70%_30%] lg:gap-0 lg:px-10 xl:px-14">

        {/* LEFT CONTENT - 70% */}
        <div className="w-full max-w-[850px] text-center lg:pr-12 lg:text-left xl:pr-16">

          {/* Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E64A19]/30 bg-[#E64A19]/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FF4500]" />
            <span className="text-[10px] font-semibold tracking-[2px] text-[#FF805B] sm:text-[11px]">
              DELHI NCR • BUSINESS WEBSITES
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[48px] xl:text-[58px]">
            Business Website in
            <br className="hidden sm:block" />
            Delhi, Live in{" "}
            <span className="relative inline-block whitespace-nowrap">
              7 Days
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 180 15"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  className="brush-line"
                  d="M3 10C45 2 115 2 176 8"
                  stroke="#E64A19"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Description */}
          <div className="mx-auto mt-5 max-w-[600px] space-y-2 text-sm leading-6 text-[#A1A1AA] sm:text-base sm:leading-7 lg:mx-0">
            <p>
              Five pages, hand-coded, mobile-first. The code, the hosting and
              every login in your name from day one.
            </p>

            <p className="flex flex-wrap items-center justify-center gap-x-1 lg:justify-start">
              <span>Built for a</span>

              <span
                key={businessIndex}
                className="business-change font-semibold text-[#FF7043]"
              >
                {businessTypes[businessIndex]}
              </span>

              <span>
                — with a free written audit first, inside two working days.
              </span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="https://wa.me/917379622151"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#E64A19] px-7 py-5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#FF5722] hover:shadow-[0_10px_35px_rgba(230,74,25,0.25)] sm:w-auto"
            >
              <MessageCircle size={19} />
              Get a free quote
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="tel:+918130160306"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/15 px-7 py-5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E64A19] hover:text-[#FF7043] sm:w-auto"
            >
              <Phone size={17} />
              Call +91 7379622151
            </a>
          </div>

          {/* Social Proof */}
          <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:gap-3 lg:justify-start">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={15}
                  fill="#FACC15"
                  stroke="#FACC15"
                />
              ))}
            </div>

            <p className="text-xs text-[#A1A1AA] sm:text-sm">
              <span className="font-semibold text-white">5.0</span>
              {" · "}50+ Google reviews
              {" · "}Najafgarh, New Delhi
            </p>
          </div>
        </div>

        {/* RIGHT DESIGN - 30% */}
        <div className="mx-auto w-full max-w-[350px] lg:max-w-[340px] lg:pl-3 xl:max-w-[370px]">

          <div className="browser-float relative">

            {/* Browser Outer Box */}
            <div className="browser-box overflow-hidden rounded-2xl border border-white/10 bg-[#121519] shadow-[0_25px_70px_rgba(0,0,0,0.5)]">

              {/* Browser Topbar */}
              <div className="flex items-center gap-2 border-b border-white/10 bg-[#191D22] px-3 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />

                <div className="ml-2 flex-1 rounded-md border border-white/5 bg-[#0E1115] px-2 py-1.5 text-center text-[9px] text-[#777D86]">
                  your-business.com
                </div>
              </div>

              {/* Browser Content */}
              <div className="space-y-3 p-3 sm:p-4">

                {/* Preview Header */}
                <div className="flex items-center justify-between">
                  <div className="animated-bar h-2.5 w-16 rounded-full bg-white/80" />

                  <div className="flex gap-1.5">
                    <div className="animated-bar h-1.5 w-6 rounded-full bg-white/20" />
                    <div className="animated-bar delay-1 h-1.5 w-6 rounded-full bg-white/20" />
                    <div className="animated-bar delay-2 h-1.5 w-6 rounded-full bg-white/20" />
                  </div>
                </div>

                {/* Main Website Preview */}
                <div className="preview-panel relative overflow-hidden rounded-xl border border-[#E64A19]/30 bg-gradient-to-br from-[#25201E] to-[#151719] p-4">

                  {/* Moving Border Glow */}
                  <div className="border-glow pointer-events-none absolute inset-0 rounded-xl" />

                  <div className="relative z-10">

                    <div className="mb-3 inline-flex rounded-full border border-[#E64A19]/30 bg-[#E64A19]/10 px-2.5 py-1">
                      <span className="text-[7px] font-semibold tracking-widest text-[#FF805B]">
                        LIVE WEBSITE PREVIEW
                      </span>
                    </div>

                    {/* Animated Heading Bars */}
                    <div className="space-y-2">
                      <div className="animated-bar h-3.5 w-[90%] rounded bg-white/90" />
                      <div className="animated-bar delay-1 h-3.5 w-[68%] rounded bg-white/90" />
                      <div className="animated-bar delay-2 mt-3 h-2 w-[95%] rounded bg-white/25" />
                      <div className="animated-bar delay-3 h-2 w-[75%] rounded bg-white/25" />
                    </div>

                    {/* Animated CTA */}
                    <div className="mt-4 flex items-center gap-2">
                      <div className="animated-button h-7 w-20 rounded-md bg-[#E64A19]" />
                      <div className="h-7 w-16 rounded-md border border-white/20" />
                    </div>
                  </div>
                </div>

                {/* Website Cards */}
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="preview-card rounded-lg border border-white/10 bg-[#1B2025] p-2"
                      style={{ animationDelay: `${item * 0.35}s` }}
                    >
                      <div className="animated-image mb-2 h-9 rounded-md bg-gradient-to-br from-[#63301F] to-[#24282D]" />

                      <div className="animated-bar mb-1.5 h-1.5 w-full rounded bg-white/50" />

                      <div className="animated-bar delay-2 h-1 w-3/4 rounded bg-white/20" />
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-white/10 pt-3">
                  <div className="animated-bar h-1.5 w-16 rounded-full bg-white/20" />
                  <div className="animated-bar delay-2 h-1.5 w-10 rounded-full bg-white/15" />
                </div>
              </div>
            </div>

            {/* Floating Tag */}
            <div className="floating-tag absolute -right-2 top-12 rounded-lg border border-[#E64A19]/30 bg-[#17191D] px-2.5 py-2 shadow-xl sm:-right-3">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E64A19]/15 text-[#FF7043]">
                  <Check size={12} />
                </span>

                <span className="text-[9px] font-semibold text-white">
                  Project Ready
                </span>
              </div>
            </div>

            {/* Bottom Label */}
            <div className="mt-4 flex items-center justify-center gap-2 text-center text-[9px] font-bold tracking-[1.5px] text-[#A1A1AA]">
              <span className="text-[#FF7043]">DAY 1 WIREFRAME</span>
              <ArrowUpRight size={12} />
              <span className="text-white">DAY 7 LIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* ALL ANIMATIONS */}
      <style jsx>{`
        .browser-float {
          animation: browserFloat 5s ease-in-out infinite;
        }

        .browser-box {
          animation: boxGlow 4s ease-in-out infinite;
        }

        .preview-panel {
          animation: panelMove 5s ease-in-out infinite;
        }

        .border-glow {
          background: linear-gradient(
            120deg,
            transparent 20%,
            rgba(230, 74, 25, 0.16) 45%,
            transparent 70%
          );
          background-size: 200% 200%;
          animation: borderSweep 3s linear infinite;
        }

        .animated-bar {
          animation: barMove 2.5s ease-in-out infinite;
          transform-origin: left;
        }

        .delay-1 {
          animation-delay: 0.3s;
        }

        .delay-2 {
          animation-delay: 0.6s;
        }

        .delay-3 {
          animation-delay: 0.9s;
        }

        .animated-button {
          animation: buttonGlow 2s ease-in-out infinite;
        }

        .animated-image {
          animation: imageMove 3s ease-in-out infinite;
        }

        .preview-card {
          animation: cardFloat 4s ease-in-out infinite;
        }

        .floating-tag {
          animation: tagFloat 3.5s ease-in-out infinite;
        }

        .business-change {
          display: inline-block;
          animation: wordChange 0.5s ease both;
        }

        .brush-line {
          stroke-dasharray: 190;
          stroke-dashoffset: 190;
          animation: drawBrush 2s ease forwards;
        }

        @keyframes browserFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes boxGlow {
          0%, 100% {
            border-color: rgba(255, 255, 255, 0.1);
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.5);
          }
          50% {
            border-color: rgba(230, 74, 25, 0.35);
            box-shadow: 0 25px 70px rgba(230, 74, 25, 0.1);
          }
        }

        @keyframes panelMove {
          0%, 100% {
            transform: perspective(800px) rotateY(0deg);
          }
          50% {
            transform: perspective(800px) rotateY(-3deg);
          }
        }

        @keyframes borderSweep {
          0% {
            background-position: 200% 0;
          }
          100% {
            background-position: -200% 0;
          }
        }

        @keyframes barMove {
          0%, 100% {
            opacity: 0.55;
            transform: scaleX(0.82);
          }
          50% {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        @keyframes buttonGlow {
          0%, 100% {
            box-shadow: 0 0 0 rgba(230, 74, 25, 0);
          }
          50% {
            box-shadow: 0 0 18px rgba(230, 74, 25, 0.45);
          }
        }

        @keyframes imageMove {
          0%, 100% {
            filter: brightness(0.8);
            transform: scale(1);
          }
          50% {
            filter: brightness(1.2);
            transform: scale(1.03);
          }
        }

        @keyframes cardFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @keyframes tagFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        @keyframes wordChange {
          from {
            opacity: 0;
            transform: translateY(7px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes drawBrush {
          to {
            stroke-dashoffset: 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .browser-float,
          .browser-box,
          .preview-panel,
          .border-glow,
          .animated-bar,
          .animated-button,
          .animated-image,
          .preview-card,
          .floating-tag,
          .business-change,
          .brush-line {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
