"use client"
import {
  Code2,
  ShoppingCart,
  Megaphone,
  Search,
  Layers3,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "We create modern, responsive, and user-friendly websites that strengthen your brand identity and help your business grow online.",
    icon: Code2,
    tag: "Modern Web Solutions",
  },
  {
    number: "02",
    title: "E-Commerce Development",
    description:
      "Build powerful online stores with seamless shopping experiences, secure functionality, and scalable e-commerce solutions.",
    icon: ShoppingCart,
    tag: "Online Store Solutions",
  },
  {
    number: "03",
    title: "Digital Marketing",
    description:
      "Reach your target audience, increase brand awareness, and generate quality leads with strategic digital marketing campaigns.",
    icon: Megaphone,
    tag: "Business Growth",
  },
  {
    number: "04",
    title: "Search Engine Optimization",
    description:
      "Improve your search engine visibility, attract organic traffic, and connect with customers actively looking for your services.",
    icon: Search,
    tag: "Organic Growth",
  },
  {
    number: "05",
    title: "Software Development",
    description:
      "Transform your ideas into reliable software solutions designed to streamline business operations and solve real-world challenges.",
    icon: Layers3,
    tag: "Custom Technology",
  },
];
export default function AboutOurCoreServices() {
  return (
    <section className="relative overflow-hidden bg-[#F8F6F3] py-10 md:py-18">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#A66B25]/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#16110E]/[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">

        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A66B25]/20 bg-white px-5 py-2">
            <Sparkles size={15} className="text-[#A66B25]" />
            <span className="text-xs font-bold uppercase tracking-[2.5px] text-[#A66B25]">
              What We Do
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight text-[#16110E] sm:text-4xl md:text-5xl">
            Complete Digital Solutions
            <span className="block text-[#A66B25]">
              Under One Roof
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
            Everything your business needs to build a strong
            digital identity, reach the right audience, and
            grow online with innovative technology and smart strategies.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-[#A66B25]" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={service.number}
                className={`service-card group relative flex flex-col overflow-hidden rounded-2xl border border-[#E9E2D9] bg-white p-7 shadow-[0_8px_30px_rgba(22,17,14,0.04)] transition-all duration-500 hover:-translate-y-3 hover:border-[#A66B25]/50 hover:shadow-[0_20px_45px_rgba(22,17,14,0.12)] md:p-8 lg:col-span-2 ${
                  index === 3
                    ? "lg:col-start-2"
                    : index === 4
                    ? "lg:col-start-4"
                    : ""
                }`}
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >

                {/* Top Decorative Line */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-[#A66B25] transition-all duration-500 group-hover:w-full" />

                {/* Number */}
                <div className="mb-7 flex items-center justify-between">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16110E] text-[#E9AD54] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#A66B25] group-hover:text-white">
                    <Icon size={30} strokeWidth={1.7} />
                  </div>

                  <span className="text-4xl font-bold text-[#16110E]/[0.07] transition-colors duration-300 group-hover:text-[#A66B25]/30">
                    {service.number}
                  </span>

                </div>

                {/* Service Content */}
                <div className="flex flex-1 flex-col">

                  <span className="mb-3 text-[11px] font-bold uppercase tracking-[2px] text-[#A66B25]">
                    {service.tag}
                  </span>

                  <h3 className="mb-4 text-xl font-bold leading-snug text-[#16110E] transition-colors duration-300 group-hover:text-[#A66B25] md:text-2xl">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600 md:text-base">
                    {service.description}
                  </p>

                </div>

                {/* Bottom Arrow */}
                <div className="mt-8 flex items-center justify-between border-t border-[#16110E]/10 pt-5">

                  <span className="text-xs font-semibold uppercase tracking-wider text-[#16110E]/60 transition-colors group-hover:text-[#A66B25]">
                    Explore Service
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#16110E]/15 text-[#16110E] transition-all duration-300 group-hover:border-[#A66B25] group-hover:bg-[#A66B25] group-hover:text-white">
                    <ArrowUpRight size={19} />
                  </div>

                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#16110E] px-7 py-9 text-center sm:flex-row sm:text-left md:px-10">

          <div>
            <h3 className="text-xl font-bold text-white md:text-2xl">
              Looking for the Right Digital Solution?
            </h3>

            <p className="mt-2 text-sm leading-7 text-white/60">
              Let's discuss your ideas and find the right solution for your business.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#A66B25] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#E9AD54] hover:text-[#16110E]"
          >
            Get In Touch
            <ArrowUpRight size={19} />
          </a>

        </div>

      </div>

      {/* Entrance Animation */}
      <style jsx>{`
        .service-card {
          animation: cardReveal 0.7s ease-out both;
        }

        @keyframes cardReveal {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .service-card {
            animation: none;
            transition: none;
          }
        }
      `}</style>

    </section>
  );
}
