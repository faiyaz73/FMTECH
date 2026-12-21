
"use client";

import React from "react";
import {
  ArrowUpRight,
  Search,
  TrendingUp,
  BarChart3,
  MousePointerClick,
  Globe,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function SeoHero() {
  const trustPoints = [
    "Data-Driven Strategies",
    "SEO-Focused Approach",
    "Sustainable Growth",
  ];

  const chartData = [30, 45, 38, 58, 50, 72, 65, 88, 78, 100];

  return (
    <section className="relative overflow-hidden bg-[#0B0D10] text-white">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#ED7908]/10 blur-[140px]" />

      <div className="pointer-events-none absolute -bottom-20 right-0 h-[350px] w-[350px] rounded-full bg-orange-600/10 blur-[130px]" />

      {/* Main Container */}
      <div className="relative mx-auto max-w-[1600px] px-6 py-14 sm:px-8 lg:px-12 lg:py-20 xl:px-16">

        {/* 60% - 40% Layout */}
        <div className="grid items-center gap-10 lg:grid-cols-[60%_40%] lg:gap-0">

          {/* LEFT CONTENT - 60% */}
          <div className="w-full lg:pr-12 xl:pr-16">

            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/10 px-4 py-2">

              <Sparkles size={15} className="text-[#ED7908]" />

              <span className="text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
                Digital Growth Through SEO
              </span>

            </div>

            {/* Main Heading */}
            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl lg:text-[48px] xl:text-[53px]">

              Rank Higher. Get Found.

              <br />

              <span className="text-[#ED7908]">
                Grow Your Business.
              </span>

            </h1>

            {/* Subheading */}
            <h2 className="mt-5 max-w-2xl text-xl font-semibold leading-relaxed text-gray-200 sm:text-2xl">

              Professional SEO Strategies That Drive Real Business Growth.

            </h2>

            {/* Description */}
            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">

              Drive more organic traffic, improve Google search rankings,
              and attract the right customers with result-driven SEO
              strategies designed to grow your business online.

            </p>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-4">

              <a
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-lg bg-[#ED7908] px-6 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_30px_rgba(237,121,8,0.25)]"
              >

                Get Free SEO Audit

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />

              </a>

              <a
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#ED7908] hover:text-[#ED7908]"
              >

                Let's Grow Your Business

                <ArrowUpRight size={18} />

              </a>

            </div>

            {/* Trust Points */}
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3">

              {trustPoints.map((item, index) => (

                <div
                  key={index}
                  className="flex items-center gap-2 text-sm text-gray-400"
                >

                  <CheckCircle2
                    size={16}
                    className="shrink-0 text-[#ED7908]"
                  />

                  {item}

                </div>

              ))}

            </div>

          </div>

          {/* RIGHT VISUAL - 40% */}
          <div className="relative mx-auto w-full max-w-[460px] lg:ml-auto lg:pl-6 xl:pl-10">

            {/* Main Dashboard */}
            <div className="relative rounded-2xl border border-white/10 bg-[#12161B] p-4 shadow-2xl sm:p-5">

              {/* Dashboard Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">

                <div>

                  <p className="text-[10px] font-medium uppercase tracking-widest text-gray-500">
                    SEO Performance
                  </p>

                  <h3 className="mt-1 text-base font-bold text-white">
                    Organic Growth
                  </h3>

                </div>

                <div className="rounded-lg border border-[#ED7908]/20 bg-[#ED7908]/10 p-2.5">

                  <BarChart3
                    size={20}
                    className="text-[#ED7908]"
                  />

                </div>

              </div>

              {/* Search Bar */}
              <div className="mt-4 rounded-xl border border-white/10 bg-[#0B0D10] p-3">

                <div className="flex items-center gap-3">

                  <Search
                    size={17}
                    className="text-[#ED7908]"
                  />

                  <span className="text-xs text-gray-400">
                    Your Business on Google
                  </span>

                </div>

                <div className="mt-3 flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2.5">

                  <span className="text-xs text-gray-300">
                    Search Visibility
                  </span>

                  <span className="text-[10px] text-[#ED7908]">
                    SEO Optimized
                  </span>

                </div>

              </div>

              {/* Metrics */}
              <div className="mt-3 grid grid-cols-2 gap-3">

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">

                  <div className="flex items-center gap-2 text-gray-400">

                    <Globe size={15} />

                    <span className="text-[10px]">
                      Organic Traffic
                    </span>

                  </div>

                  <p className="mt-2 text-xl font-bold text-white">
                    Growth
                  </p>

                  <p className="mt-1 text-[10px] text-[#ED7908]">
                    Relevant Visitors
                  </p>

                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">

                  <div className="flex items-center gap-2 text-gray-400">

                    <TrendingUp size={15} />

                    <span className="text-[10px]">
                      Search Rankings
                    </span>

                  </div>

                  <p className="mt-2 text-xl font-bold text-white">
                    Visibility
                  </p>

                  <p className="mt-1 text-[10px] text-[#ED7908]">
                    Better Presence
                  </p>

                </div>

              </div>

              {/* Growth Chart */}
              <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">

                <div className="flex items-center justify-between">

                  <p className="text-xs font-semibold text-white">
                    Organic Growth Strategy
                  </p>

                  <TrendingUp
                    size={16}
                    className="text-[#ED7908]"
                  />

                </div>

                <div className="mt-4 flex h-20 items-end gap-2">

                  {chartData.map((height, index) => (

                    <div
                      key={index}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-[#ED7908]/30 to-[#ED7908] transition-all duration-300 hover:opacity-70"
                      style={{ height: `${height}%` }}
                    />

                  ))}

                </div>

                <div className="mt-2 flex justify-between text-[9px] text-gray-500">

                  <span>Strategy</span>
                  <span>Optimization</span>
                  <span>Growth</span>

                </div>

              </div>

              {/* Bottom Info */}
              <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#ED7908]/20 bg-[#ED7908]/5 p-3">

                <div className="shrink-0 rounded-lg bg-[#ED7908]/15 p-2">

                  <MousePointerClick
                    size={17}
                    className="text-[#ED7908]"
                  />

                </div>

                <div>

                  <p className="text-xs font-semibold text-white">
                    Turn Searches Into Customers
                  </p>

                  <p className="mt-1 text-[10px] text-gray-400">
                    Build Visibility. Earn Trust. Drive Growth.
                  </p>

                </div>

              </div>

            </div>

            {/* Decorative Glow */}
            <div className="pointer-events-none absolute -bottom-6 -right-6 -z-10 h-32 w-32 rounded-full bg-[#ED7908]/20 blur-[70px]" />

          </div>

        </div>

      </div>

    </section>
  );
}
