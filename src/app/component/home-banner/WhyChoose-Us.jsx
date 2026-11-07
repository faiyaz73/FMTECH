
"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Creative Website Development",
    description:
      "We build modern, responsive and high-performance websites that turn visitors into customers.",
  },
  {
    number: "02",
    title: "Result-Driven Digital Marketing",
    description:
      "We create smart marketing strategies to improve your online visibility and business growth.",
  },
  {
    number: "03",
    title: "Customized Digital Solutions",
    description:
      "Every business is different. We develop solutions that match your unique goals and needs.",
  },
  {
    number: "04",
    title: "Modern Technology & Innovation",
    description:
      "We use modern technologies to create scalable, secure and future-ready digital experiences.",
  },
  {
    number: "05",
    title: "Reliable Support & Partnership",
    description:
      "We believe in long-term relationships and provide dedicated support at every step.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function WhyChooseUs() {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-bold uppercase tracking-wider text-orange-600">
            <Sparkles size={16} />
            Why Choose Us
          </span>

          <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-[#061747] md:text-5xl">
            We Create Digital Experiences That
            <span className="text-[]"> Drive Growth.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-500">
            From building powerful websites to growing your online presence,
            we bring everything together to move your business forward.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="relative overflow-hidden rounded-3xl bg-[#061747]">
              <Image
               src="/why-choose-us.jpg"
                alt="Website development and digital marketing team"
                width={700}
                height={850}
                className="h-[480px] w-full object-cover md:h-[620px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#061747]/65 via-transparent to-transparent" />
            </div>

            {/* Floating Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -right-2 rounded-2xl bg-[#CC902A] p-6 text-white shadow-xl md:-right-6"
            >
              <h3 className="text-3xl font-bold">360°</h3>
              <p className="mt-1 text-sm font-medium">
                Digital Growth Solutions
              </p>
            </motion.div>

            {/* Decorative Circle */}
            <div className="absolute -left-5 -top-5 -z-10 h-32 w-32 rounded-full border-[18px] border-orange-100" />
          </motion.div>

          {/* Right Animated Boxes */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col gap-4"
          >
            {reasons.map((reason) => (
              <motion.div
                key={reason.number}
                variants={itemVariants}
                whileHover={{
                  x: 8,
                  transition: { duration: 0.3 },
                }}
                className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_5px_25px_rgba(6,23,71,0.04)] transition-all duration-300 hover:border-[#CC902A] hover:bg-[#061747] hover:shadow-xl sm:p-6"
              >
                {/* Gold Hover Background */}
                <div className="absolute inset-y-0 left-0 w-1 bg-[#CC902A] transition-all duration-300 group-hover:w-full group-hover:opacity-10" />

                <div className="relative flex items-center gap-4">

                  {/* Number */}
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-sm font-bold text-[#CC902A] transition-all duration-300 group-hover:bg-[#CC902A] group-hover:text-white">
                    {reason.number}
                  </span>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-[#061747] transition-colors duration-300 group-hover:text-white sm:text-lg">
                      {reason.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500 transition-colors duration-300 group-hover:text-gray-300">
                      {reason.description}
                    </p>
                  </div>

                  {/* Animated Arrow */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gray-200 text-[#061747] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#CC902A] group-hover:bg-[#CC902A] group-hover:text-white">
                    <ArrowUpRight size={21} />
                  </div>

                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
