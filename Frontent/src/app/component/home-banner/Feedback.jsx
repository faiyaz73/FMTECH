
"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const feedbacks = [
  {
    name: "Rahul Sharma",
    role: "Business Owner",
    text: "The team helped us build a professional website that improved our online presence. Their work was smooth and professional.",
    initials: "RS",
  },
  {
    name: "Priya Verma",
    role: "Startup Founder",
    text: "Excellent digital marketing support. Their strategy and creative approach helped our business reach more customers.",
    initials: "PV",
  },
  {
    name: "Amit Khan",
    role: "Entrepreneur",
    text: "A great experience working with the team. The website design is modern, responsive and easy to manage.",
    initials: "AK",
  },
];

export default function Feedback() {
  return (
    <section className="relative overflow-hidden bg-[#080d19] px-5 py-24 text-white sm:px-8">

      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        <div className="mb-14 text-center">
          <span className="text-sm font-semibold uppercase tracking-[4px] text-orange-400">
            Client Feedback
          </span>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
            What Our Clients{" "}
            <span className="text-orange-400">Say About Us</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            We believe in building long-term relationships through
            quality work, creative solutions and reliable support.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {feedbacks.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-7 shadow-[0_15px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-all duration-300 hover:border-orange-400/40 hover:shadow-[0_20px_55px_rgba(249,115,22,0.18)]"
            >
              <div className="absolute right-6 top-6 text-orange-400/20 transition group-hover:text-orange-400/50">
                <Quote size={42} />
              </div>

              <div className="mb-6 flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={17} fill="currentColor" />
                ))}
              </div>

              <p className="min-h-28 text-sm leading-7 text-gray-300">
                “{item.text}”
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-orange-400/30 bg-gradient-to-br from-orange-500/25 to-blue-500/20 font-bold text-orange-300 shadow-lg shadow-orange-500/10">
                  {item.initials}
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
