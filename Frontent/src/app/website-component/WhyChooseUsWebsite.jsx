
import React from "react";
import {
  ArrowUpRight,
  ArrowRight,
  MonitorSmartphone,
  Search,
  Zap,
  ShieldCheck,
  Check,
  Code2,
  Gauge,
  Globe,
  Layers3,
  MousePointer2,
} from "lucide-react";

const advantages = [
  {
    number: "01",
    title: "Modern & Responsive Design",
    description:
      "We create visually engaging websites that adapt seamlessly to every screen, delivering a consistent experience across all devices.",
    tags: ["Mobile First", "Modern UI/UX"],
    icon: MonitorSmartphone,
    visual: "responsive",
  },
  {
    number: "02",
    title: "SEO-Friendly Structure",
    description:
      "Our websites are built with search-friendly architecture, clean structure and optimization best practices to support online visibility.",
    tags: ["Clean Structure", "SEO Ready"],
    icon: Search,
    visual: "seo",
  },
  {
    number: "03",
    title: "Fast Loading Speed",
    description:
      "We focus on efficient development, optimized assets and performance best practices for smooth browsing experiences.",
    tags: ["Performance", "Optimization"],
    icon: Zap,
    visual: "speed",
  },
  {
    number: "04",
    title: "Secure & Scalable Solutions",
    description:
      "We build reliable digital foundations with maintainable code and scalable architecture that can evolve with your business.",
    tags: ["Secure Practices", "Scalable Code"],
    icon: ShieldCheck,
    visual: "security",
  },
];

function ResponsiveVisual() {
  return (
    <div className="relative h-36 sm:h-40 flex items-center justify-center gap-3">

      <div className="w-36 h-24 border border-[#D6A15D]/30 bg-[#111419] rounded-lg p-2">
        <div className="flex gap-1 mb-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D6A15D]"/>
          <span className="w-1.5 h-1.5 rounded-full bg-gray-600"/>
          <span className="w-1.5 h-1.5 rounded-full bg-gray-600"/>
        </div>
        <div className="bg-[#A66B25]/20 rounded h-7"/>
        <div className="flex gap-1 mt-2">
          <div className="h-4 flex-1 bg-white/10 rounded"/>
          <div className="h-4 flex-1 bg-white/10 rounded"/>
        </div>
      </div>

      <div className="w-12 h-24 rounded-lg border border-[#D6A15D]/50 bg-[#111419] p-1.5 flex flex-col gap-2">
        <div className="h-1 w-4 bg-[#D6A15D] rounded-full mx-auto"/>
        <div className="h-8 bg-[#A66B25]/20 rounded"/>
        <div className="h-1 bg-white/20 rounded"/>
        <div className="h-1 bg-white/10 rounded"/>
      </div>

      <div className="absolute top-2 right-4 text-[#D6A15D]/50">
        <MonitorSmartphone size={18}/>
      </div>

    </div>
  );
}

function SEOVisual() {
  return (
    <div className="h-36 sm:h-40 flex flex-col justify-center">

      <div className="bg-[#111419] border border-white/[0.07] rounded-lg p-4">

        <div className="flex items-center gap-2">
          <Globe size={15} className="text-[#D6A15D]"/>
          <div className="h-2 bg-gray-600 rounded-full w-28"/>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Search size={16} className="text-[#D6A15D]"/>
          <div className="h-8 rounded-full bg-[#20262D] border border-white/10 flex-1"/>
        </div>

        <div className="mt-3 space-y-2">
          <div className="h-1.5 bg-[#D6A15D]/60 rounded-full w-3/4"/>
          <div className="h-1 bg-white/10 rounded-full w-full"/>
          <div className="h-1 bg-white/10 rounded-full w-2/3"/>
        </div>

      </div>
    </div>
  );
}

function SpeedVisual() {
  return (
    <div className="h-36 sm:h-40 flex items-center justify-center">

      <div className="relative w-36 h-28 flex flex-col items-center justify-center">

        <div className="absolute inset-0 rounded-full border-[7px] border-[#282D32] border-t-[#D6A15D] border-r-[#A66B25] rotate-[-35deg]"/>

        <Gauge size={27} className="text-[#D6A15D] mb-1"/>
        <span className="text-white text-2xl font-semibold">FAST</span>
        <span className="text-gray-500 text-[9px] tracking-widest">PERFORMANCE</span>

      </div>
    </div>
  );
}

function SecurityVisual() {
  return (
    <div className="h-36 sm:h-40 flex items-center justify-center">

      <div className="relative flex items-center justify-center">

        <div className="absolute w-32 h-32 rounded-full border border-[#D6A15D]/10"/>
        <div className="absolute w-24 h-24 rounded-full border border-[#D6A15D]/20"/>

        <div className="w-16 h-16 bg-[#A66B25]/10 border border-[#D6A15D]/40 rounded-2xl flex items-center justify-center">
          <ShieldCheck size={34} className="text-[#D6A15D]" strokeWidth={1.3}/>
        </div>

        <div className="absolute top-0 right-0 bg-[#1C2522] p-1.5 rounded-full border border-green-500/20">
          <Check size={12} className="text-green-400"/>
        </div>

      </div>
    </div>
  );
}

const visuals = {
  responsive: ResponsiveVisual,
  seo: SEOVisual,
  speed: SpeedVisual,
  security: SecurityVisual,
};

