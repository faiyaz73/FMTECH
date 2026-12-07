
"use client";

import React, { useState } from "react";
import { Plus, Minus, ArrowUpRight } from "lucide-react";

const faqs = [
  {
    question: "How can I get started with FMTECH?",
    answer:
      "You can get started by filling out our contact form or emailing us your project requirements. Our team will connect with you to understand your goals and discuss the next steps.",
  },
  {
    question: "What services does FMTECH offer?",
    answer:
      "FMTECH provides Website Development, E-Commerce Development, Digital Marketing, SEO Services, and Custom Software Development solutions.",
  },
  {
    question: "How much does it cost to develop a website?",
    answer:
      "The cost depends on your project requirements, features, complexity, and design. Contact us with your requirements, and we will provide a suitable quotation.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "Project timelines depend on the size and complexity of the work. After understanding your requirements, we will share an estimated timeline.",
  },
  {
    question: "Do you provide customized digital solutions?",
    answer:
      "Yes! We create customized digital solutions based on your business goals, target audience, and specific requirements.",
  },
  {
    question: "Can I get support after project delivery?",
    answer:
      "Yes, we provide post-project support to help you with maintenance, updates, and technical assistance as per the agreed service plan.",
  },
  {
    question: "Do you work with startups and small businesses?",
    answer:
      "Absolutely! We work with startups, small businesses, and established companies to help them build and grow their digital presence.",
  },
  {
    question: "How soon will I receive a response?",
    answer:
      "Our team aims to respond to inquiries within 1–2 business days after receiving your contact form submission.",
  },
];

export default function ContactFAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-block text-sm font-bold tracking-[0.2em] text-[#A66B25]">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2 className="text-3xl font-bold leading-tight text-[#16110E] sm:text-4xl lg:text-5xl">
            Got Questions?{" "}
            <span className="text-[#A66B25]">We Have Answers.</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-600 sm:text-lg">
            Find answers to common questions about our services, project
            process, pricing, and how to get started with FMTECH.
          </p>
        </div>

        {/* FAQ List */}
        <div className="mx-auto max-w-4xl space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-xl border bg-[#F8F5F0] transition-all duration-300 ${
                  isOpen
                    ? "border-[#A66B25]/50 shadow-md"
                    : "border-gray-200 hover:border-[#A66B25]/40"
                }`}
              >
                {/* Question */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                >
                  <div className="flex items-center gap-4">
                    <span className="hidden text-sm font-bold text-[#A66B25] sm:block">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="text-base font-semibold text-[#16110E] sm:text-lg">
                      {faq.question}
                    </h3>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "bg-[#A66B25] text-white"
                        : "bg-white text-[#A66B25]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus size={18} />
                    ) : (
                      <Plus size={18} />
                    )}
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
                    <p className="border-t border-[#A66B25]/10 px-5 pb-6 pt-4 text-sm leading-7 text-gray-600 sm:px-7 sm:pl-[4.5rem] sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Still have questions? We are here to help.
          </p>

          <a
            href="mailto:info@fmtech.com"
            className="mt-4 inline-flex items-center gap-2 font-semibold text-[#A66B25] transition-all duration-300 hover:gap-3"
          >
            Contact Our Team
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}
