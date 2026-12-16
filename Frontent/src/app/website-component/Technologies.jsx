
import React from "react";
import {
  Code2,
  Braces,
  Globe,
  Database,
  Layers,
  Terminal,
  FileCode2,
  Cpu,
  Monitor,
  Server,
} from "lucide-react";

const technologies = [
  {
    name: "HTML5",
    category: "Markup Language",
    icon: Globe,
    color: "#E96832",
  },
  {
    name: "CSS3",
    category: "Styling Language",
    icon: Code2,
    color: "#3987D8",
  },
  {
    name: "JavaScript",
    category: "Programming Language",
    icon: Braces,
    color: "#E8C936",
  },
  {
    name: "React.js",
    category: "Frontend Library",
    icon: Layers,
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    category: "React Framework",
    icon: Terminal,
    color: "#FFFFFF",
  },
  {
    name: "Node.js",
    category: "Backend Runtime",
    icon: Cpu,
    color: "#75B65B",
  },
  {
    name: "PHP",
    category: "Backend Language",
    icon: FileCode2,
    color: "#8993BE",
  },
  {
    name: "WordPress",
    category: "CMS Platform",
    icon: Monitor,
    color: "#4B9BC5",
  },
  {
    name: "MongoDB",
    category: "NoSQL Database",
    icon: Database,
    color: "#55A94F",
  },
  {
    name: "Mongoose",
    category: "MongoDB ODM",
    icon: Server,
    color: "#880000",
  },
];

export default function Technologies() {
  return (
    <section className="relative overflow-hidden bg-[#0B0D10] py-20 md:py-24">

      {/* Background Effects */}
      <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-[#A66B25]/10 blur-[130px]" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#D6A15D]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D6A15D]/30 bg-[#D6A15D]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#D6A15D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6A15D]" />
            Technologies We Use
          </span>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Powered by Modern
            <span className="block text-[#D6A15D]">
              Web Technologies.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
            We use reliable and modern technologies to build fast,
            secure, scalable, and high-performing digital experiences.
          </p>

        </div>

        {/* Technology Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

          {technologies.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.name}
                className="group relative flex min-h-[145px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#15191E] p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A15D]/40 hover:bg-[#191E24]"
              >

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#D6A15D]/[0.07] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Technology Icon */}
                <div
                  className="relative mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D10] transition-all duration-300 group-hover:scale-110"
                  style={{ color: tech.color }}
                >
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                {/* Technology Name */}
                <h3 className="relative text-base font-semibold text-white transition-colors group-hover:text-[#D6A15D]">
                  {tech.name}
                </h3>

                {/* Technology Category */}
                <p className="relative mt-1 text-xs text-gray-500">
                  {tech.category}
                </p>

                {/* Number */}
                <span className="absolute right-3 top-3 text-[10px] font-semibold text-gray-600">
                  {String(index + 1).padStart(2, "0")}
                </span>

              </div>
            );
          })}

        </div>

        {/* Bottom Text */}
        <div className="mt-12 text-center">

          <p className="text-sm leading-7 text-gray-400">
            The Right Technology.
            <span className="mx-2 text-[#D6A15D]">•</span>
            The Right Solution.
            <span className="mx-2 text-[#D6A15D]">•</span>
            Better Digital Experiences.
          </p>

        </div>

      </div>
    </section>
  );
}
