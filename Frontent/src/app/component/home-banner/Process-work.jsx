import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Understand the landscape",
    description:
      "We study your competitors and uncover the keywords your customers are already searching for.",
    icon: (
      <>
        <circle cx="10.8" cy="12" r="5.6" />
        <path d="m15 16.2 4.2 4.2M8.2 12h5.2M10.8 9.4v5.2" />
        <path d="M3.3 5.2 5 3.8M18.5 5.2 17 3.8" />
      </>
    ),
  },
  {
    number: "02",
    title: "Shape your strategy",
    description:
      "We turn those insights into a focused SEO and digital plan made for your goals.",
    icon: (
      <>
        <path d="M12 20.5c2.4-2.8 5-6.2 5-10.2a5 5 0 0 0-10 0c0 4 2.6 7.4 5 10.2Z" />
        <circle cx="12" cy="10.2" r="1.7" />
        <path d="M7.1 14.5 4 17.6l3.8.6M16.9 14.5l3.1 3.1-3.8.6M12 3.3V1.8" />
      </>
    ),
  },
  {
    number: "03",
    title: "Optimize for discovery",
    description:
      "We improve your website so search engines—and the people using them—find what they need.",
    icon: (
      <>
        <path d="M8 16.2a7 7 0 1 1 8 0c-1.1.8-1.5 1.5-1.5 2.3h-5c0-.8-.4-1.5-1.5-2.3Z" />
        <path d="M9.5 21h5M10 18.5h4M12 1.2v2M3.8 5l1.5 1.2M20.2 5l-1.5 1.2M2 12h2" />
      </>
    ),
  },
  {
    number: "04",
    title: "Grow for the long run",
    description:
      "We keep learning and refining to build sustainable visibility and lasting growth.",
    icon: (
      <>
        <circle cx="6" cy="7" r="2.2" />
        <circle cx="18" cy="7" r="2.2" />
        <circle cx="12" cy="18" r="2.2" />
        <path d="m7.8 8.5 2.8 6.1M16.2 8.5l-2.8 6.1M8.2 7h7.6" />
      </>
    ),
  },
];

