import Link from "next/link";

function PersonWithLaptop() {
  return (
    <svg
      aria-hidden="true"
      className="relative z-10 h-full w-full overflow-visible"
      fill="none"
      viewBox="0 0 520 520"
    >
      <defs>
        <linearGradient id="jacket" x1="147" x2="351" y1="252" y2="446" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f09337" />
          <stop offset="1" stopColor="#b94d0c" />
        </linearGradient>
        <linearGradient id="shirt" x1="232" x2="288" y1="245" y2="368" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff4e5" />
          <stop offset="1" stopColor="#d8c3ad" />
        </linearGradient>
        <linearGradient id="screen" x1="183" x2="344" y1="358" y2="475" gradientUnits="userSpaceOnUse">
          <stop stopColor="#28211d" />
          <stop offset="1" stopColor="#100d0b" />
        </linearGradient>
        <linearGradient id="skin" x1="224" x2="302" y1="124" y2="228" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e9b18a" />
          <stop offset="1" stopColor="#b97553" />
        </linearGradient>
        <filter id="person-shadow" x="85" y="98" width="370" height="420" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="13" />
        </filter>
      </defs>

      <ellipse cx="267" cy="466" fill="#050403" fillOpacity=".56" filter="url(#person-shadow)" rx="143" ry="25" />
      <path d="M149 458c3-83 39-133 104-143 68-11 122 44 126 143H149Z" fill="url(#jacket)" />
      <path d="m229 264 34 31 35-31 31 37-30 101h-76l-29-101 35-37Z" fill="url(#shirt)" />
      <path d="m188 302-35 22c-16 10-25 28-23 47l8 57c1 10 10 17 20 15 9-2 15-10 14-19l-4-48 38-25-18-49Z" fill="#d97525" />
      <path d="m334 302 35 22c16 10 25 28 23 47l-8 57c-1 10-10 17-20 15-9-2-15-10-14-19l4-48-38-25 18-49Z" fill="#c55d17" />
      <path d="M237 220h54v56c0 16-12 29-27 29s-27-13-27-29v-56Z" fill="url(#skin)" />

      <path d="M209 166c0-42 24-70 58-70 39 0 63 29 63 69v19c0 39-26 67-63 67-34 0-58-27-58-66v-19Z" fill="url(#skin)" />
      <path d="M207 177c-10-39 0-82 31-99 17-9 37-11 56-5 27 9 44 31 47 62l-8 28-13-20c-4-7-8-15-10-23-20 17-51 26-86 24l-13 34-4-1Z" fill="#211915" />
      <path d="M215 161c-12 0-19 10-17 22 2 11 8 19 18 20l-1-42Zm103 0c12 0 19 10 17 22-2 11-8 19-18 20l1-42Z" fill="#c58665" />
      <path d="M235 177c5-4 11-4 16-1m30 0c5-3 11-3 16 1" stroke="#57382d" strokeLinecap="round" strokeWidth="3" />
      <path d="M245 207c8 7 20 7 28 0" stroke="#885241" strokeLinecap="round" strokeWidth="3" />
      <path d="M255 180v17" stroke="#a56d50" strokeLinecap="round" strokeWidth="2" />

      <path d="M140 421c18-12 35-23 51-33 10-7 23-5 31 3l21 21c7 7 7 18 0 25-6 7-17 8-25 2l-15-11-40 23-23-30Z" fill="#e2a77e" />
      <path d="M385 421c-18-12-35-23-51-33-10-7-23-5-31 3l-21 21c-7 7-7 18 0 25 6 7 17 8 25 2l15-11 40 23 23-30Z" fill="#d99a72" />

      <rect x="163" y="342" width="210" height="133" rx="13" fill="#74665c" />
      <rect x="170" y="349" width="196" height="119" rx="8" fill="url(#screen)" />
      <path d="M247 349h42v6h-42z" fill="#f3a043" fillOpacity=".8" />
      <circle cx="268" cy="410" r="23" stroke="#ed7900" strokeOpacity=".35" strokeWidth="2" />
      <path d="m250 416 13-13 9 8 15-18" stroke="#f08a20" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
      <path d="m280 393 7-1-1 7" stroke="#f08a20" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
      <path d="m145 475 22-12h204l23 12c-3 7-10 11-18 11H162c-8 0-14-4-17-11Z" fill="#c5b5a5" />
      <path d="M237 477h67" stroke="#837366" strokeLinecap="round" strokeWidth="3" />
    </svg>
  );
}

