"use client"
import React, { useState } from "react";
import { Plus, Minus, MessageCircle, ArrowUpRight } from "lucide-react";

const faqs = [
  {
    question: "How much does it cost to develop a website?",
    answer:
      "Website development costs depend on your requirements, design complexity, features, and functionality. At FMTECH, we provide solutions tailored to your business goals and budget.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "A standard business website may take around 1–3 weeks, while complex e-commerce websites and custom web applications may require more time depending on their features and requirements.",
  },
  {
    question: "Will my website be mobile-friendly and responsive?",
    answer:
      "Yes. We build responsive websites that adapt to mobile phones, tablets, laptops, and desktops to provide a smooth user experience across different screen sizes.",
  },
  {
    question: "Which technologies do you use for website development?",
    answer:
      "We work with HTML, CSS, JavaScript, React.js, Next.js, Node.js, PHP, WordPress, MongoDB, and Mongoose to create modern and scalable web solutions.",
  },
  {
    question: "Will my website be SEO-friendly?",
    answer:
      "Yes. We follow SEO-friendly development practices, including clean code structure, responsive layouts, optimized page loading, and proper heading structure to support search engine visibility.",
  },
  {
    question: "Can you redesign or improve my existing website?",
    answer:
      "Absolutely. We can redesign existing websites, improve their user interface, enhance performance, fix technical issues, and make them mobile-friendly.",
  },
  {
    question: "Do you provide website maintenance and support?",
    answer:
      "Yes. We can help with website updates, bug fixes, security improvements, performance optimization, and ongoing technical support based on your requirements.",
  },
  {
    question: "Will I be able to manage my website content?",
    answer:
      "Yes. We can build websites with content management functionality so you can update text, images, pages, products, and other content without needing to modify the code.",
  },
];

export default function FAQWeb() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-[#0B0D10] py-20 md:py-24">

      {/* Background Effects */}
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#A66B25]/10 blur-[130px]" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#D6A15D]/5 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">

          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D6A15D]/30 bg-[#D6A15D]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#D6A15D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6A15D]" />
            Frequently Asked Questions
          </span>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Frequently Asked Questions
            <span className="block text-[#D6A15D]">
              About Website Development.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 md:text-base">
            Find answers to common questions about our website development
            services, process, technologies, and ongoing support.
          </p>

        </div>

        {/* FAQ Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.75fr_1.25fr]">

          {/* Left Content */}
          <div className="lg:sticky lg:top-24">

            <div className="rounded-2xl border border-white/10 bg-[#15191E] p-7 md:p-8">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D6A15D]/20 bg-[#D6A15D]/10 text-[#D6A15D]">
                <MessageCircle size={27} />
              </div>

              <span className="text-xs font-semibold uppercase tracking-[2px] text-[#D6A15D]">
                Need More Information?
              </span>

              <h3 className="mt-3 text-2xl font-semibold leading-snug text-white">
                Have a Question About Your Website Project?
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                Every business has different requirements. Let's discuss
                your ideas and find the right digital solution for your brand.
              </p>

              <a
                href="/contact"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#D6A15D] px-6 py-3 text-sm font-semibold text-[#111419] transition-all duration-300 hover:bg-white"
              >
                Talk to Our Team
                <ArrowUpRight size={18} />
              </a>

            </div>

            <p className="mt-5 text-center text-xs text-gray-500 lg:text-left">
              FMTECH • Website Development Solutions
            </p>

          </div>

          {/* Right FAQ Accordion */}
          <div className="space-y-3">

            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#D6A15D]/40 bg-[#191E24]"
                      : "border-white/[0.08] bg-[#15191E] hover:border-white/20"
                  }`}
                >

                  {/* Question */}
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                  >

                    <div className="flex items-start gap-4">

                      <span
                        className={`mt-0.5 text-xs font-semibold ${
                          isOpen ? "text-[#D6A15D]" : "text-gray-500"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3
                        className={`text-sm font-semibold leading-6 sm:text-base ${
                          isOpen ? "text-white" : "text-gray-300"
                        }`}
                      >
                        {faq.question}
                      </h3>

                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "border-[#D6A15D] bg-[#D6A15D] text-[#111419]"
                          : "border-white/10 text-gray-400"
                      }`}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>

                  </button>

                  {/* Answer */}
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >

                    <div className="overflow-hidden">
                      <div className="ml-10 border-t border-white/10 px-5 pb-5 pt-4 sm:ml-12 sm:px-6">

                        <p className="text-sm leading-7 text-gray-400">
                          {faq.answer}
                        </p>

                      </div>
                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}
