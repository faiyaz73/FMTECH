
import React from "react";
import {
  ArrowUpRight,
  ClipboardCheck,
  Search,
  Lightbulb,
  Settings2,
  ChartNoAxesCombined,
  Sparkles,
  CheckCircle2,
  CircleDot,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Website SEO Audit",
    description:
      "We analyze your website to identify technical issues, content gaps, and opportunities for better search performance.",
    icon: ClipboardCheck,
    label: "Analyze",
  },
  {
    number: "02",
    title: "Keyword & Competitor Research",
    description:
      "We discover valuable search keywords, understand user intent, and analyze competitors to find ranking opportunities.",
    icon: Search,
    label: "Research",
  },
  {
    number: "03",
    title: "SEO Strategy & Planning",
    description:
      "We develop a customized SEO roadmap with clear priorities, achievable goals, and a long-term growth strategy.",
    icon: Lightbulb,
    label: "Strategize",
  },
  {
    number: "04",
    title: "Optimization & Implementation",
    description:
      "We implement on-page, off-page, technical, and content improvements to strengthen your website's search presence.",
    icon: Settings2,
    label: "Execute",
  },
  {
    number: "05",
    title: "Performance Tracking & Reporting",
    description:
      "We monitor rankings, organic traffic, and conversions to measure progress and continuously improve results.",
    icon: ChartNoAxesCombined,
    label: "Improve",
  },
];

const SeoProcess = () => {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/[0.10] bg-[#0B0D10] py-20 sm:py-24 lg:py-28">

      {/* Top Border */}
      <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#ED7908]/70 to-transparent" />

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#ED7908]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-orange-500/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center lg:mb-20">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/25 bg-[#ED7908]/[0.08] px-4 py-2">
            <Sparkles size={14} className="text-[#ED7908]" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ED7908]">
              Our SEO Process
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Our Proven Process for
            <span className="block text-[#ED7908]">
              Sustainable SEO Growth.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            We follow a structured, data-driven SEO process to identify
            opportunities, improve website performance, and build long-term
            search visibility.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_180px] lg:gap-16">

          {/* LEFT SIDE - Process Boxes */}
          <div className="grid gap-5 sm:grid-cols-2">

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className={`group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#141920] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#ED7908]/50 hover:bg-[#191F27] sm:p-7 ${
                    index === 4 ? "sm:col-span-2" : ""
                  }`}
                >

                  {/* Hover Glow */}
                  <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ED7908]/[0.05] blur-3xl transition-all duration-500 group-hover:bg-[#ED7908]/[0.16]" />

                  {/* Animated Top Border */}
                  <div className="absolute left-0 top-0 h-[2px] w-0 bg-[#ED7908] transition-all duration-500 group-hover:w-full" />

                  <div className="relative">

                    {/* Card Header */}
                    <div className="mb-7 flex items-center justify-between">

                      <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#ED7908]/25 bg-[#ED7908]/[0.08] text-[#ED7908] transition-all duration-300 group-hover:border-[#ED7908] group-hover:bg-[#ED7908] group-hover:text-white">
                        <Icon size={25} strokeWidth={1.7} />
                      </div>

                      <span className="text-sm font-bold tracking-widest text-gray-600 transition-colors group-hover:text-[#ED7908]">
                        / {step.number}
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="mb-4 flex items-center gap-2">
                      <CheckCircle2
                        size={14}
                        className="text-[#ED7908]"
                      />
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ED7908]">
                        {step.label}
                      </span>
                    </div>

                    <h3 className="mb-3 text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#ED7908]">
                      {step.title}
                    </h3>

                    <p className="text-sm leading-7 text-gray-400">
                      {step.description}
                    </p>

                    {/* Footer */}
                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">

                      <span className="text-xs text-gray-600">
                        SEO Workflow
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

          {/* RIGHT SIDE - Vertical Timeline */}
          <div className="relative hidden lg:flex lg:flex-col lg:items-center">

            {/* Timeline Heading */}
            <div className="mb-10 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ED7908]">
                Our Journey
              </span>
              <h3 className="mt-2 text-xl font-semibold text-white">
                5 Simple Steps
              </h3>
            </div>

            {/* Vertical Line */}
            <div className="absolute bottom-4 top-[110px] left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-[#ED7908]/20 via-[#ED7908] to-[#ED7908]/20" />

            {/* Timeline Markers */}
            <div className="relative z-10 flex w-full flex-col items-center gap-[70px]">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="group flex flex-col items-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#ED7908]/50 bg-[#151A20] text-[#ED7908] shadow-[0_0_20px_rgba(237,121,8,0.08)] transition-all duration-300 group-hover:scale-110 group-hover:border-[#ED7908] group-hover:bg-[#ED7908] group-hover:text-white">
                    <CircleDot size={21} />
                  </div>

                  <span className="mt-2 text-[10px] font-bold tracking-widest text-gray-500 transition-colors group-hover:text-[#ED7908]">
                    {step.number}
                  </span>
                </div>
              ))}
            </div>

            {/* Timeline Bottom */}
            <div className="mt-12 text-center">
              <span className="inline-flex rounded-full border border-[#ED7908]/25 bg-[#ED7908]/[0.08] px-4 py-2 text-xs font-medium text-[#ED7908]">
                Growth Begins Here
              </span>
            </div>

          </div>

        </div>

        {/* Bottom Statement */}
        <div className="mt-14 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">

          <span className="h-px w-10 bg-[#ED7908]/50" />

          <p className="text-sm text-gray-400">
            A clear strategy. Consistent execution.{" "}
            <span className="font-semibold text-white">
              Measurable growth.
            </span>
          </p>

          <span className="h-px w-10 bg-[#ED7908]/50" />

        </div>

      </div>
    </section>
  );
};

export default SeoProcess;
