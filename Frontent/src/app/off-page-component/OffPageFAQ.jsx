"use client"
import React, { useState } from "react";
import {
  Plus,
  Minus,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const faqs = [
  {
    question: "What is Off-Page SEO?",
    answer:
      "Off-page SEO refers to activities performed outside your website to improve its credibility, authority and online visibility. It includes link building, brand mentions, digital PR, local citations and relationship-driven outreach.",
  },
  {
    question: "Why are backlinks important for SEO?",
    answer:
      "Backlinks from relevant and trustworthy websites can help search engines discover your pages and understand your website's credibility. Quality and relevance matter more than simply collecting a large number of links.",
  },
  {
    question: "What is link building in SEO?",
    answer:
      "Link building is the process of earning backlinks from other websites through useful content, guest contributions, publisher outreach and genuine industry relationships.",
  },
  {
    question: "How long does Off-Page SEO take to show results?",
    answer:
      "Off-page SEO is a long-term activity. Results depend on your website's current authority, competition, backlink profile, industry and consistency of the strategy. Improvements in visibility may take several months.",
  },
  {
    question: "Are all backlinks good for my website?",
    answer:
      "No. Not every backlink is valuable. Links from irrelevant, low-quality or manipulative websites can create risks. A sustainable strategy prioritizes relevant, trustworthy and naturally earned backlinks.",
  },
  {
    question: "What is the difference between On-Page SEO and Off-Page SEO?",
    answer:
      "On-page SEO focuses on optimizing elements within your website, such as content, headings, internal links and page structure. Off-page SEO focuses on external signals such as backlinks, brand mentions and online reputation.",
  },
  {
    question: "Can Off-Page SEO improve local search visibility?",
    answer:
      "Yes. Relevant local citations, consistent business information, genuine reviews and local industry mentions can support local search visibility and help customers discover your business.",
  },
  {
    question: "How does FMTECH approach Off-Page SEO?",
    answer:
      "At FMTECH, we begin with website and backlink audits, competitor research and opportunity analysis. We then develop a tailored strategy involving relevant link building, ethical outreach and ongoing performance monitoring.",
  },
];

export default function OffPageFAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative overflow-hidden bg-[#111419] py-24 lg:py-28">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#ED7908]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#ED7908]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* Left Content */}
          <div className="lg:sticky lg:top-24">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ED7908]/30 bg-[#ED7908]/10 px-4 py-2">
              <Sparkles size={15} className="text-[#ED7908]" />
              <span className="text-xs font-semibold uppercase tracking-[2px] text-[#ED7908]">
                Frequently Asked Questions
              </span>
            </div>

            
<h2 className="max-w-lg text-3xl font-bold leading-[1.2] text-white sm:text-4xl lg:text-[42px]">
  Everything You Need
  <br />
  to Know About
  <br />
  <span className="text-[#ED7908]">
    Off-Page SEO.
  </span>
</h2>


            <p className="mt-6 text-base leading-8 text-gray-400">
              Explore common questions about backlinks, link building,
              website authority, and how off-page SEO contributes to
              long-term search engine visibility.
            </p>

            {/* Help Card */}
            <div className="mt-9 rounded-2xl border border-[#ED7908]/20 bg-[#191E25] p-6 sm:p-7">

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#ED7908]/10 text-[#ED7908]">
                <MessageCircle size={24} />
              </div>

              <h3 className="text-xl font-semibold text-white">
                Still Have Questions?
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-400">
                Let's discuss your website and find the right off-page SEO
                strategy for your business.
              </p>

              <a
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#ED7908] transition-all hover:gap-3"
              >
                Talk to Our SEO Team
                <ArrowUpRight size={18} />
              </a>

            </div>
          </div>

          {/* Right FAQ Accordion */}
          <div className="space-y-4">

            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[#ED7908]/50 bg-[#1B2027]"
                      : "border-white/10 bg-[#191E25] hover:border-white/20"
                  }`}
                >

                  {/* Question */}
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6"
                  >

                    <div className="flex items-center gap-4">
                      <span
                        className={`hidden text-xs font-bold tracking-widest sm:block ${
                          isOpen ? "text-[#ED7908]" : "text-gray-500"
                        }`}
                      >
                        0{index + 1}
                      </span>

                      <span
                        className={`text-sm font-semibold leading-6 sm:text-base ${
                          isOpen ? "text-[#ED7908]" : "text-white"
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all ${
                        isOpen
                          ? "bg-[#ED7908] text-white"
                          : "bg-white/[0.06] text-gray-400"
                      }`}
                    >
                      {isOpen ? <Minus size={17} /> : <Plus size={17} />}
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
                      <div className="border-t border-white/[0.07] px-5 pb-6 pt-4 sm:px-6">
                        <p className="text-sm leading-8 text-gray-400">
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
