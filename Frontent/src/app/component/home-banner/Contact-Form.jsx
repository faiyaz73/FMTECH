
import React from 'react';

export default function ContactForm() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="text-amber-600 font-semibold uppercase tracking-widest text-sm">
            Contact Us
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-[#061747] mt-3">
            Get In Touch With Us
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Have any questions? We are always ready to help you.
            Feel free to contact us anytime.
          </p>
        </div>

        {/* Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Left Content */}
          
<div>
  <h3 className="text-2xl md:text-3xl font-bold text-[#061747] mb-5">
    Let's Talk About Your Needs
  </h3>

  <p className="text-gray-600 leading-7 mb-8">
    Whether you have a question, need assistance, or want to
    discuss a project, our team is here to support you.
    Send us a message and we will be happy to connect with you.
  </p>

  <div className="space-y-6">

    {/* Address */}
    <a
      href="https://www.google.com/maps/search/?api=1&query=India"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 group"
    >
      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-xl group-hover:bg-[#061747] transition">
        📍
      </div>

      <div>
        <h4 className="font-semibold text-[#061747] group-hover:text-amber-600 transition">
          Our Location
        </h4>
        <p className="text-gray-500 text-sm">
          C Block, Wazirabad Road, Bhajanpura, New Mustafabad, Delhi - 110094
        </p>
      </div>
    </a>

    {/* Email */}
    <a
      href="mailto:faiyazansari15901@gmail.com"
      className="flex items-center gap-4 group"
    >
      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-xl group-hover:bg-[#061747] transition">
        ✉️
      </div>

      <div>
        <h4 className="font-semibold text-[#061747] group-hover:text-amber-600 transition">
          Email Address
        </h4>
        <p className="text-gray-500 text-sm">
          faiyazansari15901@gmail.com
        </p>
      </div>
    </a>

    {/* Phone */}
    <a
      href="tel:+917379622151"
      className="flex items-center gap-4 group"
    >
      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-xl group-hover:bg-[#061747] transition">
        📞
      </div>

      <div>
        <h4 className="font-semibold text-[#061747] group-hover:text-amber-600 transition">
          Phone Number
        </h4>
        <p className="text-gray-500 text-sm">
          +91 7379622151
        </p>
      </div>
    </a>

  </div>
</div>


          {/* Right Form */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 shadow-lg">

            <h3 className="text-2xl font-bold text-[#061747] mb-2">
              Send Us a Message
            </h3>

            <p className="text-gray-500 text-sm mb-8">
              Fill out the form below to get in touch with us.
            </p>

            <form className="space-y-5">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-[#061747] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-[#061747] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="Enter your phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-[#061747] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Enter subject"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:border-[#061747] transition"
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none resize-none focus:border-[#061747] transition"
                ></textarea>
              </div>

              <button
                type="button"
                className="w-full bg-[#061747] hover:bg-amber-600 text-white font-semibold py-3.5 rounded-lg transition duration-300"
              >
                Send Message →
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
