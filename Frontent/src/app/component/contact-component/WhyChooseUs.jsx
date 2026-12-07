
"use client";

import React from "react";
import {
  Users,
  Lightbulb,
  TrendingUp,
  Headset,
  ArrowUpRight,
} from "lucide-react";

const chooseUsData = [
  {
    id: 1,
    title: "Expert Team",
    description:
      "A dedicated team focused on delivering quality digital solutions.",
    icon: Users,
    number: "01",
  },
  {
    id: 2,
    title: "Creative Solutions",
    description:
      "Innovative ideas and strategies tailored to your business needs.",
    icon: Lightbulb,
    number: "02",
  },
  {
    id: 3,
    title: "Growth Focused",
    description:
      "Solutions designed to strengthen your online presence.",
    icon: TrendingUp,
    number: "03",
  },
  {
    id: 4,
    title: "Reliable Support",
    description:
      "Clear communication and ongoing project assistance.",
    icon: Headset,
    number: "04",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-[#F8F5F0] px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-block text-sm font-bold tracking-[0.25em] text-[#A66B25]">
            WHY WORK WITH US
          </span>

          <h2 className="mb-5 text-3xl font-bold text-[#16110E] sm:text-4xl lg:text-5xl">
            Your Vision, Our{" "}
            <span className="text-[#A66B25]">
              Digital Expertise
            </span>
          </h2>

          <p className="text-sm leading-7 text-gray-600 sm:text-base">
            We combine creativity, technology, and strategic thinking to
            deliver digital solutions that help businesses grow, connect
            with customers, and achieve their goals.
          </p>
        </div>

        {/* Icon Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {chooseUsData.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl border border-[#E9E1D7] bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#A66B25]/50 hover:shadow-xl"
              >
                {/* Number */}
                <span className="absolute right-6 top-6 text-sm font-bold text-gray-300">
                  {item.number}
                </span>

                {/* Icon Box */}
                <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#A66B25]/10 text-[#A66B25] transition-all duration-500 group-hover:bg-[#A66B25] group-hover:text-white group-hover:rotate-3">
                  <Icon size={38} strokeWidth={1.7} />
                </div>

                {/* Content */}
                <h3 className="mb-3 text-xl font-bold text-[#16110E] transition-colors duration-300 group-hover:text-[#A66B25]">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-gray-600">
                  {item.description}
                </p>

                {/* Bottom Icon */}
                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                  <span className="text-xs font-semibold tracking-wider text-gray-400">
                    FMTECH
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-[#A66B25] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
