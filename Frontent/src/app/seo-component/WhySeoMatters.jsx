
import React from "react";
import {
  ArrowUpRight,
  TrendingUp,
  Search,
  ShieldCheck,
  Target,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Increase Organic Traffic",
    description:
      "Attract more relevant visitors through search engines and create a consistent source of organic traffic.",
    icon: TrendingUp,
  },
  {
    number: "02",
    title: "Improve Google Rankings",
    description:
      "Strengthen your search presence and help your website appear where potential customers are searching.",
    icon: Search,
  },
  {
    number: "03",
    title: "Build Brand Credibility",
    description:
      "Earn customer trust with better visibility, valuable content, and a strong online presence.",
    icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Generate Quality Leads",
    description:
      "Connect with people actively looking for your services and turn relevant searches into business opportunities.",
    icon: Target,
  },
];

const WhySeoMatters = () => {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/[0.10] bg-[#0D1015] py-20 sm:py-24 lg:py-28">

      {/* Top Gradient Border */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[#ED7908]/70 to-transparent" />

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#ED7908]/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-orange-500/[0.06] blur-[120px]" />

      {/* Subtle Background Grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center lg:mb-16">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/25 bg-[#ED7908]/[0.08] px-4 py-2">
            <Sparkles size={14} className="text-[#ED7908]" />

            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ED7908]">
              Why SEO Matters
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Turn Search Visibility
            <span className="block text-[#ED7908]">
              Into Business Growth.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            A strong SEO strategy helps your business reach potential
            customers, build online credibility, and generate consistent
            organic traffic without relying entirely on paid advertising.
          </p>
        </div>

        {/* Benefit Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#12161C] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#ED7908]/50 hover:bg-[#171C23] sm:p-7"
              >

                {/* Card Hover Glow */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ED7908]/[0.06] blur-3xl transition-all duration-500 group-hover:bg-[#ED7908]/[0.16]" />

                {/* Card Top Accent */}
                <div className="absolute left-0 top-0 h-[2px] w-0 bg-[#ED7908] transition-all duration-500 group-hover:w-full" />

                <div className="relative">

                  <div className="mb-9 flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ED7908]/20 bg-[#ED7908]/[0.09] text-[#ED7908] transition-all duration-300 group-hover:border-[#ED7908] group-hover:bg-[#ED7908] group-hover:text-white">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    <span className="text-sm font-semibold tracking-wider text-gray-600 transition-colors group-hover:text-[#ED7908]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mb-3 text-lg font-semibold leading-snug text-white">
                    {item.title}
                  </h3>

                  <p className="min-h-[100px] text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.09] pt-5">

                    <span className="text-xs font-medium uppercase tracking-[0.15em] text-gray-500 transition-colors group-hover:text-[#ED7908]">
                      SEO Advantage
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ED7908]"
                    />
                  </div>

                </div>
              </div>
            );
          })}

        </div>

        {/* Bottom Statement */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">

          <span className="h-px w-10 bg-[#ED7908]/50" />

          <p className="text-sm text-gray-400">
            Better visibility. Stronger credibility.{" "}
            <span className="font-semibold text-white">
              Sustainable growth.
            </span>
          </p>

          <span className="h-px w-10 bg-[#ED7908]/50" />

        </div>

      </div>
    </section>
  );
};

export default WhySeoMatters;
