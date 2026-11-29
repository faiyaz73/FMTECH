
import {
  Code2,
  Search,
  PenTool,
  Mail,
  MapPin,
  Megaphone,
  MousePointerClick,
  Share2,
  Settings,
  Rocket,
  ArrowUpRight,
  Palette,
  PlayCircle,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "We create modern, responsive and high-performance websites that help businesses build a strong online presence.",
    icon: Code2,
    position: "xl:translate-y-20",
  },
  {
    number: "02",
    title: "SEO Optimization",
    description:
      "Improve your Google rankings, increase organic traffic and reach the right audience with effective SEO strategies.",
    icon: Search,
    position: "xl:translate-y-10",
  },
  {
    number: "03",
    title: "Content Writing",
    description:
      "Get engaging, informative and SEO-friendly content that connects with your audience and builds trust.",
    icon: PenTool,
    position: "xl:-translate-y-1",
  },
  {
    number: "04",
    title: "Email Marketing",
    description:
      "Connect with your customers through targeted email campaigns that build relationships and generate leads.",
    icon: Mail,
    position: "xl:translate-y-10",
  },
  {
    number: "05",
    title: "Google Business Profile",
    description:
      "Grow your local visibility and help customers find your business through Google Maps and local search.",
    icon: MapPin,
    position: "xl:translate-y-20",
  },
  {
    number: "06",
    title: "Meta Ads",
    description:
      "Reach potential customers and generate quality leads through strategic Facebook and Instagram advertising.",
    icon: Megaphone,
    position: "xl:translate-y-20",
  },
  {
    number: "07",
    title: "Google Ads",
    description:
      "Drive targeted traffic and generate business opportunities through performance-focused Google Ads campaigns.",
    icon: MousePointerClick,
    position: "xl:translate-y-10",
  },
  {
    number: "08",
    title: "Social Media Optimization",
    description:
      "Build brand awareness, improve engagement and grow your social media presence with creative strategies.",
    icon: Share2,
    position: "xl:translate-y-20",
  },
  {
    number: "09",
    title: "Graphic Designing",
    description:
      "Create attractive visual designs, social media creatives and brand graphics that make your business stand out.",
    icon: Palette,
    position: "xl:translate-y-10",
  },
  {
    number: "10",
    title: "PlayCircleMarketing",
    description:
      "Grow your PlayCircle channel with video optimization, audience engagement and effective marketing strategies.",
    icon: PlayCircle,
    position: "xl:translate-y-20",
  },
];

