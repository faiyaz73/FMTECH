
import React from "react";
import {
  ArrowUpRight,
  Link2,
  TrendingUp,
  Globe,
  ShieldCheck,
  Search,
  ExternalLink,
  Network,
  ChartNoAxesCombined,
} from "lucide-react";

export default function OffPageHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0B0D10] text-white">

      {/* Background Effects */}
      <div className="absolute -left-40 top-10 h-[450px] w-[450px] rounded-full bg-[#A66B25]/10 blur-[150px]" />
      <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#ED7908]/10 blur-[150px]" />

      <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:55px_55px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5">

        <div className="grid min-h-[650px] items-center gap-14 py-20 lg:grid-cols-2 lg:gap-10 lg:py-24">

          {/* LEFT CONTENT */}
          <div className="max-w-2xl">

            {/* Label */}
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#ED7908] shadow-[0_0_12px_#ED7908]" />
              <span className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#ED7908]">
                Off-Page SEO Services
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[62px]">

              Build Authority.
              <span className="block text-[#ED7908]">
                Earn Trust.
              </span>
              <span className="block">
                Rank Higher.
              </span>

            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
              Strengthen your website's online authority with strategic
              off-page SEO, quality backlinks, and brand-building strategies
              that improve search visibility and support sustainable
              organic growth.
            </p>

            {/* CTA Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">

              <a
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-[#ED7908] px-7 py-4 text-sm font-semibold text-[#111419] transition-all duration-300 hover:bg-white"
              >
                Grow Your Website
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#our-process"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#ED7908] hover:text-[#ED7908]"
              >
                Explore Our Strategy
                <ArrowUpRight size={17} />
              </a>

            </div>

            {/* Trust Points */}
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <ShieldCheck size={17} className="text-[#ED7908]" />
                Ethical SEO Practices
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Link2 size={17} className="text-[#ED7908]" />
                Quality Link Building
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <TrendingUp size={17} className="text-[#ED7908]" />
                Sustainable Growth
              </div>

            </div>

          </div>

          {/* RIGHT VISUAL */}
          <div className="relative mx-auto w-full max-w-[540px]">

            {/* Outer Glow */}
            <div className="absolute inset-10 rounded-full bg-[#A66B25]/15 blur-[90px]" />

            {/* Main Dashboard */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#15191E] p-5 shadow-2xl sm:p-7">

              {/* Dashboard Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-5">

                <div>
                  <p className="text-xs font-medium text-gray-500">
                    FMTECH / SEO ANALYTICS
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    Authority Overview
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ED7908]/20 bg-[#ED7908]/10 text-[#ED7908]">
                  <ChartNoAxesCombined size={21} />
                </div>

              </div>

              {/* Authority Visual */}
              <div className="relative my-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D10] p-5">

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    Website Authority
                  </span>

                  <span className="rounded-full bg-[#ED7908]/10 px-3 py-1 text-[10px] font-semibold text-[#ED7908]">
                    SEO STRATEGY
                  </span>
                </div>

                {/* Network Visual */}
                <div className="relative flex h-[210px] items-center justify-center">

                  <svg
                    viewBox="0 0 400 210"
                    className="absolute inset-0 h-full w-full"
                    fill="none"
                  >
                    <path d="M200 105 L70 45 M200 105 L330 45 M200 105 L55 155 M200 105 L345 155 M200 105 L200 20 M200 105 L200 190" stroke="#ED7908" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="5 5" />

                    <circle cx="70" cy="45" r="22" fill="#ED7908" fillOpacity=".08" stroke="#ED7908" strokeOpacity=".6" />
                    <circle cx="330" cy="45" r="22" fill="#ED7908" fillOpacity=".08" stroke="#ED7908" strokeOpacity=".6" />
                    <circle cx="55" cy="155" r="22" fill="#ED7908" fillOpacity=".08" stroke="#ED7908" strokeOpacity=".6" />
                    <circle cx="345" cy="155" r="22" fill="#ED7908" fillOpacity=".08" stroke="#ED7908" strokeOpacity=".6" />
                    <circle cx="200" cy="20" r="15" fill="#ED7908" fillOpacity=".08" stroke="#ED7908" strokeOpacity=".6" />
                    <circle cx="200" cy="190" r="15" fill="#ED7908" fillOpacity=".08" stroke="#ED7908" strokeOpacity=".6" />
                  </svg>

                  {/* Center Website Node */}
                  <div className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-2xl border border-[#ED7908]/50 bg-[#1B1B18] shadow-[0_0_45px_rgba(214,161,93,0.12)]">
                    <Globe size={32} className="text-[#ED7908]" />
                    <span className="mt-2 text-xs font-semibold text-white">
                      YOUR WEBSITE
                    </span>
                  </div>

                  {/* Floating Nodes */}
                  <div className="absolute left-[9%] top-[13%] z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#1B2027] text-[#ED7908]">
                    <Link2 size={18} />
                  </div>

                  <div className="absolute right-[9%] top-[13%] z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#1B2027] text-[#ED7908]">
                    <Globe size={18} />
                  </div>

                  <div className="absolute bottom-[12%] left-[5%] z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#1B2027] text-[#ED7908]">
                    <Search size={18} />
                  </div>

                  <div className="absolute bottom-[12%] right-[5%] z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#1B2027] text-[#ED7908]">
                    <Network size={18} />
                  </div>

                </div>

                <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ED7908]" />
                  Connected Digital Authority Network
                </div>

              </div>

              {/* Strategy Cards */}
              <div className="grid grid-cols-3 gap-3">

                <div className="rounded-xl border border-white/10 bg-[#1B2027] p-3">
                  <Link2 size={18} className="mb-3 text-[#ED7908]" />
                  <p className="text-xs font-semibold text-white">
                    Backlinks
                  </p>
                  <p className="mt-1 text-[10px] text-gray-500">
                    Link Building
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#1B2027] p-3">
                  <Globe size={18} className="mb-3 text-[#ED7908]" />
                  <p className="text-xs font-semibold text-white">
                    Branding
                  </p>
                  <p className="mt-1 text-[10px] text-gray-500">
                    Online Presence
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#1B2027] p-3">
                  <TrendingUp size={18} className="mb-3 text-[#ED7908]" />
                  <p className="text-xs font-semibold text-white">
                    Growth
                  </p>
                  <p className="mt-1 text-[10px] text-gray-500">
                    Organic Reach
                  </p>
                </div>

              </div>

              {/* Bottom Label */}
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-[10px] uppercase tracking-widest text-gray-500">
                  Build • Connect • Grow
                </span>

                <span className="text-xs font-semibold text-[#ED7908]">
                  FMTECH
                </span>
              </div>

            </div>

            {/* Floating Badge */}
            <div className="absolute -right-3 top-20 hidden items-center gap-3 rounded-xl border border-white/10 bg-[#20252C] px-4 py-3 shadow-xl sm:flex">

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ED7908]/10 text-[#ED7908]">
                <Link2 size={19} />
              </div>

              <div>
                <p className="text-xs font-semibold text-white">
                  Quality Links
                </p>
                <p className="text-[10px] text-gray-500">
                  Authority Building
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
