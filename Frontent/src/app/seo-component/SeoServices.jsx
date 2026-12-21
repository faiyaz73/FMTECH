
import React from "react";
import {
  ArrowUpRight,
  FileSearch,
  Link2,
  Gauge,
  MapPin,
  Search,
  FileText,
  Sparkles,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "On-Page SEO",
    description:
      "Optimize website content, meta tags, headings, URLs, and internal linking to improve relevance and search visibility.",
    icon: FileSearch,
    tag: "Website Optimization",
  },
  {
    number: "02",
    title: "Off-Page SEO",
    description:
      "Build website authority through quality backlinks, strategic outreach, digital PR, and brand mentions.",
    icon: Link2,
    tag: "Authority Building",
  },
  {
    number: "03",
    title: "Technical SEO",
    description:
      "Improve website speed, crawling, indexing, mobile usability, and technical performance.",
    icon: Gauge,
    tag: "Technical Performance",
  },
  {
    number: "04",
    title: "Local SEO",
    description:
      "Improve local visibility through Google Business Profile optimization, local keywords, and citations.",
    icon: MapPin,
    tag: "Local Visibility",
  },
  {
    number: "05",
    title: "Keyword Research",
    description:
      "Discover relevant keywords with strong search intent, realistic ranking opportunities, and business potential.",
    icon: Search,
    tag: "Search Strategy",
  },
  {
    number: "06",
    title: "Content SEO",
    description:
      "Create and optimize valuable, search-friendly content that answers user questions and attracts your target audience.",
    icon: FileText,
    tag: "Content Strategy",
  },
];

const SeoServices = () => {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/[0.14] bg-[#171A20] py-20 sm:py-24 lg:py-28">

      {/* Top Orange Divider */}
      <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#ED7908] to-transparent opacity-80" />

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#ED7908]/[0.07] blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-500/[0.06] blur-[130px]" />

      {/* Background Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center lg:mb-16">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/[0.09] px-4 py-2">
            <Sparkles size={14} className="text-[#ED7908]" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ED7908]">
              Our SEO Services
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Complete SEO Solutions
            <span className="block text-[#ED7908]">
              to Dominate Search Results.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            From technical improvements to content optimization and authority
            building, we provide comprehensive SEO solutions that help your
            website perform better across search engines.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.10] bg-[#1D222A] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#ED7908]/60 hover:bg-[#222832] sm:p-8"
              >

                {/* Hover Glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#ED7908]/[0.05] blur-3xl transition-all duration-500 group-hover:bg-[#ED7908]/[0.18]" />

                {/* Animated Top Line */}
                <div className="absolute left-0 top-0 h-[2px] w-0 bg-[#ED7908] transition-all duration-500 group-hover:w-full" />

                <div className="relative">

                  {/* Card Header */}
                  <div className="mb-8 flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#ED7908]/25 bg-[#ED7908]/[0.09] text-[#ED7908] transition-all duration-300 group-hover:border-[#ED7908] group-hover:bg-[#ED7908] group-hover:text-white">
                      <Icon size={25} strokeWidth={1.7} />
                    </div>

                    <span className="text-sm font-semibold tracking-wider text-gray-500 transition-colors group-hover:text-[#ED7908]">
                      / {service.number}
                    </span>
                  </div>

                  {/* Card Content */}
                  <h3 className="mb-3 text-xl font-semibold text-white transition-colors duration-300 group-hover:text-[#ED7908]">
                    {service.title}
                  </h3>

                  <p className="min-h-[84px] text-sm leading-7 text-gray-400">
                    {service.description}
                  </p>

                  {/* Card Footer */}
                  <div className="mt-7 flex items-center justify-between border-t border-white/[0.10] pt-5">

                    <span className="text-xs font-medium uppercase tracking-[0.12em] text-gray-500">
                      {service.tag}
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] text-gray-400 transition-all duration-300 group-hover:border-[#ED7908] group-hover:bg-[#ED7908] group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </div>

                  </div>
                </div>
              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#ED7908]/30 bg-[#20252D] px-6 py-8 text-center sm:flex-row sm:px-9 sm:text-left">

          <div>
            <h3 className="text-xl font-semibold text-white">
              Ready to improve your search rankings?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Let's build an SEO strategy that supports your business growth.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#ED7908] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#D96C05] hover:shadow-[0_0_25px_rgba(237,121,8,0.25)]"
          >
            Discuss Your SEO Goals
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
};

export default SeoServices;
