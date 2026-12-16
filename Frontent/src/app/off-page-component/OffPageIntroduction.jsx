
import React from "react";
import {
  ArrowUpRight,
  Link2,
  ShieldCheck,
  Globe2,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Build Credibility",
    description: "Strengthen your brand reputation across the web.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Earn Quality Backlinks",
    description: "Gain relevant links from trusted websites.",
    icon: Link2,
  },
  {
    number: "03",
    title: "Expand Online Presence",
    description: "Reach more audiences beyond your own website.",
    icon: Globe2,
  },
];

export default function OffPageIntroduction() {
  return (
    <section className="relative overflow-hidden bg-[#15191E] py-20 md:py-24">

      {/* Background Decoration */}
      <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#A66B25]/10 blur-[130px]" />

      <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#ED7908]/5 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5">

        {/* Main Introduction */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/10 px-4 py-2">
              <Sparkles size={14} className="text-[#ED7908]" />

              <span className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#ED7908]">
                Beyond Your Website
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">

              Grow Your Online
              <span className="block text-[#ED7908]">
                Presence Beyond
              </span>
              Your Website.

            </h2>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#ED7908]" />
              <span className="text-xs font-semibold uppercase tracking-[2px] text-gray-500">
                The Power of Off-Page SEO
              </span>
            </div>

          </div>

          {/* Right Content */}
          <div className="relative">

            <div className="absolute -left-5 top-0 h-full w-[2px] bg-gradient-to-b from-[#ED7908] via-[#ED7908]/30 to-transparent" />

            <p className="text-base leading-8 text-gray-300 md:text-lg">
              Off-page SEO helps your business build credibility, earn
              valuable backlinks, and establish a stronger digital presence
              through strategic activities beyond your website.
            </p>

            <p className="mt-5 text-sm leading-7 text-gray-500">
              From quality link building to brand mentions and digital
              outreach, the right off-page strategy helps search engines
              recognize your website as a trusted and relevant resource.
            </p>

            <a
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#ED7908] transition-all hover:gap-5 hover:text-white"
            >
              Strengthen Your Online Authority
              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

        {/* Benefits Section */}
        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-3">

          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.number}
                className="group flex items-start gap-4 rounded-xl border border-white/[0.07] bg-[#1B2027] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ED7908]/40"
              >

                {/* Icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#ED7908]/20 bg-[#ED7908]/10 text-[#ED7908] transition-all duration-300 group-hover:bg-[#ED7908] group-hover:text-[#111419]">
                  <Icon size={22} />
                </div>

                {/* Text */}
                <div>
                  <span className="text-[10px] font-semibold tracking-widest text-[#ED7908]">
                    {benefit.number}
                  </span>

                  <h3 className="mt-1 text-base font-semibold text-white">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {benefit.description}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom Statement */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#ED7908]/20 bg-[#111419] px-6 py-6 text-center sm:flex-row sm:text-left">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ED7908]/10 text-[#ED7908]">
              <TrendingUp size={20} />
            </div>

            <p className="text-sm font-medium text-gray-300">
              Your online authority is built beyond your website.
            </p>
          </div>

          <span className="text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
            Think Beyond Rankings
          </span>

        </div>

      </div>
    </section>
  );
}