function GrowthGraphic() {
  return (
    <svg
      aria-hidden="true"
      className="h-full w-full overflow-visible"
      fill="none"
      viewBox="0 0 190 190"
    >
      <path d="M8 172h170M9 172V10" stroke="white" strokeOpacity=".12" />
      <path d="M10 142h168M10 104h168M10 66h168M10 28h168" stroke="white" strokeOpacity=".055" strokeDasharray="3 7" />
      <path d="m19 147 36-26 29 11 30-42 25 8 35-54" stroke="#ed7900" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".18" strokeWidth="14" />
      <path d="m19 147 36-26 29 11 30-42 25 8 35-54" stroke="#f18416" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
      <path d="m159 43 15-9-1 18" stroke="#f18416" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
      <circle cx="55" cy="121" r="4" fill="#f4a348" />
      <circle cx="114" cy="90" r="4" fill="#f4a348" />
      <circle cx="139" cy="98" r="4" fill="#f4a348" />
    </svg>
  );
}

function LaunchMark() {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 48 48" className="h-10 w-10 shrink-0">
      <path d="M10 36c8-1 12-5 15-12" stroke="#ed7900" strokeLinecap="round" strokeWidth="2" strokeDasharray="2 4" />
      <path d="M24 24c3-8 10-14 18-16-1 9-6 16-14 19l-4-3Z" fill="#ed7900" fillOpacity=".2" stroke="#f18416" strokeWidth="1.5" />
      <path d="m24 24-6 10 9-5m3-8 4 4" stroke="#f5a342" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
      <circle cx="35" cy="16" r="2" fill="#fff0dc" />
      <path d="M8 41h17" stroke="white" strokeOpacity=".25" strokeLinecap="round" />
    </svg>
  );
}

