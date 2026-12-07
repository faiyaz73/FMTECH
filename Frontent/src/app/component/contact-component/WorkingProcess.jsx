
"use client";

import React from "react";
import {
  MessageSquare,
  ClipboardList,
  Code2,
  Rocket,
  ArrowRight,
} from "lucide-react";

const processSteps = [
  {
    id: "01",
    title: "Share Your Requirements",
    description:
      "Tell us about your business, goals, and project requirements. We listen carefully to understand your vision.",
    icon: MessageSquare,
  },
  {
    id: "02",
    title: "Discussion & Planning",
    description:
      "We understand your needs, discuss ideas, and prepare the right strategy to achieve your business goals.",
    icon: ClipboardList,
  },
  {
    id: "03",
    title: "Design & Development",
    description:
      "Our expert team brings your ideas to life using modern technology, creative design, and smart solutions.",
    icon: Code2,
  },
  {
    id: "04",
    title: "Delivery & Support",
    description:
      "We deliver your completed project and provide the required support to keep your digital journey running smoothly.",
    icon: Rocket,
  },
];

export default function WorkingProcess() {
  return (
    <section className="w-full overflow-hidden bg-[#F8F5F0] px-5 py-14 sm:px-8 lg:px-16 lg:py-20">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <span className="mb-3 inline-block text-sm font-bold tracking-[0.25em] text-[#A66B25]">
            HOW WE WORK
          </span>

          <h2 className="mb-4 text-3xl font-bold leading-tight text-[#16110E] sm:text-4xl lg:text-5xl">
            Simple Steps.{" "}
            <span className="text-[#A66B25]">
              Powerful Results.
            </span>
          </h2>

          <p className="text-sm leading-7 text-gray-600 sm:text-base">
            Our streamlined process makes it easy to turn your ideas into
            effective digital solutions.
          </p>

        </div>

        {/* Process Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className="group relative rounded-2xl border border-[#E8DED1] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#A66B25]/50 hover:shadow-xl sm:p-6"
              >

                {/* Top Number & Icon */}
                <div className="mb-5 flex items-center justify-between">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#A66B25]/10 text-[#A66B25] transition-all duration-300 group-hover:bg-[#A66B25] group-hover:text-white">
                    <Icon size={28} strokeWidth={1.7} />
                  </div>

                  <span className="text-3xl font-bold text-[#EAE3D9] transition-colors duration-300 group-hover:text-[#D49A45]">
                    {step.id}
                  </span>

                </div>

                {/* Card Content */}
                <h3 className="mb-3 text-lg font-bold leading-snug text-[#16110E] transition-colors duration-300 group-hover:text-[#A66B25]">
                  {step.title}
                </h3>

                <p className="text-sm leading-6 text-gray-600">
                  {step.description}
                </p>

                {/* Bottom Step */}
                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">

                  <span className="text-xs font-bold tracking-wider text-[#A66B25]">
                    OUR PROCESS
                  </span>

                  <ArrowRight
                    size={18}
                    className="text-[#A66B25] transition-transform duration-300 group-hover:translate-x-1"
                  />

                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom Message */}
        <div className="mt-10 text-center">
          <p className="text-sm text-gray-600">
            Have a project in mind?{" "}
            <span className="font-semibold text-[#A66B25]">
              Let's build something great together.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}
