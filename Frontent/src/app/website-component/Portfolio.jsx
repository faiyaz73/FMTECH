
import React from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Globe,
  GraduationCap,
  CalendarDays,
  Code2,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "SS Education Foundation",
    category: "Education & NGO Website",
    description:
      "A complete education-focused website designed to showcase academic programs, scholarship opportunities, student support, and career guidance.",
    url: "https://sseducationsfoundation.com/",
    domain: "sseducationsfoundation.com",
    icon: GraduationCap,
    technologies: ["HTML", "CSS", "JavaScript", "WordPress"],
    preview: "education",
  },
  {
    number: "02",
    name: "BookNah",
    category: "Event Management Platform",
    description:
      "An event management platform that helps users discover event services, explore vendors, and connect with service providers.",
    url: "https://www.booknah.com/",
    domain: "booknah.com",
    icon: CalendarDays,
    technologies: ["React.js", "JavaScript", "Web Development"],
    preview: "booknah",
  },
];

function BrowserPreview({ project }) {
  const isEducation = project.preview === "education";
  const Icon = project.icon;

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B0D10] shadow-2xl">

      {/* Browser Header */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#1C2026] px-4 py-3">

        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF6259]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F5BD4F]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#45C65A]" />
        </div>

        <div className="ml-3 flex min-w-0 flex-1 items-center gap-2 rounded-md bg-[#101318] px-3 py-1.5">
          <Globe size={11} className="shrink-0 text-gray-500" />
          <span className="truncate text-[10px] text-gray-400">
            {project.domain}
          </span>
        </div>

        <ExternalLink size={13} className="text-gray-500" />

      </div>

      {/* Website Preview */}
      {isEducation ? (
        <div className="relative min-h-[220px] overflow-hidden bg-[#F6F3EB] p-5 sm:p-7">

          <div className="flex items-center justify-between border-b border-gray-300 pb-3">

            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded bg-[#061747]">
                <GraduationCap size={17} className="text-white" />
              </div>

              <span className="text-[10px] font-bold text-[#061747]">
                SS EDUCATION FOUNDATION
              </span>
            </div>

            <div className="hidden gap-3 sm:flex">
              <span className="text-[8px] font-medium text-gray-600">HOME</span>
              <span className="text-[8px] font-medium text-gray-600">ABOUT</span>
              <span className="text-[8px] font-medium text-gray-600">COURSES</span>
            </div>

          </div>

          <div className="grid grid-cols-2 items-center gap-3 pt-7">

            <div>
              <span className="text-[8px] font-bold tracking-widest text-[#B17A24]">
                EDUCATION • OPPORTUNITY • FUTURE
              </span>

              <h3 className="mt-2 text-lg font-bold leading-tight text-[#061747] sm:text-2xl">
                Empowering Students with Affordable Higher Education
              </h3>

              <p className="mt-2 text-[9px] leading-4 text-gray-600">
                Scholarship opportunities and career guidance.
              </p>

              <div className="mt-4 inline-flex rounded bg-[#061747] px-3 py-2 text-[8px] font-semibold text-white">
                Explore Courses
              </div>
            </div>

            <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-lg bg-[#E8E2D3]">

              <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-[#D6A15D]/30" />

              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg">
                <GraduationCap size={45} className="text-[#061747]" />
              </div>

            </div>

          </div>
        </div>
      ) : (
        <div className="relative min-h-[220px] overflow-hidden bg-[#F8F5FF] p-5 sm:p-7">

          <div className="flex items-center justify-between border-b border-purple-100 pb-3">

            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6B3FA0]">
                <CalendarDays size={16} className="text-white" />
              </div>

              <span className="text-sm font-bold text-[#35204E]">
                BookNah
              </span>
            </div>

            <div className="hidden gap-3 sm:flex">
              <span className="text-[8px] font-medium text-gray-600">SERVICES</span>
              <span className="text-[8px] font-medium text-gray-600">ABOUT</span>
              <span className="text-[8px] font-medium text-gray-600">PROFILE</span>
            </div>

          </div>

          <div className="relative pt-8 text-center">

            <span className="text-[8px] font-bold tracking-[2px] text-[#8B61B1]">
              YOUR VISION, OUR VENUE
            </span>

            <h3 className="mt-2 text-2xl font-bold text-[#35204E] sm:text-3xl">
              Create Unforgettable
              <span className="block text-[#8A58B5]">
                Experiences
              </span>
            </h3>

            <p className="mx-auto mt-2 max-w-xs text-[9px] text-gray-600">
              Transform your vision into reality with seamless event management solutions.
            </p>

            <div className="mt-4 inline-flex rounded-full bg-[#6B3FA0] px-4 py-2 text-[8px] font-semibold text-white">
              Get Started
            </div>

            <div className="absolute -right-3 top-5 hidden h-16 w-16 rounded-full border-[10px] border-[#D5B8F0]/40 sm:block" />

            <div className="absolute -left-2 bottom-0 hidden h-10 w-10 rounded-full bg-[#E7D6F7] sm:block" />

          </div>

        </div>
      )}

    </div>
  );
}

