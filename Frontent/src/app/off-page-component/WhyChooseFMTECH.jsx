
import React from "react";
import {
  ShieldCheck,
  Search,
  Target,
  ChartNoAxesCombined,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  BadgeCheck,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Research-Driven Strategies",
    description:
      "Every campaign starts with competitor research, backlink analysis and industry insights to identify the right growth opportunities.",
    icon: Search,
  },
  {
    number: "02",
    title: "Ethical SEO Practices",
    description:
      "We prioritize relevant websites, natural link acquisition and responsible SEO methods that support long-term website credibility.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Customized SEO Approach",
    description:
      "We develop strategies around your business goals, industry competition and target audience instead of following a one-size-fits-all approach.",
    icon: Target,
  },
  {
    number: "04",
    title: "Transparent Performance Tracking",
    description:
      "We monitor backlink quality, referring domains and organic visibility to understand progress and improve campaign performance.",
    icon: ChartNoAxesCombined,
  },
];

export default function WhyChooseFMTECH() {
  return (
    <section className="relative overflow-hidden bg-[#0B0D10] py-24 lg:py-28">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#ED7908]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#ED7908]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Left Content */}
          <div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/10 px-4 py-2">
              <Sparkles size={15} className="text-[#ED7908]" />
              <span className="text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
                Why Choose FMTECH?
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Make Your Brand Stronger Beyond{" "}
              <span className="text-[#ED7908]">
                Search Rankings.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              At FMTECH, we combine research-driven strategies, ethical
              link-building practices, and continuous performance tracking
              to help your business establish a trusted online presence.
            </p>

            {/* Key Points */}
            <div className="mt-9 space-y-4">
              {[
                "Strategies tailored to your business goals",
                "Quality-focused and ethical link building",
                "Clear reporting and ongoing optimization",
              ].map((point, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#ED7908]"
                  />
                  <span className="text-sm text-gray-300">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded-lg bg-[#ED7908] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#ff8c1a] hover:shadow-lg hover:shadow-[#ED7908]/20"
            >
              Work With FMTECH
              <ArrowUpRight size={18} />
            </a>

          </div>

          {/* Right Content */}
          <div className="relative">

            {/* Top Label */}
            <div className="mb-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/10" />
              <span className="text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
                The FMTECH Advantage
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {reasons.map((reason) => {
                const Icon = reason.icon;

                return (
                  <div
                    key={reason.number}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#151A20] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ED7908]/50 hover:bg-[#1B2027]"
                  >

                    <div className="mb-7 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ED7908]/25 bg-[#ED7908]/10 text-[#ED7908] transition-all duration-300 group-hover:bg-[#ED7908] group-hover:text-white">
                        <Icon size={22} strokeWidth={1.8} />
                      </div>

                      <span className="text-sm font-bold tracking-widest text-white/20">
                        {reason.number}
                      </span>
                    </div>

                    <h3 className="mb-3 text-lg font-semibold text-white transition-colors group-hover:text-[#ED7908]">
                      {reason.title}
                    </h3>

                    <p className="text-sm leading-7 text-gray-400">
                      {reason.description}
                    </p>

                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#ED7908] transition-all duration-500 group-hover:w-full" />

                  </div>
                );
              })}

            </div>

            {/* Trust Strip */}
            <div className="mt-5 flex items-center gap-4 rounded-xl border border-[#ED7908]/20 bg-[#ED7908]/[0.06] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ED7908]/15 text-[#ED7908]">
                <BadgeCheck size={23} />
              </div>

              <div>
                <h4 className="text-sm font-semibold text-white">
                  Built on Trust. Focused on Growth.
                </h4>
                <p className="mt-1 text-xs leading-6 text-gray-400">
                  A thoughtful SEO approach for a stronger digital presence.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
