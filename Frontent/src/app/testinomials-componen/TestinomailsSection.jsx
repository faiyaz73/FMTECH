
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Users,
  Lightbulb,
  TrendingUp,
  Headset,
  MessageSquare,
  ClipboardList,
  Code2,
  Rocket,
  Plus,
  Minus,
  CheckCircle2,
} from "lucide-react";

// ==========================================
// FAQ DATA
// ==========================================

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

// ==========================================
// WHY CHOOSE US DATA
// ==========================================

const benefits = [
  {
    icon: Users,
    title: "Expert Team",
    description:
      "A dedicated team focused on delivering quality digital solutions for your business.",
  },
  {
    icon: Lightbulb,
    title: "Creative Solutions",
    description:
      "Innovative ideas and strategies tailored to your business needs and goals.",
  },
  {
    icon: TrendingUp,
    title: "Growth Focused",
    description:
      "Digital solutions designed to strengthen your online presence and business growth.",
  },
  {
    icon: Headset,
    title: "Reliable Support",
    description:
      "Clear communication and ongoing assistance throughout your project journey.",
  },
];

// ==========================================
// WORKING PROCESS DATA
// ==========================================

const processSteps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Share Your Requirements",
    description:
      "Tell us about your business, goals, and project requirements.",
  },
  {
    number: "02",
    icon: ClipboardList,
    title: "Discussion & Planning",
    description:
      "We understand your needs and prepare the right project strategy.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Design & Development",
    description:
      "Our team brings your ideas to life with modern technology.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Delivery & Support",
    description:
      "We deliver your project and provide the required support.",
  },
];

// ==========================================
// MAIN CONTACT PAGE COMPONENT
// ==========================================

