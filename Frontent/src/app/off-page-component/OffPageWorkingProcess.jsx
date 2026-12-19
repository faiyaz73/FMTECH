
import React from "react";
import {
  Search,
  BarChart3,
  Target,
  Link2,
  TrendingUp,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Website & Backlink Audit",
    description:
      "We evaluate your website, existing backlinks and SEO health to identify strengths, weaknesses and improvement opportunities.",
    icon: Search,
  },
  {
    number: "02",
    title: "Competitor Analysis",
    description:
      "We analyze competitor backlink profiles, referring domains and industry opportunities to discover potential growth areas potential growth areas.",
    icon: BarChart3,
  },
  {
    number: "03",
    title: "SEO Strategy Planning",
    description:
      "We create a focused off-page SEO roadmap based on your business goals, target audience and industry relevance.",
    icon: Target,
  },
  {
    number: "04",
    title: "Quality Link Building",
    description:
      "We work on relevant backlink opportunities through ethical outreach, guest posting and meaningful partnerships.",
    icon: Link2,
  },
  {
    number: "05",
    title: "Performance Monitoring",
    description:
      "We monitor backlink quality, referring domains and organic visibility to evaluate progress and refine the strategy.",
    icon: TrendingUp,
  },
];

export default function OffPageWorkingProcess() {
  return (
    <section className="relative overflow-hidden bg-[#111419] py-24 lg:py-28">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#ED7908]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#ED7908]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-20 max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/10 px-4 py-2">
            <Sparkles size={15} className="text-[#ED7908]" />
            <span className="text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
              Our Working Process
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            A Strategic Approach to Building{" "}
            <span className="text-[#ED7908]">
              Website Authority.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Our structured off-page SEO process focuses on understanding your
            goals, analyzing competitors, identifying opportunities, and
            building quality backlinks for long-term growth.
          </p>
        </div>

        {/* Desktop Timeline */}
        <div className="relative hidden lg:block">

          {/* Timeline Line */}
          <div className="absolute left-[10%] right-[10%] top-[31px] h-px bg-gradient-to-r from-transparent via-[#ED7908]/70 to-transparent" />

          <div className="grid grid-cols-5 gap-5">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="group relative">

                  {/* Timeline Icon */}
                  <div className="relative z-10 mb-9 flex justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ED7908]/40 bg-[#1B2027] text-[#ED7908] shadow-lg shadow-black/20 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#ED7908] group-hover:bg-[#ED7908] group-hover:text-white">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="min-h-[260px] rounded-2xl border border-white/[0.08] bg-[#191E25] p-5 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#ED7908]/50">
                    <span className="text-sm font-bold tracking-widest text-[#ED7908]">
                      STEP {step.number}
                    </span>

                    <h3 className="mt-4 text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#ED7908]">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-400">
                      {step.description}
                    </p>

                    <div className="mt-5 h-[2px] w-10 bg-[#ED7908] transition-all duration-300 group-hover:w-16" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Timeline */}
        <div className="relative space-y-5 lg:hidden">

          <div className="absolute bottom-12 left-[27px] top-12 w-px bg-gradient-to-b from-[#ED7908] via-[#ED7908]/40 to-transparent" />

          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative flex gap-5"
              >

                {/* Icon */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#ED7908]/40 bg-[#1B2027] text-[#ED7908] transition-all group-hover:bg-[#ED7908] group-hover:text-white">
                  <Icon size={22} />
                </div>

                {/* Content */}
                <div className="flex-1 rounded-xl border border-white/10 bg-[#191E25] p-5 transition-all group-hover:border-[#ED7908]/50">
                  <span className="text-xs font-bold tracking-widest text-[#ED7908]">
                    STEP {step.number}
                  </span>

                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Highlight */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#ED7908]/20 bg-[#191E25] px-7 py-7 text-center sm:flex-row sm:text-left sm:px-10">

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#ED7908]/10 text-[#ED7908]">
              <CheckCircle2 size={25} />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white">
                Every Step Has a Purpose.
              </h3>
              <p className="mt-1 text-sm text-gray-400">
                A structured approach focused on sustainable SEO growth.
              </p>
            </div>
          </div>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[#ED7908] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#ff8c1a]"
          >
            Start Your SEO Journey
            <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
