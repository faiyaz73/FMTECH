
import React from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Globe2,
  ShoppingBag,
  Code2,
  PanelsTopLeft,
  Sparkles,
  Layers3,
  Monitor,
  Smartphone,
  Database,
  ShoppingCart,
  LayoutDashboard,
  MousePointer2,
} from "lucide-react";

const services = [
  {
    number: "01",
    category: "BUSINESS SOLUTIONS",
    title: "Business Website Development",
    description:
      "Make your brand stand out with a powerful online presence. We build professional websites that communicate your value and build customer trust.",
    icon: Globe2,
    tags: ["Corporate", "Portfolio", "CMS"],
    type: "business",
    className: "lg:col-span-7",
  },
  {
    number: "02",
    category: "DIGITAL COMMERCE",
    title: "E-Commerce Development",
    description:
      "Transform your business into an online shopping experience with modern storefronts and seamless functionality.",
    icon: ShoppingBag,
    tags: ["Online Store", "Payments"],
    type: "commerce",
    className: "lg:col-span-5",
  },
  {
    number: "03",
    category: "CUSTOM TECHNOLOGY",
    title: "Custom Web Applications",
    description:
      "Power your operations with scalable web applications, intelligent dashboards and custom business solutions.",
    icon: Code2,
    tags: ["MERN Stack", "Dashboards"],
    type: "application",
    className: "lg:col-span-5",
  },
  {
    number: "04",
    category: "CONVERSION EXPERIENCE",
    title: "Landing Page Development",
    description:
      "Create focused, visually compelling landing pages that capture attention and encourage visitors to take action.",
    icon: PanelsTopLeft,
    tags: ["Lead Generation", "Campaigns"],
    type: "landing",
    className: "lg:col-span-7",
  },
];

function BusinessVisual() {
  return (
    <div className="relative mt-9 rounded-xl bg-[#11151A] border border-white/[0.07] p-3 sm:p-5 overflow-hidden">

      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-400"/>
          <span className="w-2 h-2 rounded-full bg-yellow-400"/>
          <span className="w-2 h-2 rounded-full bg-green-400"/>
        </div>
        <span className="text-gray-600 text-[10px]">brandwebsite.com</span>
      </div>

      <div className="grid sm:grid-cols-2 gap-5 items-center py-7 sm:py-9">

        <div>
          <span className="text-[#D6A15D] text-[10px] tracking-[3px]">
            YOUR DIGITAL PRESENCE
          </span>

          <h4 className="text-white text-2xl sm:text-3xl font-semibold leading-tight mt-4">
            Make Your
            <span className="block text-[#D6A15D]">Brand Stand Out.</span>
          </h4>

          <p className="text-gray-500 text-xs leading-6 mt-3">
            A powerful website experience for ambitious businesses.
          </p>

          <div className="mt-5 inline-flex bg-[#A66B25] px-4 py-2.5 rounded-sm text-xs text-white">
            Explore More <ArrowUpRight size={14} className="ml-2"/>
          </div>
        </div>

        <div className="relative h-40 sm:h-48 bg-[#1C2229] rounded-lg p-3 flex items-center justify-center overflow-hidden">
          <div className="absolute w-36 h-36 bg-[#A66B25]/20 blur-3xl rounded-full"/>
          <Monitor size={105} strokeWidth={0.8} className="text-[#D6A15D] relative"/>
          <div className="absolute bottom-3 right-3 bg-[#282F36] p-2 rounded-md">
            <Smartphone size={22} className="text-white"/>
          </div>
        </div>

      </div>
    </div>
  );
}

function CommerceVisual() {
  return (
    <div className="mt-8 grid grid-cols-3 gap-2">

      {["01", "02", "03"].map((item) => (
        <div key={item} className="bg-[#11151A] border border-white/[0.07] p-3 rounded-lg">
          <div className="aspect-square rounded-md bg-[#272B30] flex items-center justify-center">
            <ShoppingBag className="text-[#D6A15D]" size={25} strokeWidth={1}/>
          </div>
          <div className="h-1.5 w-3/4 rounded-full bg-gray-600 mt-3"/>
          <div className="h-1 w-1/2 rounded-full bg-gray-700 mt-2"/>
          <div className="text-[#D6A15D] text-[10px] mt-3">$ {item}9.00</div>
        </div>
      ))}

    </div>
  );
}

function ApplicationVisual() {
  return (
    <div className="mt-8 bg-[#11151A] border border-white/[0.07] rounded-xl p-4">

      <div className="flex justify-between items-center border-b border-white/10 pb-3">
        <span className="text-xs text-gray-400">Admin Dashboard</span>
        <LayoutDashboard size={17} className="text-[#D6A15D]"/>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-4">
        {["Users", "Orders", "Growth"].map((item) => (
          <div key={item} className="bg-[#242A31] p-2.5 rounded-md">
            <span className="text-[9px] text-gray-500">{item}</span>
            <div className="w-9 h-1.5 bg-[#D6A15D]/60 rounded mt-2"/>
          </div>
        ))}
      </div>

      <div className="flex items-end gap-2 h-16 mt-4 px-2">
        {[35, 55, 42, 75, 60, 95, 80].map((height, index) => (
          <div
            key={index}
            style={{ height: `${height}%` }}
            className="flex-1 rounded-t-sm bg-gradient-to-t from-[#A66B25]/30 to-[#D6A15D]"
          />
        ))}
      </div>
    </div>
  );
}