export default function FMtech() {
  // FAQ State
  const [activeIndex, setActiveIndex] = useState(0);

  // Contact Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    subject: "",
    message: "",
  });

  // ==========================================
  // FORM INPUT HANDLER
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // FORM SUBMIT HANDLER
  // ==========================================

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    alert(
      "Thank you! Your message has been submitted successfully."
    );

    // Reset Form
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      budget: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="w-full overflow-hidden bg-white">

      {/* ========================================
          01. HERO SECTION
      ======================================== */}

      <section className="relative flex min-h-[460px] items-center overflow-hidden bg-[#25201C] sm:min-h-[520px] lg:min-h-[580px]">

        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/Modern Golden Office Testimonials.png')",
          }}
        />

        {/* Background Overlay */}
        <div className="absolute inset-0 bg-[#16110E]/75" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
          <div className="max-w-3xl">

            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6A15D]/30 bg-[#D6A15D]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-[#E5B875]">
              <Sparkles size={15} />
              Get In Touch With FMTECH
            </span>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Let's Build Something{" "}
              <span className="text-[#D6A15D]">
                Great Together.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              Have a project in mind or looking to grow your business
              online? Let's connect and create digital solutions that
              move your business forward.
            </p>

            {/* Hero Buttons */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#contact-form"
                className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#D6A15D] px-7 py-4 text-sm font-bold text-[#25201C] transition-all duration-300 hover:bg-[#E5B875]"
              >
                Start Your Project

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#D6A15D] hover:text-[#D6A15D]"
              >
                Explore Services
                <ArrowRight size={17} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================
          02. CONTACT INFORMATION SECTION
      ======================================== */}

      <section className="bg-[#F8F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* Section Heading */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A66B25]">
              Get In Touch
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#16110E] sm:text-4xl">
              Let's Start a{" "}
              <span className="text-[#A66B25]">
                Conversation.
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-600">
              Whether you need a new website, want to improve your online
              presence, or need a custom digital solution, our team is
              ready to help you take the next step.
            </p>
          </div>

          {/* Contact Information Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {/* Email */}
            <a
              href="mailto:info@fmtech.com"
              className="group rounded-xl border border-[#E7DED2] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A66B25]/50 hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#F8F5F0] text-[#A66B25] transition-colors group-hover:bg-[#A66B25] group-hover:text-white">
                <Mail size={22} />
              </div>

              <h3 className="text-lg font-bold text-[#16110E]">
                Email Address
              </h3>

              <p className="mt-2 break-all text-sm text-gray-600">
                info@fmtech.com
              </p>
            </a>

            {/* Phone */}
            <div className="group rounded-xl border border-[#E7DED2] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A66B25]/50 hover:shadow-lg">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#F8F5F0] text-[#A66B25] transition-colors group-hover:bg-[#A66B25] group-hover:text-white">
                <Phone size={22} />
              </div>

              <h3 className="text-lg font-bold text-[#16110E]">
                Phone Number
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Add Your Contact Number
              </p>
            </div>

            {/* Location */}
            <div className="group rounded-xl border border-[#E7DED2] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A66B25]/50 hover:shadow-lg">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#F8F5F0] text-[#A66B25] transition-colors group-hover:bg-[#A66B25] group-hover:text-white">
                <MapPin size={22} />
              </div>

              <h3 className="text-lg font-bold text-[#16110E]">
                Our Location
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Delhi, India
              </p>
            </div>

            {/* Working Hours */}
            <div className="group rounded-xl border border-[#E7DED2] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A66B25]/50 hover:shadow-lg">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#F8F5F0] text-[#A66B25] transition-colors group-hover:bg-[#A66B25] group-hover:text-white">
                <Clock size={22} />
              </div>

              <h3 className="text-lg font-bold text-[#16110E]">
                Working Hours
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Monday – Saturday
                <br />
                10 AM – 7 PM
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================
          03. CONTACT FORM SECTION
      ======================================== */}

      <section
        id="contact-form"
        className="bg-white py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">

          {/* Left Content */}
          <div className="flex flex-col justify-center">

            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A66B25]">
              Have A Project In Mind?
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#16110E] sm:text-4xl lg:text-5xl">
              Tell Us About{" "}
              <span className="text-[#A66B25]">
                Your Project.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-base leading-8 text-gray-600">
              Share your requirements with us, and our team will get
              back to you with the right strategy and solutions to
              help your business grow.
            </p>

            {/* Benefits List */}
            <div className="mt-9 space-y-5">
              {[
                {
                  title: "Personalized Solutions",
                  description:
                    "Solutions tailored to your business requirements.",
                },
                {
                  title: "Clear Communication",
                  description:
                    "Transparent discussions throughout your project.",
                },
                {
                  title: "Dedicated Project Support",
                  description:
                    "Assistance to help move your project forward.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F8F5F0] text-[#A66B25]">
                    <CheckCircle2 size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#16110E]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="rounded-2xl border border-[#EAE3D9] bg-[#F8F5F0] p-6 sm:p-9">

            <div className="mb-7">
              <h3 className="text-2xl font-bold text-[#16110E]">
                Send Us a Message
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                Fill in the details below and tell us about your project.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Name and Email */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#25201C]">
                    Full Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-[#E3D9CC] bg-white px-4 py-3.5 text-sm text-[#16110E] outline-none transition focus:border-[#A66B25] focus:ring-2 focus:ring-[#A66B25]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#25201C]">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-[#E3D9CC] bg-white px-4 py-3.5 text-sm text-[#16110E] outline-none transition focus:border-[#A66B25] focus:ring-2 focus:ring-[#A66B25]/10"
                  />
                </div>

                {/* Phone and Company */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#25201C]">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full rounded-lg border border-[#E3D9CC] bg-white px-4 py-3.5 text-sm text-[#16110E] outline-none transition focus:border-[#A66B25] focus:ring-2 focus:ring-[#A66B25]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#25201C]">
                    Company Name
                  </label>

                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className="w-full rounded-lg border border-[#E3D9CC] bg-white px-4 py-3.5 text-sm text-[#16110E] outline-none transition focus:border-[#A66B25] focus:ring-2 focus:ring-[#A66B25]/10"
                  />
                </div>

              </div>

              {/* Service and Budget */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#25201C]">
                    Service Interested In *
                  </label>

                  <select
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E3D9CC] bg-white px-4 py-3.5 text-sm text-gray-600 outline-none focus:border-[#A66B25] focus:ring-2 focus:ring-[#A66B25]/10"
                  >
                    <option value="">Select a service</option>
                    <option value="Website Development">
                      Website Development
                    </option>
                    <option value="E-Commerce Development">
                      E-Commerce Development
                    </option>
                    <option value="Digital Marketing">
                      Digital Marketing
                    </option>
                    <option value="SEO Services">
                      SEO Services
                    </option>
                    <option value="Software Development">
                      Software Development
                    </option>
                    <option value="Other Services">
                      Other Services
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#25201C]">
                    Project Budget
                  </label>

                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E3D9CC] bg-white px-4 py-3.5 text-sm text-gray-600 outline-none focus:border-[#A66B25] focus:ring-2 focus:ring-[#A66B25]/10"
                  >
                    <option value="">Select your budget</option>
                    <option value="Below ₹25,000">
                      Below ₹25,000
                    </option>
                    <option value="₹25,000 – ₹50,000">
                      ₹25,000 – ₹50,000
                    </option>
                    <option value="₹50,000 – ₹1,00,000">
                      ₹50,000 – ₹1,00,000
                    </option>
                    <option value="₹1,00,000 – ₹3,00,000">
                      ₹1,00,000 – ₹3,00,000
                    </option>
                    <option value="Above ₹3,00,000">
                      Above ₹3,00,000
                    </option>
                    <option value="Not Decided Yet">
                      Not Decided Yet
                    </option>
                  </select>
                </div>

              </div>

              {/* Subject */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#25201C]">
                  Subject *
                </label>

                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter your subject"
                  className="w-full rounded-lg border border-[#E3D9CC] bg-white px-4 py-3.5 text-sm text-[#16110E] outline-none transition focus:border-[#A66B25] focus:ring-2 focus:ring-[#A66B25]/10"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#25201C]">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project requirements..."
                  className="w-full resize-none rounded-lg border border-[#E3D9CC] bg-white px-4 py-3.5 text-sm text-[#16110E] outline-none transition focus:border-[#A66B25] focus:ring-2 focus:ring-[#A66B25]/10"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-lg bg-[#25201C] px-6 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#A66B25]"
              >
                Send Message

                <Send
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <p className="text-center text-xs leading-6 text-gray-500">
                We respect your privacy. Your information will only be
                used to respond to your inquiry.
              </p>

            </form>
          </div>
        </div>
      </section>

      {/* ========================================
          04. WHY CHOOSE FMTECH SECTION
      ======================================== */}

      <section className="bg-[#F8F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* Section Heading */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A66B25]">
              Why Work With Us
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#16110E] sm:text-4xl">
              Your Vision,{" "}
              <span className="text-[#A66B25]">
                Our Digital Expertise.
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-600">
              We combine creativity, technology, and strategic thinking
              to deliver digital solutions that help businesses grow,
              connect with customers, and achieve their goals.
            </p>
          </div>

          {/* Benefits Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-xl border border-[#E7DED2] bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#A66B25]/40 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F8F5F0] text-[#A66B25] transition-all duration-300 group-hover:bg-[#A66B25] group-hover:text-white">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#16110E]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                  <div className="mt-5 h-1 w-10 rounded-full bg-[#D6A15D] transition-all duration-300 group-hover:w-16" />
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================
          05. OUR WORKING PROCESS SECTION
      ======================================== */}

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* Section Heading */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A66B25]">
              How We Work
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#16110E] sm:text-4xl">
              Simple Steps.{" "}
              <span className="text-[#A66B25]">
                Powerful Results.
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-600">
              Our streamlined process makes it easy to turn your
              ideas into effective digital solutions.
            </p>
          </div>

          {/* Process Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative rounded-xl border border-[#EAE3D9] bg-[#F8F5F0] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#A66B25]/50 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#25201C] text-[#D6A15D] transition-all duration-300 group-hover:bg-[#A66B25] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-3xl font-bold text-[#D6A15D]/50">
                      {step.number}
                    </span>

                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#16110E]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {step.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[#E5DCCF] pt-4">
                    <span className="text-[10px] font-bold tracking-[2px] text-[#A66B25]">
                      OUR PROCESS
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="text-[#A66B25] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================
          06. FAQ SECTION
      ======================================== */}

      <section className="bg-[#EAE3D9] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          {/* FAQ Heading */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A66B25]">
              Frequently Asked Questions
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#16110E] sm:text-4xl">
              Got Questions?{" "}
              <span className="text-[#A66B25]">
                We Have Answers.
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-600">
              Find answers to common questions about our services,
              project process, pricing, and how to get started with FMTECH.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="mx-auto max-w-4xl space-y-4">

            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-[#A66B25]/50 shadow-md"
                      : "border-[#DED5C9] hover:border-[#A66B25]/40"
                  }`}
                >

                  {/* FAQ Question */}
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(isOpen ? -1 : index)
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
                          : "bg-[#F8F5F0] text-[#A66B25]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={18} />
                      ) : (
                        <Plus size={18} />
                      )}
                    </span>

                  </button>

                  {/* FAQ Answer */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-[#EAE3D9] px-5 pb-6 pt-4 text-sm leading-7 text-gray-600 sm:px-7 sm:pl-[4.5rem] sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>

                </div>
              );
            })}

          </div>

          {/* FAQ Contact Link */}
          <div className="mt-10 text-center">
            <p className="text-sm text-gray-600">
              Still have questions? We are here to help.
            </p>

            <a
              href="mailto:info@fmtech.com"
              className="mt-3 inline-flex items-center gap-2 font-bold text-[#A66B25] transition-all hover:gap-3"
            >
              Contact Our Team
              <ArrowUpRight size={18} />
            </a>
          </div>

        </div>
      </section>

      {/* ========================================
          07. FINAL CTA SECTION
      ======================================== */}

      <section className="w-full bg-[#25201C] px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-[#332A22] px-6 py-12 sm:px-10 md:px-14 md:py-16 lg:px-20">

          {/* Decorative Background Effects */}
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#D6A15D]/15 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-[#D6A15D]/10 blur-[90px]" />

          {/* CTA Content */}
          <div className="relative flex flex-col items-center justify-between gap-10 text-center lg:flex-row lg:text-left">

            <div className="max-w-2xl">
              <span className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-[#D6A15D]">
                <Sparkles size={15} />
                Let's Work Together
              </span>

              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[44px]">
                Let's Build Something{" "}
                <span className="text-[#D6A15D]">
                  Great Together.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 md:text-base">
                Have an idea or looking to grow your business online?
                Connect with FMTECH and let's turn your vision into
                a powerful digital solution.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex w-full shrink-0 flex-col items-center gap-4 sm:w-auto sm:flex-row">

              <Link
                href="#contact-form"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#D6A15D] px-7 py-4 text-sm font-bold text-[#25201C] transition-all duration-300 hover:bg-[#E5B875] sm:w-auto"
              >
                Get In Touch

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <Link
                href="/services"
                className="inline-flex w-full items-center justify-center rounded-lg border border-white/25 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#D6A15D] hover:text-[#D6A15D] sm:w-auto"
              >
                Our Services
              </Link>

            </div>
          </div>

          {/* CTA Divider */}
          <div className="relative mt-12 h-px w-full bg-white/15" />

          {/* Footer Text */}
          <div className="relative mt-5 flex flex-col items-center justify-between gap-3 text-xs text-white/45 sm:flex-row">
            <span>
              FMTECH — Digital Solutions for Growing Businesses
            </span>

            <span>
              Your Vision. Our Expertise.
            </span>
          </div>

        </div>
      </section>

    </main>
  );
}
