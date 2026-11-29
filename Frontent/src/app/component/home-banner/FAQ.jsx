
"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What services does FMTech provide?",
    answer:
      "FMTech provides professional services including Website Development, SEO, Social Media Marketing, Google Ads, Meta Ads, UI/UX Design and Digital Marketing solutions to help businesses grow online.",
  },
  {
    question: "Why should I choose FMTech for my business?",
    answer:
      "We focus on modern technology, creative strategies, responsive websites and result-oriented digital marketing solutions to help your business build a strong online presence.",
  },
  {
    question: "Does FMTech provide custom website development?",
    answer:
      "Yes! We create customized, responsive and user-friendly websites based on your business requirements using modern technologies like React, Next.js, Node.js and MongoDB.",
  },
  {
    question: "How can SEO help my business?",
    answer:
      "SEO helps improve your website's visibility on search engines like Google, attract organic traffic, reach potential customers and build long-term online growth.",
  },
  {
    question: "Do you provide Social Media Marketing services?",
    answer:
      "Yes, we help businesses grow on platforms like Instagram, Facebook and LinkedIn through content planning, creative posts, audience engagement and paid advertising campaigns.",
  },
  {
    question: "How much does a website or digital marketing service cost?",
    answer:
      "The cost depends on your project requirements, features, business goals and selected services. Contact our team to discuss your needs and receive a customized quotation.",
  },
  {
    question: "How can I get started with FMTech?",
    answer:
      "Getting started is simple. Contact our team, share your business requirements and goals, and we will help you choose the right digital solution for your business.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#0C0E19] py-20 px-4 sm:px-6 lg:px-8">

      {/* Background Effects */}
      <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-[#CC902A]/15 blur-[100px]" />

      <div className="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-blue-600/15 blur-[100px]" />

      <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#CC902A]/10 blur-[120px]" />

      {/* Main Container */}
      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#CC902A]/30 bg-[#CC902A]/10 px-5 py-2 text-xs font-bold tracking-[2px] text-[#CC902A] sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-[#CC902A]" />
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Everything You Need to Know About{" "}
            <span className="text-[#CC902A]">
              FMTech
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Have questions about our services? Find answers to common
            questions about web development and digital marketing.
            We are here to help your business grow digitally.
          </p>

        </div>

        {/* FAQ Layout */}
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Left Information Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#CC902A]/20 bg-gradient-to-br from-[#171C2D] to-[#111522] p-7 sm:p-9">

            {/* Card Glow */}
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#CC902A]/10 blur-[70px]" />

            <div className="relative">

              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#CC902A]/30 bg-[#CC902A]/10 text-3xl text-[#CC902A]">
                💬
              </div>

              <span className="text-sm font-semibold uppercase tracking-widest text-[#CC902A]">
                Need More Help?
              </span>

              <h3 className="mt-4 text-3xl font-bold leading-snug text-white sm:text-4xl">
                Still Have Questions?
              </h3>

              <p className="mt-5 text-base leading-8 text-gray-400">
                Have a project in mind or need help choosing the right
                digital solution? Our team is ready to understand your
                requirements and help you move forward.
              </p>

              {/* Features */}
              <div className="mt-8 space-y-4">

                {[
                   "Personalized Project Consultation",
  "Professional Digital Solutions",
  "Dedicated Customer Support",
  "Affordable & Transparent Pricing",
  "On-Time Project Delivery",
  "Scalable & Reliable Solutions",
  "Result-Driven Digital Strategies"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#CC902A]/15 text-sm text-[#CC902A]">
                      ✓
                    </span>
                    <span className="text-sm text-gray-300">
                      {item}
                    </span>
                  </div>
                ))}

              </div>
            </div>

            <div className="relative mt-10">

              <a
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#CC902A] px-6 py-4 font-bold text-[#0C0E19] transition-all duration-300 hover:bg-[#E5B75A] hover:shadow-lg hover:shadow-[#CC902A]/20 sm:w-fit"
              >
                Contact Our Team
                <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <p className="mt-4 text-sm text-gray-500">
                Let's build something great together.
              </p>

            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">

            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#CC902A]/50 bg-[#CC902A]/[0.07] shadow-lg shadow-black/20"
                      : "border-white/[0.08] bg-[#151824]/70 hover:border-[#CC902A]/30"
                  }`}
                >

                  {/* Question */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(isOpen ? -1 : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >

                    <div className="flex items-center gap-4">

                      <span
                        className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold sm:flex ${
                          isOpen
                            ? "bg-[#CC902A] text-[#0C0E19]"
                            : "bg-white/[0.06] text-gray-400"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={`text-sm font-semibold leading-6 sm:text-base ${
                          isOpen
                            ? "text-[#CC902A]"
                            : "text-white group-hover:text-[#CC902A]"
                        }`}
                      >
                        {faq.question}
                      </span>

                    </div>

                    {/* Plus / Minus Icon */}
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[#CC902A] text-[#0C0E19]"
                          : "bg-white/[0.07] text-gray-300 group-hover:bg-[#CC902A]/15 group-hover:text-[#CC902A]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>

                  </button>

                  {/* Answer */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >

                    <div className="overflow-hidden">

                      <p className="border-t border-white/[0.06] px-5 pb-6 pt-5 text-sm leading-7 text-gray-400 sm:px-6 sm:pl-[4.75rem] sm:text-base">
                        {faq.answer}
                      </p>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

        {/* Bottom Text */}
        <div className="mt-14 text-center">
          <p className="text-sm text-gray-500">
            Can't find what you're looking for?{" "}
            <a
              href="/contact"
              className="font-semibold text-[#CC902A] transition hover:text-[#E5B75A]"
            >
              Talk to our experts →
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
