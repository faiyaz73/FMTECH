
"use client";

import React from "react";
import {
  ArrowUpRight,
  Target,
  ShieldCheck,
  BarChart3,
  FileBarChart,
  Users,
  TrendingUp,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Customized SEO Strategies",
    description:
      "SEO plans tailored to your business goals, audience, and competition.",
    icon: Target,
  },
  {
    number: "02",
    title: "White-Hat SEO Techniques",
    description:
      "Ethical SEO practices focused on sustainable search engine growth.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Data-Driven Decisions",
    description:
      "Smart decisions backed by keyword research and performance insights.",
    icon: BarChart3,
  },
  {
    number: "04",
    title: "Transparent Reporting",
    description:
      "Clear reports to track rankings, traffic, and SEO performance.",
    icon: FileBarChart,
  },
  {
    number: "05",
    title: "Experienced SEO Professionals",
    description:
      "A dedicated team focused on improving your online visibility.",
    icon: Users,
  },
  {
    number: "06",
    title: "Long-Term Growth Approach",
    description:
      "Build lasting organic visibility and consistent business growth.",
    icon: TrendingUp,
  },
];

export default function WhyChooseFMTECH() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#0D1015] text-white">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#ED7908]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#ED7908]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-[1600px] px-6 py-16 sm:px-10 md:px-12 lg:px-14 lg:py-24 xl:px-20 2xl:px-24">

        <div className="grid items-stretch gap-12 lg:grid-cols-[60%_35%] lg:gap-[5%]">

          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center">

            {/* Small Label */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ED7908]" />
              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#ED7908]">
                Why Choose FMTECH
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-[700px] text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl xl:text-[45px]">
              Smarter SEO Strategies.
              <span className="mt-2 block text-[#ED7908]">
                Measurable Business Growth.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-[620px] text-base leading-8 text-gray-400">
              We combine technical expertise, data-driven insights, and
              ethical SEO practices to help your business achieve better
              search visibility, attract quality traffic, and generate
              meaningful results.
            </p>

            {/* Trust Points */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <div className="flex items-center gap-3">
                <CheckCircle2 className="shrink-0 text-[#ED7908]" size={19} />
                <span className="text-sm text-gray-300">
                  Result-Oriented Strategies
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle2 className="shrink-0 text-[#ED7908]" size={19} />
                <span className="text-sm text-gray-300">
                  Ethical SEO Practices
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle2 className="shrink-0 text-[#ED7908]" size={19} />
                <span className="text-sm text-gray-300">
                  Transparent Communication
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle2 className="shrink-0 text-[#ED7908]" size={19} />
                <span className="text-sm text-gray-300">
                  Long-Term SEO Growth
                </span>
              </div>

            </div>

            {/* CTA */}
            <div className="mt-10">
              <a
                href="/contact"
                className="group inline-flex items-center gap-3 bg-[#ED7908] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#0B0D10]"
              >
                Let's Grow Your Business
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

          </div>

          {/* RIGHT FEATURES - 3 COLUMNS / 2 ROWS */}
          <div className="flex flex-col justify-center">

            <div className="mb-5 flex items-center gap-3">
              <Sparkles size={17} className="text-[#ED7908]" />
              <span className="text-xs font-semibold uppercase tracking-[2px] text-gray-400">
                What Makes Us Different
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">

              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.number}
                    className="group relative flex min-h-[175px] flex-col overflow-hidden border border-white/10 bg-[#141920] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#ED7908]/60 hover:bg-[#191F27] sm:p-4"
                  >

                    {/* Number */}
                    <span className="absolute right-3 top-2 text-2xl font-bold text-white/[0.06]">
                      {item.number}
                    </span>

                    {/* Icon */}
                    <div className="mb-4 flex h-9 w-9 items-center justify-center border border-[#ED7908]/30 bg-[#ED7908]/10 text-[#ED7908] transition-all duration-300 group-hover:bg-[#ED7908] group-hover:text-white">
                      <Icon size={18} />
                    </div>

                    {/* Title */}
                    <h3 className="mb-2 text-xs font-bold leading-5 text-white sm:text-sm">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[11px] leading-[1.6] text-gray-400 sm:text-xs">
                      {item.description}
                    </p>

                    {/* Arrow */}
                    <div className="absolute bottom-3 right-3 text-[#ED7908] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      <ArrowUpRight size={17} />
                    </div>

                    {/* Bottom Hover Line */}
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#ED7908] transition-all duration-500 group-hover:w-full" />

                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
