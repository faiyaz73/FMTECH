
import React from "react";

const contactDetails = [
  {
    icon: "✉",
    title: "Email Address",
    value: "info@fmtech.com",
    link: "mailto:info@fmtech.com",
  },
  {
    icon: "☎",
    title: "Phone Number",
    value: "+91 XXXXX XXXXX",
    link: "tel:+91XXXXXXXXXX",
  },
  {
    icon: "📍",
    title: "Our Location",
    value: "Delhi, India",
    link: "https://maps.google.com/?q=Delhi,India",
  },
  {
    icon: "◷",
    title: "Working Hours",
    value: "Monday – Saturday | 10 AM – 7 PM",
    link: null,
  },
];

export default function ContactInformation() {
  return (
    <section className="w-full bg-[#16110E] px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-block text-sm font-semibold tracking-[0.25em] text-[#D49A45]">
            GET IN TOUCH
          </span>

          <h2 className="mb-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Let's Start a{" "}
            <span className="text-[#D49A45]">Conversation</span>
          </h2>

          <p className="text-sm leading-7 text-gray-400 sm:text-base">
            Whether you need a new website, want to improve your online
            presence, or need a custom digital solution, our team is ready
            to help you take the next step.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#A66B25] hover:bg-white/[0.07]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#A66B25]/15 text-2xl text-[#D49A45] transition-all duration-300 group-hover:bg-[#A66B25] group-hover:text-white">
                {item.icon}
              </div>

              <h3 className="mb-3 text-lg font-semibold text-white">
                {item.title}
              </h3>

              {item.link ? (
                <a
                  href={item.link}
                  target={item.title === "Our Location" ? "_blank" : undefined}
                  rel={item.title === "Our Location" ? "noreferrer" : undefined}
                  className="break-words text-sm leading-6 text-gray-400 transition-colors hover:text-[#D49A45]"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-sm leading-6 text-gray-400">
                  {item.value}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
