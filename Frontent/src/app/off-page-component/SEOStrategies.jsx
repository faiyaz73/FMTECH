
import React from "react";
import {
  Target,
  Link2,
  MessageCircle,
  Handshake,
  ArrowUpRight,
  Check,
  Sparkles,
} from "lucide-react";

const strategies = [
  {
    number: "01",
    title: "Relevance-First Link Building",
    tag: "Quality Over Quantity",
    description:
      "We focus on earning backlinks from websites that are relevant to your industry, audience and business niche.",
    points: [
      "Industry-relevant websites",
      "Contextual backlink opportunities",
      "Natural link acquisition",
    ],
    icon: Target,
  },
  {
    number: "02",
    title: "Authority-Driven Outreach",
    tag: "Build Valuable Connections",
    description:
      "We connect with trusted publishers, bloggers and website owners to discover meaningful collaboration opportunities.",
    points: [
      "Publisher relationship building",
      "Personalized outreach",
      "Relevant guest posting opportunities",
    ],
    icon: Handshake,
  },
  {
    number: "03",
    title: "Brand Visibility & Mentions",
    tag: "Grow Brand Recognition",
    description:
      "We strengthen your digital presence through genuine brand mentions and relevant industry conversations.",
    points: [
      "Brand mention opportunities",
      "Online reputation building",
      "Industry-specific exposure",
    ],
    icon: MessageCircle,
  },
  {
    number: "04",
    title: "Sustainable Link Profile",
    tag: "Long-Term Growth",
    description:
      "We evaluate backlink quality and link profile health to support a natural, relevant and sustainable SEO foundation.",
    points: [
      "Backlink profile monitoring",
      "Competitor link research",
      "Quality-focused link evaluation",
    ],
    icon: Link2,
  },
];

export default function SEOStrategies() {
  return (
    <section className="relative overflow-hidden bg-[#0B0D10] py-24 lg:py-28">

      {/* Background Effects */}
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#A66B25]/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-[#ED7908]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/10 px-4 py-2">
            <Sparkles size={15} className="text-[#ED7908]" />
            <span className="text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
              Our SEO Strategies
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Smart Strategies.{" "}
            <span className="text-[#ED7908]">
              Stronger Digital Authority.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            We focus on relevant websites, quality backlinks, genuine brand
            mentions, and relationship-driven outreach to build a sustainable
            off-page SEO foundation.
          </p>
        </div>

        {/* Strategy Roadmap */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {strategies.map((strategy, index) => {
            const Icon = strategy.icon;

            return (
              <div
                key={strategy.number}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#14191F] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#ED7908]/50 sm:p-9"
              >

                {/* Top Row */}
                <div className="mb-8 flex items-center justify-between">

                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ED7908]/25 bg-[#ED7908]/10 text-[#ED7908] transition-all duration-300 group-hover:bg-[#ED7908] group-hover:text-[#111]">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    <span className="text-xs font-semibold uppercase tracking-wider text-[#ED7908]">
                      {strategy.tag}
                    </span>
                  </div>

                  <span className="text-3xl font-bold text-white/10">
                    {strategy.number}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="mb-3 text-xl font-semibold text-white sm:text-2xl">
                  {strategy.title}
                </h3>

                <p className="max-w-xl text-sm leading-7 text-gray-400">
                  {strategy.description}
                </p>

                {/* Strategy Points */}
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {strategy.points.map((point, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Check size={15} className="shrink-0 text-[#ED7908]" />
                      <span className="text-xs text-gray-300 sm:text-sm">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#ED7908] transition-all duration-500 group-hover:w-full" />

                {/* Background Number */}
                <span className="pointer-events-none absolute -bottom-12 -right-2 text-[130px] font-black leading-none text-white/[0.015]">
                  {index + 1}
                </span>
              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#ED7908]/20 bg-gradient-to-r from-[#241D15] to-[#17191D] p-7 sm:flex-row sm:items-center sm:px-10 sm:py-8">

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
              A Smarter Approach to SEO
            </p>

            <h3 className="text-xl font-semibold text-white sm:text-2xl">
              Let's Build Your Long-Term SEO Foundation.
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Strategies built around relevance, trust and sustainable growth.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#ED7908] px-6 py-3.5 text-sm font-semibold text-[#111] transition-all hover:bg-[#E6B875]"
          >
            Discuss Your Strategy
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
}
