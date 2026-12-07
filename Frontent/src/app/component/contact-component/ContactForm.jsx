
"use client";

import React, { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contact Form Data:", formData);
  };

  const inputStyle =
    "w-full rounded-xl border border-gray-200 bg-[#FAF9F7] px-4 py-3.5 text-sm text-[#16110E] outline-none transition placeholder:text-gray-400 focus:border-[#A66B25] focus:ring-1 focus:ring-[#A66B25]";

  const labelStyle =
    "mb-2 block text-sm font-medium text-[#302820]";

  return (
    <section className="w-full bg-[#F8F5F0] px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <span className="mb-4 inline-block text-sm font-semibold tracking-[0.25em] text-[#A66B25]">
            HAVE A PROJECT IN MIND?
          </span>

          <h2 className="mb-5 text-3xl font-bold leading-tight text-[#16110E] sm:text-4xl lg:text-5xl">
            Tell Us About Your{" "}
            <span className="text-[#A66B25]">
              Project
            </span>
          </h2>

          <p className="text-sm leading-7 text-gray-600 sm:text-base">
            Share your requirements with us, and our team will get back to
            you with the right strategy and solutions to help your business
            grow.
          </p>

        </div>

        {/* Contact Form Card */}
        <div className="mx-auto max-w-5xl rounded-3xl border border-gray-200 bg-white p-5 shadow-xl sm:p-8 lg:p-12">

          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

              {/* Full Name */}
              <div>
                <label className={labelStyle}>
                  Full Name *
                </label>

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputStyle}
                  required
                />
              </div>

              {/* Email Address */}
              <div>
                <label className={labelStyle}>
                  Email Address *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className={inputStyle}
                  required
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className={labelStyle}>
                  Phone Number *
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className={inputStyle}
                  required
                />
              </div>

              {/* Company Name */}
              <div>
                <label className={labelStyle}>
                  Company Name
                </label>

                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your company name"
                  className={inputStyle}
                />
              </div>

              {/* Service Dropdown */}
              <div>
                <label className={labelStyle}>
                  Service Interested In *
                </label>

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={inputStyle}
                  required
                >
                  <option value="" disabled>
                    Select a service
                  </option>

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

              {/* Budget Dropdown */}
              <div>
                <label className={labelStyle}>
                  Budget
                </label>

                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={inputStyle}
                >
                  <option value="" disabled>
                    Select your budget
                  </option>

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

              {/* Subject */}
              <div className="md:col-span-2">
                <label className={labelStyle}>
                  Subject *
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter your subject"
                  className={inputStyle}
                  required
                />
              </div>

              {/* Message */}
              <div className="md:col-span-2">
                <label className={labelStyle}>
                  Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project"
                  rows={6}
                  className={`${inputStyle} resize-none`}
                  required
                />
              </div>

            </div>

            {/* Submit Button & Privacy Text */}
            <div className="pt-2 text-center">

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#A66B25] px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#8C591E] hover:shadow-lg sm:w-auto"
              >
                Send Message
                <span className="text-lg">→</span>
              </button>

              <p className="mt-5 text-xs leading-6 text-gray-500">
                We respect your privacy. Your information will only be used
                to respond to your inquiry.
              </p>

            </div>

          </form>

        </div>
      </div>
    </section>
  );
}