export default function Portfolio() {
  return (
    <section className="relative overflow-hidden bg-[#111419] py-20 md:py-24">

      {/* Background Effects */}
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#A66B25]/10 blur-[130px]" />

      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#D6A15D]/5 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D6A15D]/30 bg-[#D6A15D]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#D6A15D]">

            <span className="h-1.5 w-1.5 rounded-full bg-[#D6A15D]" />

            Portfolio / Our Work

          </span>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">

            Ideas We've Turned Into

            <span className="block text-[#D6A15D]">
              Digital Experiences.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
            Explore selected projects that reflect our approach to modern
            design, functional development, and digital solutions.
          </p>

        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">

          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.number}
                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#191E24] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6A15D]/40"
              >

                {/* Project Preview */}
                <div className="p-3 sm:p-5">
                  <BrowserPreview project={project} />
                </div>

                {/* Project Details */}
                <div className="px-5 pb-6 sm:px-7 sm:pb-7">

                  <div className="mb-4 flex items-center justify-between gap-3">

                    <span className="text-xs font-semibold uppercase tracking-[2px] text-[#D6A15D]">
                      {project.category}
                    </span>

                    <span className="text-sm font-semibold text-gray-600">
                      {project.number}
                    </span>

                  </div>

                  <div className="flex items-start gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0B0D10] text-[#D6A15D]">
                      <Icon size={22} />
                    </div>

                    <div className="min-w-0">

                      <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-[#D6A15D] sm:text-2xl">
                        {project.name}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-400">
                        {project.description}
                      </p>

                    </div>

                  </div>

                  {/* Technology Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">

                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-[#111419] px-3 py-1.5 text-[11px] font-medium text-gray-400"
                      >
                        {technology}
                      </span>
                    ))}

                  </div>

                  {/* Project Link */}
                  <div className="mt-6 border-t border-white/10 pt-5">

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#D6A15D] transition-all hover:gap-3 hover:text-white"
                    >
                      Explore Live Website
                      <ArrowUpRight size={17} />
                    </a>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

        {/* GitHub CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#D6A15D]/20 bg-[#16110E] px-7 py-8 md:flex-row md:px-10">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D6A15D]/20 bg-[#D6A15D]/10 text-[#D6A15D]">
              <Code2 size={29} />
            </div>

            <div>

              <h3 className="text-xl font-semibold text-white md:text-2xl">
                Explore More of My Work
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Discover my coding projects, repositories, and development journey on GitHub.
              </p>

            </div>

          </div>

          <a
            href="https://github.com/faiyaz73"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#D6A15D] px-6 py-3 text-sm font-semibold text-[#111419] transition-all duration-300 hover:bg-white"
          >
            <Code2 size={18} />
            Visit My GitHub
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>

    </section>
  );
}
