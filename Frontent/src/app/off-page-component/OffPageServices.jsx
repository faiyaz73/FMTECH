
import React from "react";
import {
  ArrowUpRight,
  Link2,
  PenTool,
  Users,
  Building2,
  Bookmark,
  Megaphone,
  Search,
  MapPin,
  Sparkles,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "High-Quality Link Building",
    description:
      "Earn relevant and authoritative backlinks that strengthen your website credibility and support organic search growth.",
    icon: Link2,
    featured: true,
  },
  {
    number: "02",
    title: "Guest Posting",
    description:
      "Publish valuable content on relevant websites to build authority, reach new audiences and earn quality backlinks.",
    icon: PenTool,
  },
  {
    number: "03",
    title: "Blogger Outreach",
    description:
      "Connect with relevant bloggers and publishers to create meaningful partnerships and increase brand visibility.",
    icon: Users,
  },
  {
    number: "04",
    title: "Business Directory Submission",
    description:
      "List your business on relevant and trusted directories to improve online presence and business discoverability.",
    icon: Building2,
  },
  {
    number: "05",
    title: "Social Bookmarking",
    description:
      "Share useful content across relevant platforms to improve content discovery and expand your digital reach.",
    icon: Bookmark,
  },
  {
    number: "06",
    title: "Brand Mentions",
    description:
      "Build brand awareness through relevant online mentions, industry conversations and digital relationships.",
    icon: Megaphone,
  },
  {
    number: "07",
    title: "Competitor Backlink Analysis",
    description:
      "Study competitor backlink profiles to identify relevant opportunities and develop a smarter link-building strategy.",
    icon: Search,
  },
  {
    number: "08",
    title: "Local Citation Building",
    description:
      "Maintain consistent business information across trusted local platforms to strengthen local search presence.",
    icon: MapPin,
  },
];

export default function OffPageServices() {
  return (
    <section className="relative overflow-hidden bg-[#0B0D10] py-24 lg:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#A66B25]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[#ED7908]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/10 px-4 py-2">
            <Sparkles size={15} className="text-[#ED7908]" />
            <span className="text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
              Our Off-Page SEO Services
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Powerful SEO Strategies That{" "}
            <span className="text-[#ED7908]">
              Build Lasting Authority.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            From quality link building to brand mentions, we use ethical
            off-page SEO techniques to strengthen your website authority
            and improve its visibility across search engines.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className={`group relative flex min-h-[245px] flex-col overflow-hidden rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-2 ${
                  service.featured
                    ? "border-[#A66B25]/60 bg-gradient-to-br from-[#292016] to-[#17191D] lg:col-span-2"
                    : "border-white/[0.08] bg-[#14171C] hover:border-[#A66B25]/50 hover:bg-[#191C21]"
                }`}
              >
                {/* Number */}
                <div className="absolute right-6 top-6 text-sm font-semibold tracking-widest text-white/20">
                  {service.number}
                </div>

                {/* Icon */}
                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl border border-[#ED7908]/25 bg-[#ED7908]/10 text-[#ED7908] transition-all duration-300 group-hover:bg-[#ED7908] group-hover:text-[#111]">
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div className="mt-auto">
                  <h3 className="mb-3 text-xl font-semibold text-white transition-colors group-hover:text-[#ED7908]">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-400">
                    {service.description}
                  </p>
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#ED7908] transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#15191E] px-7 py-7 sm:flex-row sm:px-10">
          <div>
            <h3 className="text-xl font-semibold text-white sm:text-2xl">
              Ready to Build Your Website Authority?
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Let's create an ethical off-page SEO strategy for your business.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#ED7908] px-6 py-3.5 text-sm font-semibold text-[#111] transition-all hover:bg-[#E6B875]"
          >
            Let's Get Started
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