export default function Processwork() {
  return (
    <>
    <section
      aria-labelledby="process-heading"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#fff8f0_0%,#fffdfb_58%,#ffffff_100%)] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-12 -z-10 size-80 rounded-full border border-orange-200/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-24 -z-10 size-56 rounded-full border border-orange-200/40"
      />

      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-xs font-bold tracking-[0.24em] text-[#c86200] sm:text-sm">
            <span aria-hidden="true" className="h-px w-8 bg-[#ed7900]" />
            HOW IT WORKS
            <span aria-hidden="true" className="h-px w-8 bg-[#ed7900]" />
          </p>
          <h2
            id="process-heading"
            className="font-[var(--font-geist-sans)] text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#17120f] sm:text-4xl lg:text-5xl"
          >
            Our Step-by-Step{" "}
            <span className="text-[#d96d08]">Marketing Process</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#75695f] sm:text-lg">
            A strategic approach transforms smart insights into measurable results and sustainable business growth.
            lasts.
          </p>
        </header>

        <div className="relative mt-14 sm:mt-16 lg:mt-20">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] top-12 hidden h-8 w-[75%] overflow-visible lg:block"
            viewBox="0 0 900 32"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 16H875"
              stroke="#e9b18a"
              strokeWidth="1.5"
              strokeDasharray="3 8"
            />
            <path
              d="m868 9 8 7-8 7"
              stroke="#ed7900"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="300" cy="16" r="3" fill="#ed7900" />
            <circle cx="600" cy="16" r="3" fill="#ed7900" />
          </svg>

          <ol className="grid grid-cols-1 gap-y-10 md:grid-cols-2 md:gap-x-8 md:gap-y-14 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-0">
            {steps.map((step) => (
              <li
                key={step.number}
                className="group relative flex min-h-32 items-start gap-5 rounded-xl md:min-h-0 md:flex-col md:items-center md:text-center lg:px-3"
              >
                <span className="relative z-10 flex size-[4.5rem] shrink-0 items-center justify-center rounded-full border border-orange-100 bg-white text-[#de7008] shadow-[0_8px_24px_rgba(114,66,30,0.08)] ring-[7px] ring-[#fff9f3] transition-transform duration-500 ease-out group-hover:rotate-12 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 md:size-24 md:ring-[9px]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.55"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-8 md:size-10"
                  >
                    {step.icon}
                  </svg>
                </span>

                <div className="pt-1 md:pt-6">
                  <p className="mb-2 font-[var(--font-geist-mono)] text-xs font-medium tracking-[0.18em] text-[#c86200]">
                    STEP {step.number}
                  </p>
                  <h3 className="text-lg font-semibold leading-snug tracking-[-0.02em] text-[#241a14] sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#75695f] md:mx-auto md:text-[0.94rem]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="mx-auto mt-12 flex max-w-fit items-center gap-2 border-t border-orange-200/70 pt-5 text-sm font-medium text-[#75695f] sm:mt-16">
          <span aria-hidden="true" className="size-2 rounded-full bg-[#ed7900]" />
          Clear steps. Meaningful, measurable growth.
        </p>
      </div>
      
    </section>
     <section className="relative overflow-hidden bg-[#faf8f6] py-16 md:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 md:grid-cols-2 md:gap-16">

        {/* Left Image Section */}
        <div className="relative mx-auto flex min-h-[390px] w-full max-w-[420px] items-center justify-center">

          {/* Background Circles */}
          <div className="absolute left-1/2 top-1/2 h-[550px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-200/70" />

          <div className="absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-200/70" />
          <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-200/70" />

          {/* Person Image */}
          <Image
            src="/about-image.png"
            alt="Student using a laptop"
            width={987}
            height={978}
            className="relative z-10 h-[520px] w-full object-contain object-bottom"
          />

          {/* Statistics Card */}
          <div className="absolute bottom-0 left-0 z-20 w-[440px] rounded-xl bg-orange-600 px-5 py-4 text-center text-white shadow-lg">
            <h3 className="text-3xl font-bold">$777.6</h3>
            <p className="mt-1 text-xs leading-5">
              Helped 4k of businesses
              <br />
              achieve top rankings
            </p>
          </div>
        </div>

        {/* Right Content Section */}
        <div className="space-y-5">

          {/* Small Label */}
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[2px] text-orange-600">
            <span>✦</span>
            About Us
          </div>

          {/* Heading */}
          <h2 className="max-w-md text-3xl font-bold leading-tight text-slate-950 md:text-4xl">
            Driving Growth with Our Expertise and Passion
          </h2>

          {/* Description */}
          <p className="text-sm leading-7 text-slate-500">
            At the core of our journey lies a commitment to driving growth
            fueled by a combination of expertise and passion. We believe
            growth is not just about numbers — it's about creating meaningful
            impact, fostering innovation, and building relationships that
            last. Our team brings a wealth of knowledge, experience, and
            dedication to every project.
          </p>

          {/* Information Card */}
          <div className="grid grid-cols-1 gap-5 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2">

            {/* Left Box */}
            <div className="rounded-xl bg-gray-50 p-5 text-center">
              <h3 className="font-semibold text-slate-900">
                Need Custom?
              </h3>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                We completed 85% success
                project in business
              </p>

              <a
                href="/contact"
                className="mt-4 inline-flex items-center rounded-full bg-orange-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-orange-700"
              >
                LEARN MORE ↗
              </a>
            </div>

            {/* Right Features */}
            <div className="flex flex-col justify-center gap-3">

              {[
                "Marketing professional",
                "Help businesses increase",
                "Latest technologies",
                "Measurable results",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] text-white">
                    ✓
                  </span>
                  <span className="text-xs text-slate-600">
                    {item}
                  </span>
                </div>
              ))}

              {/* Live Chat */}
              <div className="mt-2 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-500 text-orange-600">
                  ☎
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    Live Chat
                  </h4>
                  <p className="text-xs text-slate-500">
                    Connect with Us
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
