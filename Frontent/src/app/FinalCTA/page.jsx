
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="w-full bg-[#EAE3D9] py-14 md:py-20">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">

        <div className="relative isolate w-full overflow-hidden rounded-2xl bg-[#25201C] px-6 py-12 shadow-xl sm:px-10 md:px-14 md:py-16 lg:px-20">

          {/* Decorative Elements */}
          <div className="pointer-events-none absolute -right-20 -top-28 -z-10 h-72 w-72 rounded-full bg-[#D6A15D]/15 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 h-64 w-64 rounded-full bg-[#D6A15D]/10 blur-[90px]" />

          <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-10 text-center lg:flex-row lg:text-left">

            {/* Left Content */}
            <div className="max-w-2xl">

              <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-[#D6A15D]">
                <Sparkles size={15} />
                Let's Work Together
              </span>

              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[44px]">
                Let's Build Something{" "}
                <span className="text-[#D6A15D]">
                  Great Together.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#D0C8BE] md:text-base">
                Have an idea or looking to grow your business online?
                Connect with FMTECH and let's turn your vision into
                a powerful digital solution.
              </p>

            </div>

            {/* Right Buttons */}
            <div className="flex w-full shrink-0 flex-col items-center gap-4 sm:w-auto sm:flex-row">

              <Link
                href="/contact"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#D6A15D] px-7 py-4 text-sm font-bold text-[#25201C] transition-all duration-300 hover:bg-[#E5B875] sm:w-auto"
              >
                Get In Touch

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/services"
                className="inline-flex w-full items-center justify-center rounded-lg border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#D6A15D] hover:bg-white/5 hover:text-[#D6A15D] sm:w-auto"
              >
                Our Services
              </Link>

            </div>
          </div>

          {/* Bottom Accent Line */}
          <div className="mx-auto mt-12 h-px w-full max-w-7xl bg-white/15" />

          {/* Bottom Text */}
          <div className="mx-auto mt-5 flex w-full max-w-7xl flex-col items-center justify-between gap-3 text-xs text-[#AFA59A] sm:flex-row">

            <span>
              FMTECH — Digital Solutions for Growing Businesses
            </span>

            <span>
              Your Vision. Our Expertise.
            </span>

          </div>

        </div>
      </div>
    </section>
  );
}