export default function ServicesShowcase() {
  return (
    <section className="relative isolate overflow-hidden bg-[#100b08] px-4 py-20 text-white sm:px-6 lg:px-10 lg:py-7">

      {/* Dotted Background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-100"
        style={{
          backgroundImage:
            "radial-gradient(circle, #665044 1px, transparent 1.5px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-[55%] -z-10 h-[150px] w-[750px] -translate-x-1/2 rounded-full bg-orange-600/20 blur-[130px]" />

      {/* Decorative Dots */}
      <span className="absolute left-[22%] top-28 h-1 w-1 rounded-full bg-pink-500" />
      <span className="absolute right-[20%] top-40 h-1 w-1 rounded-full bg-purple-500" />
      <span className="absolute right-[25%] bottom-36 h-1 w-1 rounded-full bg-cyan-400" />
      <span className="absolute left-[12%] bottom-44 h-1 w-1 rounded-full bg-orange-400" />

      {/* Section Heading */}
      <div className="relative z-10 mx-auto mb-16 max-w-4xl text-center">

        <div className="mb-4 flex items-center justify-center gap-2">
          <span className="text-orange-500">✦</span>

          <span className="text-[11px] font-bold uppercase tracking-[4px] text-orange-400">
            Our Services
          </span>
        </div>

        <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
          Grow Your Business With

          <span className="mt-2 block text-orange-500">
            Powerful Digital Solutions!
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
          We combine creativity, technology and smart marketing
          strategies to help your business grow in the digital world.
        </p>
      </div>

      {/* Services Grid */}
      <div className="relative z-10 mx-auto grid max-w-[1550px] grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5 xl:gap-5">

        {services.map((service) => {
          const Icon = service.icon;

          return (
            <div
              key={service.number}
              className={`
                group relative min-h-[205px] overflow-hidden
                rounded-xl border border-white/10
                bg-[#302b29]/95 p-6
                shadow-xl shadow-black/20 backdrop-blur-md
                transition-all duration-500
                hover:-translate-y-2
                hover:border-orange-500/70
                hover:bg-[#39302b]
                hover:shadow-[0_15px_45px_rgba(249,115,22,0.12)]
                ${service.position}
              `}
            >

              {/* Card Number */}
              <span className="absolute right-5 top-5 text-[10px] font-bold tracking-widest text-orange-500">
                {service.number}.
              </span>

              {/* Icon */}
              <div className="mb-5 inline-flex text-orange-500 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Icon size={36} strokeWidth={1.5} />
              </div>

              {/* Card Title */}
              <h3 className="mb-3 pr-3 text-lg font-bold tracking-tight text-white">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-[12px] leading-6 text-gray-300">
                {service.description}
              </p>

              {/* Hover Arrow */}
              <ArrowUpRight
                size={18}
                className="absolute bottom-5 right-5 text-orange-500 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
              />

              {/* Bottom Hover Line */}
              <div className="absolute bottom-0 left-6 h-[2px] w-0 bg-orange-500 transition-all duration-500 group-hover:w-16" />

            </div>
          );
        })}

      </div>

      {/* Rocket Area */}
      <div className="pointer-events-none relative mx-auto mt-20 flex h-[250px] max-w-3xl items-end justify-center">

        {/* Circular Orbit */}
        <div className="absolute bottom-[-250px] left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full border border-orange-500/70 shadow-[0_0_70px_rgba(249,115,22,0.12)] sm:h-[550px] sm:w-[550px]" />

        {/* Orange Glow */}
        <div className="absolute bottom-0 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-orange-500/40 blur-[75px]" />

        {/* Rocket */}
        <div className="relative z-10 mb-4 flex flex-col items-center">

          {/* Gear Icon */}
          <Settings
            size={38}
            strokeWidth={1.5}
            className="absolute -right-16 top-10 text-orange-400"
          />

          {/* Rocket Body */}
          <div className="relative flex h-32 w-20 items-center justify-center rounded-[50%_50%_42%_42%] border-4 border-orange-300 bg-[#fff7ed] shadow-[0_0_35px_rgba(249,115,22,0.25)]">

            {/* Rocket Head */}
            <div className="absolute -top-1 h-7 w-11 rounded-t-full bg-orange-500" />

            {/* Rocket Window */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-[5px] border-orange-950 bg-orange-200">
              <div className="h-5 w-5 rounded-full bg-orange-50" />
            </div>

          </div>

          {/* Rocket Wings */}
          <div className="absolute bottom-5 -left-4 h-10 w-7 rotate-12 rounded-bl-full rounded-tr-full bg-orange-400" />

          <div className="absolute bottom-5 -right-4 h-10 w-7 -rotate-12 rounded-br-full rounded-tl-full bg-orange-400" />

          {/* Rocket Fire */}
          <div className="mt-[-2px] h-16 w-8 rounded-b-full bg-gradient-to-b from-orange-400 via-orange-500 to-transparent blur-[2px]" />

          {/* Rocket Icon */}
          <Rocket
            size={20}
            className="absolute -bottom-9 text-orange-300"
          />

        </div>
      </div>

      {/* Bottom Cloud Shape */}
      <div className="pointer-events-none absolute -bottom-12 left-0 h-20 w-full rounded-[50%_50%_0_0] bg-[#f5f1ed]" />

    </section>
  );
}