export default function WhyChooseUsWebsite() {
  return (
    <section
      id="why-choose-us"
      className="relative bg-[#0B0D10] text-white py-24 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-16 overflow-hidden"
    >

      {/* Background decoration */}
      <div className="absolute top-20 -left-40 w-96 h-96 rounded-full bg-[#A66B25]/[0.06] blur-[140px] pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* TOP CONTENT */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-16 lg:mb-20">

          <div>

            <div className="flex items-center gap-3 mb-7">
              <span className="w-9 h-px bg-[#D6A15D]"/>
              <span className="text-[#D6A15D] text-xs tracking-[4px] uppercase font-medium">
                The FMTECH Difference
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold leading-[1.12] tracking-tight">
              Why Businesses
              <span className="block text-[#D6A15D]">
                Choose FMTECH.
              </span>
            </h2>

            <p className="text-gray-400 text-base sm:text-lg leading-8 mt-7 max-w-xl">
              A great website is more than just good looks.
              It's about creating meaningful experiences, delivering
              performance and building a digital foundation for growth.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-3 mt-8 text-[#D6A15D] text-sm font-medium group"
            >
              Let's Build Your Website
              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
              />
            </a>

          </div>

          {/* BRAND STATEMENT VISUAL */}
          <div className="relative bg-[#15191E] border border-white/[0.07] rounded-2xl p-7 sm:p-9 overflow-hidden">

            <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-[#A66B25]/10 blur-[90px]"/>

            <div className="relative">

              <div className="flex justify-between items-center">
                <span className="text-gray-500 text-[10px] tracking-[3px]">
                  OUR PHILOSOPHY
                </span>
                <Layers3 size={19} className="text-[#D6A15D]"/>
              </div>

              <h3 className="text-3xl sm:text-4xl font-semibold leading-tight mt-10">
                Not Just Built.
                <span className="block text-[#D6A15D]">
                  Built With Purpose.
                </span>
              </h3>

              <p className="text-gray-400 text-sm leading-7 mt-5 max-w-sm">
                Every detail matters. From the first impression
                to the final interaction, we focus on creating
                websites that work for your business.
              </p>

              <div className="grid grid-cols-2 gap-3 mt-9">

                <div className="bg-[#20252B] rounded-lg p-4">
                  <Code2 size={20} className="text-[#D6A15D]"/>
                  <p className="text-white text-sm font-medium mt-3">
                    Smart Development
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    Thoughtful solutions
                  </p>
                </div>

                <div className="bg-[#20252B] rounded-lg p-4">
                  <MousePointer2 size={20} className="text-[#D6A15D]"/>
                  <p className="text-white text-sm font-medium mt-3">
                    User First Design
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    Meaningful experiences
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>


        {/* ADVANTAGES */}
        <div className="border-t border-white/10">

          {advantages.map((item) => {
            const Icon = item.icon;
            const Visual = visuals[item.visual];

            return (
              <article
                key={item.number}
                className="group grid lg:grid-cols-12 gap-5 lg:gap-8 items-center py-8 sm:py-10 border-b border-white/10 hover:bg-white/[0.015] transition-colors duration-300"
              >

                {/* Number */}
                <div className="lg:col-span-1">
                  <span className="text-[#D6A15D] text-sm tracking-wider">
                    / {item.number}
                  </span>
                </div>

                {/* Icon and Heading */}
                <div className="lg:col-span-5 flex gap-5 items-start">

                  <div className="w-12 h-12 shrink-0 rounded-xl border border-[#D6A15D]/20 bg-[#A66B25]/[0.08] flex items-center justify-center text-[#D6A15D] group-hover:bg-[#A66B25] group-hover:text-white transition-all duration-500">
                    <Icon size={23} strokeWidth={1.5}/>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold leading-tight group-hover:text-[#D6A15D] transition-colors">
                      {item.title}
                    </h3>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] text-gray-500 border border-white/10 rounded-full px-3 py-1.5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Description */}
                <div className="lg:col-span-4">
                  <p className="text-gray-400 text-sm leading-7">
                    {item.description}
                  </p>
                </div>

                {/* Visual */}
                <div className="lg:col-span-2 hidden sm:block">
                  <div className="bg-[#15191E] rounded-xl border border-white/[0.06] group-hover:border-[#A66B25]/30 transition-colors px-3">
                    <Visual/>
                  </div>
                </div>

              </article>
            );
          })}

        </div>


        {/* BOTTOM BRAND MESSAGE */}
        <div className="mt-16 lg:mt-20 relative overflow-hidden bg-[#16110E] border border-[#A66B25]/25 rounded-2xl p-8 sm:p-12 lg:p-14">

          <div className="absolute -right-20 -bottom-32 w-80 h-80 rounded-full bg-[#A66B25]/10 blur-[100px]"/>

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">

            <div className="max-w-2xl">

              <span className="text-[#D6A15D] text-xs tracking-[3px] uppercase">
                Your Business. Our Expertise.
              </span>

              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mt-5 leading-tight">
                Your Next Website
                <span className="block text-[#D6A15D]">
                  Starts With A Better Choice.
                </span>
              </h3>

              <p className="text-gray-400 text-sm leading-7 mt-5 max-w-xl">
                Ready to create a website that reflects the true
                potential of your business? Let's make it happen.
              </p>

            </div>

            <a
              href="/contact"
              className="shrink-0 inline-flex items-center justify-center gap-3 bg-[#A66B25] hover:bg-[#D6A15D] px-7 py-4 text-sm font-medium rounded-sm transition-all duration-300"
            >
              Start Your Project
              <ArrowUpRight size={18}/>
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
