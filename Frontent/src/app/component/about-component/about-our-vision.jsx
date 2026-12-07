
import { Target, Eye, ArrowUpRight, Lightbulb, Rocket } from "lucide-react";

export default function MissionVision() {
  return (
    <section className="relative overflow-hidden bg-[#F8F6F3] py-10 md:py-10">

      {/* Background Decoration */}
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#16110E]/[0.03] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">

          <span className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[3px] text-[#A66B25]">
            <span className="h-[2px] w-8 bg-[#A66B25]" />
            Our Purpose
            <span className="h-[2px] w-8 bg-[#A66B25]" />
          </span>

          <h2 className="text-3xl font-bold leading-tight text-[#16110E] sm:text-4xl md:text-5xl">
            Driven by Purpose.
            <span className="text-[#A66B25]">
              {" "}Guided by Vision.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600">
            Our mission and vision define our commitment to
            innovation, technology, and creating meaningful
            digital solutions for businesses.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">

          {/* Mission Card */}
          <div className="group relative overflow-hidden rounded-2xl bg-[#16110E] p-8 shadow-xl transition duration-500 hover:-translate-y-2 md:p-11">

            {/* Decorative Circle */}
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10 transition duration-700 group-hover:scale-125" />

            <div className="relative z-10">

              <div className="mb-9 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D99A45]/15 text-[#E9AD54]">
                  <Target size={34} strokeWidth={1.6} />
                </div>

                <span className="text-5xl font-bold text-white/[0.08]">
                  01
                </span>
              </div>

              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#E9AD54]">
                What Drives Us
              </span>

              <h3 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                Our Mission
              </h3>

              <p className="mt-6 max-w-lg text-base leading-8 text-white/65">
                To deliver innovative, reliable, and result-oriented
                digital solutions that help businesses grow and
                succeed in an increasingly competitive digital
                landscape.
              </p>

              <div className="mt-9 flex items-center gap-3 border-t border-white/10 pt-6">
                <Lightbulb size={20} className="text-[#E9AD54]" />
                <span className="text-sm font-medium text-white/80">
                  Innovation That Creates Impact
                </span>
              </div>

            </div>
          </div>

          {/* Vision Card */}
          <div className="group relative overflow-hidden rounded-2xl border border-[#E7D9C8] bg-[#EDE5DA] p-8 shadow-lg transition duration-500 hover:-translate-y-2 md:p-11">

            {/* Decorative Circle */}
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#16110E]/10 transition duration-700 group-hover:scale-125" />

            <div className="relative z-10">

              <div className="mb-9 flex items-center justify-between">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#16110E] text-[#E9AD54]">
                  <Eye size={34} strokeWidth={1.6} />
                </div>

                <span className="text-5xl font-bold text-[#16110E]/[0.08]">
                  02
                </span>
              </div>

              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#96601F]">
                Where We Are Going
              </span>

              <h3 className="mt-3 text-3xl font-bold text-[#16110E] md:text-4xl">
                Our Vision
              </h3>

              <p className="mt-6 max-w-lg text-base leading-8 text-[#514A43]">
                To become a trusted digital technology partner for
                businesses by creating meaningful digital experiences
                through innovation, creativity, and technology.
              </p>

              <div className="mt-9 flex items-center gap-3 border-t border-[#16110E]/10 pt-6">
                <Rocket size={20} className="text-[#96601F]" />
                <span className="text-sm font-medium text-[#39312A]">
                  Building a Smarter Digital Future
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Statement */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-xl border border-[#E8E1D9] bg-white px-6 py-6 sm:flex-row md:px-9">

          <div>
            <h4 className="text-lg font-bold text-[#16110E]">
              Let's Create Something Meaningful
            </h4>
            <p className="mt-1 text-sm text-gray-500">
              Transforming ideas into impactful digital solutions.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-md bg-[#16110E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#A66B25]"
          >
            Let's Connect
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
}