function LandingVisual() {
  return (
    <div className="mt-8 bg-[#11151A] border border-white/[0.07] rounded-xl p-4 sm:p-5">
      <div className="flex justify-between items-center mb-4">
        <span className="text-gray-500 text-[10px]">LANDING PAGE PREVIEW</span>
        <MousePointer2 size={16} className="text-[#D6A15D]"/>
      </div>

      <div className="bg-[#242A31] rounded-lg p-5 sm:p-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 rounded-full bg-[#A66B25]/15 blur-3xl"/>
        <span className="text-[#D6A15D] text-[9px] tracking-widest">
          GROW YOUR BUSINESS
        </span>
        <h4 className="relative text-white text-xl sm:text-2xl font-semibold mt-3 max-w-xs">
          Turn Your Ideas Into Results.
        </h4>
        <div className="mt-4 bg-[#A66B25] w-24 h-7 rounded-sm flex items-center justify-center text-[9px] text-white">
          Get Started ↗
        </div>
        <div className="h-px bg-white/10 mt-6"/>
        <div className="flex gap-3 mt-3">
          <div className="w-1/3 h-1.5 bg-gray-600 rounded-full"/>
          <div className="w-1/4 h-1.5 bg-gray-700 rounded-full"/>
        </div>
      </div>
    </div>
  );
}

export default function WebServices() {
  return (
    <section
      id="web-services"
      className="relative bg-[#12151A] text-white py-24 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-16 overflow-hidden"
    >

      {/* Background effects */}
      <div className="absolute -top-40 -right-32 w-[450px] h-[450px] bg-[#A66B25]/[0.07] rounded-full blur-[140px] pointer-events-none"/>

      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#D6A15D]/[0.035] rounded-full blur-[120px] pointer-events-none"/>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADER */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-end mb-16 lg:mb-20">

          <div>
            <div className="flex items-center gap-3 mb-7">
              <span className="w-9 h-px bg-[#D6A15D]"/>
              <span className="text-[#D6A15D] text-xs tracking-[4px] uppercase font-medium">
                What We Create
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-[68px] font-semibold tracking-tight leading-[1.1]">
              We Build More
              <span className="block text-[#D6A15D]">
                Than Websites.
              </span>
            </h2>
          </div>

          <div className="lg:pb-2">

            <p className="text-gray-400 text-base sm:text-lg leading-8 max-w-lg">
              We combine creativity, technology and strategy to create
              digital experiences that make your business stand out.
            </p>

            <div className="flex items-center gap-3 mt-7">
              <Sparkles size={17} className="text-[#D6A15D]"/>
              <span className="text-gray-500 text-xs tracking-[2px] uppercase">
                Design / Development / Innovation
              </span>
            </div>

          </div>
        </div>


        {/* SERVICES BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className={`
                  group relative overflow-hidden
                  rounded-2xl
                  bg-[#191E24]
                  border border-white/[0.07]
                  p-6 sm:p-8 lg:p-9
                  transition-all duration-500
                  hover:-translate-y-1
                  hover:border-[#A66B25]/50
                  hover:shadow-[0_20px_70px_rgba(166,107,37,0.08)]
                  ${service.className}
                `}
              >

                {/* Card background glow */}
                <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#A66B25]/[0.07] blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"/>

                <div className="relative z-10">

                  {/* Card top */}
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-[10px] sm:text-xs tracking-[2px] uppercase">
                      {service.category}
                    </span>

                    <span className="text-[#D6A15D] text-sm tracking-wider">
                      / {service.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="mt-7 w-12 h-12 flex items-center justify-center rounded-xl bg-[#A66B25]/10 border border-[#D6A15D]/20 text-[#D6A15D] group-hover:bg-[#A66B25] group-hover:text-white group-hover:rotate-6 transition-all duration-500">
                    <Icon size={23} strokeWidth={1.5}/>
                  </div>

                  {/* Text */}
                  <h3 className="text-2xl sm:text-3xl font-semibold mt-7 leading-tight tracking-tight group-hover:text-[#D6A15D] transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-7 mt-4 max-w-xl">
                    {service.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] sm:text-[11px] text-gray-400 bg-white/[0.035] border border-white/[0.08] rounded-full px-3 py-2"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Visuals */}
                  {service.type === "business" && <BusinessVisual/>}
                  {service.type === "commerce" && <CommerceVisual/>}
                  {service.type === "application" && <ApplicationVisual/>}
                  {service.type === "landing" && <LandingVisual/>}

                  {/* Bottom link */}
                  <div className="mt-8 pt-5 border-t border-white/[0.08] flex justify-between items-center">

                    <a
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm font-medium text-white group-hover:text-[#D6A15D] transition-colors"
                    >
                      Discuss Your Project
                      <ArrowUpRight size={17} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"/>
                    </a>

                    <span className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-[#D6A15D] group-hover:border-[#D6A15D] transition-all">
                      <ArrowUpRight size={16}/>
                    </span>

                  </div>

                </div>

              </article>
            );
          })}

        </div>


        {/* BOTTOM CTA STRIP */}
        <div className="mt-16 lg:mt-20 border-t border-white/10 pt-9 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-[#A66B25]/10 flex items-center justify-center text-[#D6A15D] shrink-0">
              <Layers3 size={21}/>
            </div>

            <div>
              <h3 className="text-white font-medium">
                Have Something Different In Mind?
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Let's create a solution built around your vision.
              </p>
            </div>
          </div>

          <a
            href="/contact"
            className="group inline-flex items-center gap-3 bg-[#A66B25] hover:bg-[#D6A15D] text-white px-6 py-4 rounded-sm text-sm font-medium transition-all duration-300"
          >
            Let's Discuss Your Idea
            <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"/>
          </a>

        </div>

      </div>
    </section>
  );
}
