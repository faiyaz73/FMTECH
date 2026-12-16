
import React from "react";
import {
  Search,
  ClipboardList,
  Palette,
  Code2,
  Rocket,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Understanding Your Requirements",
    description:
      "We understand your business goals, target audience, and project requirements before starting.",
    icon: Search,
    tag: "Discovery",
  },
  {
    number: "02",
    title: "Planning & Strategy",
    description:
      "We create a clear roadmap, define project structure, and plan the right development approach.",
    icon: ClipboardList,
    tag: "Strategy",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description:
      "We design clean, modern, and user-friendly interfaces that make your brand stand out.",
    icon: Palette,
    tag: "Creative",
  },
  {
    number: "04",
    title: "Development & Testing",
    description:
      "We turn designs into functional websites with responsive layouts, speed, and quality testing.",
    icon: Code2,
    tag: "Development",
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "We launch your website and provide ongoing support to keep everything running smoothly.",
    icon: Rocket,
    tag: "Launch",
  },
];

export default function DevelopmentProcess() {
  return (
    <section className="relative overflow-hidden bg-[#111419] py-20 md:py-24">

      {/* Background Effects */}
      <div className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-[#A66B25]/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#D6A15D]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D6A15D]/30 bg-[#D6A15D]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#D6A15D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6A15D]" />
            Our Development Process
          </span>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            From Concept to Launch,
            <span className="block text-[#D6A15D]">
              We Make It Happen.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
            A structured approach to building websites that look exceptional,
            perform smoothly, and help your business grow.
          </p>

        </div>

        {/* Process Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative min-h-[190px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#191E24] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A15D]/40 hover:bg-[#1D232A]"
              >

                {/* Card Background Number */}
                <span className="pointer-events-none absolute -right-1 -top-5 text-8xl font-bold text-white/[0.025] transition-all duration-300 group-hover:text-[#D6A15D]/[0.07]">
                  {step.number}
                </span>

                {/* Top Row */}
                <div className="relative z-10 mb-5 flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6A15D]/20 bg-[#D6A15D]/10 text-[#D6A15D] transition-all duration-300 group-hover:bg-[#D6A15D] group-hover:text-[#111419]">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-semibold tracking-wider text-[#D6A15D]">
                    STEP {step.number}
                  </span>

                </div>

                {/* Content */}
                <div className="relative z-10">

                  <h3 className="mb-2 text-lg font-semibold text-white transition-colors group-hover:text-[#D6A15D]">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-6 text-gray-400">
                    {step.description}
                  </p>

                </div>

                {/* Bottom Tag */}
                <div className="relative z-10 mt-4 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500">
                  <CheckCircle2 size={14} className="text-[#A66B25]" />
                  {step.tag}
                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#D6A15D]/20 bg-[#16110E] px-7 py-7 md:flex-row md:px-10">

          <div>
            <h3 className="text-xl font-semibold text-white md:text-2xl">
              Ready to Build Something Great?
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Let's turn your ideas into a powerful digital experience.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#D6A15D] px-6 py-3 text-sm font-semibold text-[#111419] transition-all duration-300 hover:bg-white"
          >
            Start Your Project
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
}
