
export default function AboutHero() {
  return (
    <section className="relative flex min-h-[500px] w-full items-center justify-center overflow-hidden bg-[#16110E] md:min-h-[600px] lg:min-h-[650px]">

      {/* Full Width Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/about-us-hero.jpg')",
        }}
      />

      {/* Brand Color Transparent Overlay */}
      <div className="absolute inset-0 bg-[#16110E]/50" />

      {/* Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#16110E]/20 via-[#16110E]/35 to-[#16110E]/65" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 py-24 text-center md:px-8">

        {/* Breadcrumb */}
        <div className="mb-7 flex items-center justify-center gap-3 text-sm">
          <a
            href="/"
            className="text-white/70 transition hover:text-amber-400"
          >
            Home
          </a>

          <span className="text-white/40">/</span>

          <span className="font-medium text-amber-400">
            About Us
          </span>
        </div>

        {/* Section Label */}
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className="h-[2px] w-9 bg-amber-400" />

          <span className="text-sm font-semibold uppercase tracking-[3px] text-amber-400">
            Who We Are
          </span>

          <span className="h-[2px] w-9 bg-amber-400" />
        </div>

        {/* Main Heading */}
        <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
          Building Digital Experiences
          <span className="text-amber-400">
            {" "}That Drive Business Growth.
          </span>
        </h1>

        {/* Description */}
        <p className="mx-auto max-w-3xl text-base leading-8 text-white/80 md:text-lg">
          At FMTECH, we deliver innovative digital solutions
          through technology, creativity, and smart strategies
          to help businesses grow and succeed online.
        </p>

        {/* CTA Buttons */}
        <div className="mt-9 flex flex-wrap justify-center gap-4">

          <a
            href="/contact"
            className="rounded-md bg-amber-500 px-8 py-4 text-sm font-semibold text-[#16110E] transition duration-300 hover:bg-amber-400"
          >
            Let's Work Together ↗
          </a>

          <a
            href="/services"
            className="rounded-md border border-white/50 px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:border-amber-400 hover:text-amber-400"
          >
            Explore Our Services
          </a>

        </div>

      </div>
    </section>
  );
}