export default function HomeBanner() {
  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative isolate overflow-hidden bg-[#100b08] text-[#fff8ef]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 68% 47%, rgba(237,121,0,.15), transparent 34%), radial-gradient(ellipse at 6% 8%, rgba(255,255,255,.035), transparent 34%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,.45) .7px, transparent .7px)",
          backgroundSize: "30px 30px",
          maskImage:
            "linear-gradient(90deg, transparent 4%, black 47%, black 90%, transparent)",
        }}
      />

      <div className="relative mx-auto grid min-h-[620px] max-w-[1440px] items-center gap-8 px-6 py-16 sm:px-10 lg:min-h-[690px] lg:grid-cols-[.96fr_1.04fr] lg:gap-0 lg:px-14 lg:py-12">
        <div className="relative z-20 max-w-[910px] lg:py-10">
          <p className="mb-6 flex items-center gap-3 text-[0.7rem] font-bold uppercase tracking-[0.24em] text-[#f18416] sm:text-xs">
            <span aria-hidden="true" className="h-px w-8 bg-[#f18416]" />
            Grow Your Business Online
          </p>
          <h1
            className="max-w-[640px] text-[clamp(1.5rem,5.5vw,4.5rem)] font-black leading-[.99] tracking-[-.065em] text-[#fff8ef]"
            id="home-hero-title"
          >
            <span className="block whitespace-nowrap">Boost Your Online</span>
            <span className="mt-1 block whitespace-nowrap text-[#ed7900]">Presence Today!</span>
          </h1>
          <p className="mt-7 max-w-[440px] text-base leading-7 text-[white] sm:text-lg sm:leading-8">
            "Let’s turn your digital potential into real business growth with innovative web development and result-driven digital marketing."
          </p>
          <Link
            className="group mt-8 inline-flex min-h-14 items-center gap-5 rounded-full bg-[#ed7900] px-7 text-[0.72rem] font-extrabold tracking-[0.12em] text-[#190d04] shadow-[0_8px_34px_rgba(237,121,0,0.2)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ff9225] hover:shadow-[0_12px_42px_rgba(237,121,0,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffb15e] active:translate-y-0"
            href="/about"
          >
            Learn more
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-full bg-[#241204]/15 text-lg transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </Link>

          <div className="mt-12 flex items-center gap-3 sm:mt-16">
            <LaunchMark />
            <span className="h-8 w-px bg-white/15" />
            <p className="text-[0.64rem] font-semibold uppercase leading-5 tracking-[0.18em] text-[#94877c]">
              Small moves.
              <span className="block text-[#d3c4b5]">Remarkable momentum.</span>
            </p>
          </div>
        </div>

        <div className="relative mx-auto h-[360px] w-full max-w-[620px] sm:h-[440px] lg:h-[590px] lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[52%] aspect-square w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[52%] aspect-square w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#ed7900]/20"
          />
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[52%] aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative h-full w-full animate-[spin_42s_linear_infinite] rounded-full border border-transparent border-r-white/15 border-t-[#f18416]/45 motion-reduce:animate-none">
              <span className="absolute left-[17%] top-[13%] h-1.5 w-1.5 rounded-full bg-[#ffc17f] shadow-[0_0_14px_4px_rgba(237,121,0,0.5)]" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[52%] aspect-square w-[70%] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative h-full w-full animate-[spin_54s_linear_infinite_reverse] rounded-full border border-dashed border-[#ed7900]/25 motion-reduce:animate-none">
              <span className="absolute bottom-[9%] left-[28%] h-1 w-1 rounded-full bg-white/80 shadow-[0_0_10px_3px_rgba(255,255,255,0.25)]" />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute bottom-[8%] left-[12%] right-[4%] h-px bg-gradient-to-r from-transparent via-[#ed7900]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute left-[13%] top-[13%] h-[68%] w-[68%] animate-pulse rounded-full bg-[#ed7900]/10 blur-[70px] motion-reduce:animate-none"
          />

          <figure className="absolute bottom-0 left-1/2 z-10 h-[96%] w-[min(94%,440px)] -translate-x-1/2">
            <PersonWithLaptop />
            <figcaption className="sr-only">
              An illustrated business owner working at a laptop.
            </figcaption>
          </figure>

          <div className="absolute right-0 top-[8%] z-20 w-[190px] rounded-[1.1rem] border border-[#fffaf4]/70 bg-[#fffaf4] p-4 text-[#25180f] shadow-[0_20px_65px_rgba(0,0,0,0.34)] sm:right-[2%] sm:top-[12%] sm:w-[218px] sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[0.56rem] font-bold uppercase tracking-[0.15em] text-[#8d7a69]">
                  Trusted audience
                </p>
                <p className="mt-1 text-[1.55rem] font-black leading-none tracking-[-0.06em]">
                  1.2k<span className="text-[#ed7900]">+</span>
                </p>
              </div>
              <span className="mt-1 grid h-8 w-8 place-items-center rounded-full bg-[#ed7900]/10 text-sm text-[#d96a00]">
                ↗
              </span>
            </div>
            <div className="my-3 h-px bg-[#24170e]/10" />
            <div className="flex items-center gap-3">
              <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f1e5d8]">
                <div className="absolute inset-0 rounded-full border-[3px] border-[#ed7900] border-r-[#ed7900]/20 border-t-[#ed7900]/20" />
                <span className="text-[0.7rem] font-extrabold">75%</span>
              </div>
              <div>
                <p className="text-xs font-bold">Total Sales</p>
                <p className="mt-0.5 text-[0.62rem] text-[#8d7a69]">on the rise</p>
              </div>
              <div aria-hidden="true" className="ml-auto flex h-7 items-end gap-[3px]">
                <span className="h-2 w-1 rounded-full bg-[#efb16e]" />
                <span className="h-3 w-1 rounded-full bg-[#efb16e]" />
                <span className="h-4 w-1 rounded-full bg-[#ed7900]/70" />
                <span className="h-5 w-1 rounded-full bg-[#ed7900]" />
                <span className="h-7 w-1 rounded-full bg-[#ed7900]" />
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-[12%] right-[-3%] z-0 hidden h-[190px] w-[190px] opacity-90 sm:block lg:bottom-[17%] lg:right-[-1%]"
          >
            <GrowthGraphic />
          </div>
          <p className="absolute bottom-[14%] right-[3%] z-10 hidden text-[0.58rem] font-bold uppercase tracking-[0.19em] text-[#d4a36f]/70 sm:block lg:bottom-[19%]">
            Growth in motion
          </p>
          <span aria-hidden="true" className="absolute left-[11%] top-[22%] h-1.5 w-1.5 rounded-full bg-[#f3a44b] shadow-[0_0_16px_4px_rgba(237,121,0,0.42)]" />
          <span aria-hidden="true" className="absolute bottom-[30%] left-[4%] h-1 w-1 rounded-full bg-white/60" />
        </div>
      </div>
    </section>
  );
}
