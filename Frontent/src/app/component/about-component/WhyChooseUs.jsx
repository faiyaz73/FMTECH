import {
  Settings2,
  Users,
  Cpu,
  SearchCheck,
  TrendingUp,
  Headset,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Customized Digital Solutions",
    description:
      "We understand your unique business needs and create digital solutions tailored to your goals.",
    icon: Settings2,
  },
  {
    number: "02",
    title: "Professional & Experienced Approach",
    description:
      "Our professional approach ensures quality execution, clear communication, and reliable results.",
    icon: Users,
  },
  {
    number: "03",
    title: "Modern Technologies",
    description:
      "We use modern tools and technologies to build scalable, secure, and future-ready solutions.",
    icon: Cpu,
  },
  {
    number: "04",
    title: "SEO-Friendly Development",
    description:
      "We build websites with SEO best practices, helping improve search visibility and user experience.",
    icon: SearchCheck,
  },
  {
    number: "05",
    title: "Business-Focused Strategies",
    description:
      "Every strategy is designed around your business objectives, audience, and long-term growth.",
    icon: TrendingUp,
  },
  {
    number: "06",
    title: "Dedicated Client Support",
    description:
      "We believe in lasting partnerships and provide consistent support throughout your journey.",
    icon: Headset,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#16110E] px-5 py-20 md:px-10 md:py-24 lg:px-16">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#A66B25]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#A66B25]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center md:mb-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A66B25]/40 bg-[#A66B25]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#E9AD54]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E9AD54]" />
            Why Choose FMTECH?
          </span>

          <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
            Why Businesses Choose{" "}
            <span className="text-[#E9AD54]">FMTECH</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/65 md:text-base">
            We focus on delivering the right combination of technology,
            creativity, and strategy to support your business goals.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div
                key={reason.number}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A66B25]/60 hover:bg-white/[0.07] md:p-7"
              >
                {/* Number and Icon */}
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-sm font-semibold tracking-widest text-[#E9AD54]/70">
                    {reason.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#A66B25]/30 bg-[#A66B25]/10 text-[#E9AD54] transition-all duration-300 group-hover:border-[#E9AD54] group-hover:bg-[#A66B25] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="mb-3 text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#E9AD54] md:text-xl">
                  {reason.title}
                </h3>

                <p className="text-sm leading-7 text-white/55">
                  {reason.description}
                </p>

                {/* Bottom Accent */}
                <div className="mt-6 h-px w-10 bg-[#A66B25] transition-all duration-300 group-hover:w-20" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[#A66B25]/25 bg-[#A66B25]/10 p-7 text-center sm:flex-row sm:text-left md:p-9">
          <div>
            <div className="mb-2 flex items-center justify-center gap-2 text-[#E9AD54] sm:justify-start">
              <CheckCircle2 size={18} />
              <span className="text-xs font-semibold uppercase tracking-widest">
                Let's Build Something Great
              </span>
            </div>

            <h3 className="text-xl font-bold text-white md:text-2xl">
              Ready to take your business forward?
            </h3>

            <p className="mt-2 text-sm text-white/60">
              Let's discuss your ideas and turn them into digital solutions.
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#A66B25] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#C58A3C]"
          >
            Let's Talk
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
