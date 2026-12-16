
import React from "react";
import {
  ShieldCheck,
  TrendingUp,
  Globe2,
  Users,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Build Website Authority",
    description:
      "Earn relevant backlinks from trusted websites to strengthen your domain credibility and online authority.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Improve Search Visibility",
    description:
      "Build a stronger online presence that helps your website gain visibility across relevant search results.",
    icon: TrendingUp,
  },
  {
    number: "03",
    title: "Strengthen Brand Reputation",
    description:
      "Create meaningful brand mentions and industry connections that help people recognize and trust your business.",
    icon: Globe2,
  },
  {
    number: "04",
    title: "Reach the Right Audience",
    description:
      "Connect with relevant websites and audiences to attract more qualified visitors to your business.",
    icon: Users,
  },
];

export default function WhyOffPageSEO() {
  return (
    <section className="relative overflow-hidden bg-[#15191E] py-24 lg:py-28">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#A66B25]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#ED7908]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/10 px-4 py-2">
              <Sparkles size={15} className="text-[#ED7908]" />
              <span className="text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
                Why Off-Page SEO Matters
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Your Website Needs More Than Just{" "}
              <span className="text-[#ED7908]">Great Content.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              A strong online reputation and relevant backlinks help search
              engines understand your website's credibility, authority, and
              relevance in your industry.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500">
              Off-page SEO goes beyond your website. It builds trust,
              strengthens your digital reputation and helps your business
              create a stronger presence across the web.
            </p>

            {/* Key Points */}
            <div className="mt-8 space-y-4">
              {[
                "Build credibility beyond your website",
                "Earn relevant and quality backlinks",
                "Strengthen your brand's digital presence",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#ED7908]"
                  />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="/contact"
              className="mt-10 inline-flex items-center gap-3 rounded-lg bg-[#ED7908] px-7 py-4 text-sm font-semibold text-[#111] transition-all duration-300 hover:bg-[#E6B875] hover:shadow-lg hover:shadow-[#ED7908]/10"
            >
              Build Your Online Authority
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Right Benefits */}
          <div className="relative">

            {/* Decorative Line */}
            <div className="absolute bottom-10 left-[23px] top-10 hidden w-px bg-gradient-to-b from-[#ED7908]/60 via-[#ED7908]/20 to-transparent sm:block" />

            <div className="space-y-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.number}
                    className="group relative flex gap-5 rounded-2xl border border-white/[0.08] bg-[#1C2229] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ED7908]/40 hover:bg-[#20262D] sm:p-7"
                  >
                    {/* Icon */}
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#ED7908]/25 bg-[#ED7908]/10 text-[#ED7908] transition-all duration-300 group-hover:bg-[#ED7908] group-hover:text-[#111]">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-[#ED7908]">
                          {benefit.title}
                        </h3>

                        <span className="text-xs font-semibold tracking-widest text-white/25">
                          {benefit.number}
                        </span>
                      </div>

                      <p className="text-sm leading-7 text-gray-400">
                        {benefit.description}
                      </p>
                    </div>

                    {/* Hover Accent */}
                    <div className="absolute bottom-0 left-6 right-6 h-px scale-x-0 bg-[#ED7908]/60 transition-transform duration-300 group-hover:scale-x-100" />
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* Bottom Highlight */}
        <div className="mt-20 border-t border-white/10 pt-8">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
                Beyond Your Website
              </p>
              <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                Build Trust. Grow Authority. Get Noticed.
              </h3>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span className="h-2 w-2 rounded-full bg-[#ED7908]" />
              Ethical & Sustainable SEO Strategies
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
