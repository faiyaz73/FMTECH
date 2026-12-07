
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  Phone,
  MessageCircle
} from "lucide-react";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Latest Articles", href: "/blog" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const services = [
  { label: "Website Development", href: "/website-development" },
  { label: "SEO Optimization", href: "/seo-optimization" },
  { label: "Off Page SEO", href: "/offpage" },
  { label: "On Page SEO", href: "/onpage" },
  { label: "Technical SEO", href: "/technical" },
  { label: "Content Writing", href: "/content-writing" },
  { label: "Email Marketing", href: "/email-marketing" },
  { label: "Google Business Profile", href: "/google-my-business" },
  { label: "Meta Ads", href: "/meta-ads" },
  { label: "Google Ads", href: "/googleAds" },
  { label: "Social Media Optimization", href: "/socile-media-optimization" },
  { label: "Graphic Designing", href: "/graphicDesign" },
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", mark: "f" },
  { label: "Instagram", href: "https://instagram.com", mark: "◎" },
  { label: "LinkedIn", href: "https://linkedin.com", mark: "in" },
  { label: "YouTube", href: "https://youtube.com", mark: "▶" },
];

const copyrightYear = 2026;

function FooterHeading({ children }) {
  return (
    <h3 className="mb-7 flex items-center gap-3 text-xl font-bold tracking-tight text-white">
      <span className="h-2.5 w-2.5 rounded-full bg-[#F18410] shadow-[0_0_16px_rgba(241,132,16,0.45)]" />
      {children}
    </h3>
  );
}

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#130E0C] text-white"
    >
      {/* Background Pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">

        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[1fr_0.7fr_1.7fr]">

          {/* Company Information */}
          <div>
            <Link
              aria-label="FMTech home"
              className="inline-flex items-center text-[2.35rem] font-black leading-none tracking-[-0.075em]"
              href="/"
            >
              <span>FM</span>

              <span className="relative mx-[0.015em] inline-flex h-[0.79em] w-[0.79em] items-center justify-center rounded-full border-[0.105em] border-[#F18410] text-[#F18410]">
                <span className="absolute inset-[0.18em] rounded-full border-[0.075em] border-[#F18410]" />

                <span className="absolute left-[0.35em] top-[0.35em] h-[0.43em] w-[0.075em] origin-top rotate-45 rounded-full bg-[#F18410]" />

                <span className="absolute right-[-0.13em] top-[-0.14em] h-[0.26em] w-[0.26em] rotate-45 border-r-[0.09em] border-t-[0.09em] border-[#F18410]" />
              </span>

              <span>TECH</span>
            </Link>

            <div className="mt-8 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">

              {/* Phone */}
              <div>
                <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.08em] text-white/95">
                  24/7 Call Us
                </p>

                <a
                  className="flex items-center gap-2 text-white/75 transition-colors hover:text-[#F18410]"
                  href="tel:+917379622151"
                >
                  <Phone
                    aria-hidden="true"
                    className="h-4 w-4 text-[#F18410]"
                  />
                  +91 7379622151
                </a>
              </div>

              {/* Email */}
              <div>
                <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.08em] text-white/95">
                  24/7 Email Us
                </p>

                <a
                  className="flex items-center gap-2 break-all text-white/75 transition-colors hover:text-[#F18410]"
                  href="mailto:info@fmtech.com"
                >
                  <Mail
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#F18410]"
                  />
                  info@fmtech.com
                </a>
              </div>

            </div>

            {/* Social Links */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {socialLinks.map(({ label, href, mark }) => (
                <a
                  aria-label={label}
                  className="flex h-9 items-center gap-2 rounded-full border border-[#F18410]/70 px-3.5 text-xs font-semibold text-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F18410] hover:bg-[#F18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F18410]"
                  href={href}
                  key={label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-4 min-w-4 items-center justify-center font-bold leading-none"
                  >
                    {mark}
                  </span>

                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <FooterHeading>Quicklinks</FooterHeading>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    className="group flex items-center gap-3 text-[15px] text-white/70 transition-colors hover:text-[#F18410]"
                    href={link.href}
                  >
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#F18410] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />

                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <FooterHeading>Our Services</FooterHeading>

            <ul className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.label}>
                  <Link
                    className="group flex items-start gap-2.5 text-[14px] leading-5 text-white/70 transition-colors hover:text-[#F18410]"
                    href={service.href}
                  >
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F18410] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />

                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex min-h-20 max-w-[1500px] items-center justify-center px-5 py-5 text-center text-sm text-white/70 sm:px-8 lg:px-12">
          <p>
            © Copyright {copyrightYear}. All rights reserved
            <span className="mx-1 text-[#F18410]">FMTech.</span>
            Designed by{" "}
            <span className="text-[#F18410]">FMTech</span>
          </p>
        </div>
      </div>

      {/* Back To Top */}
      <a
        aria-label="Back to top"
        className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#130E0C] bg-[#F18410] text-white shadow-[0_10px_30px_rgba(241,132,16,0.35)] transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F18410]"
        href="#top"
      >
        <ArrowUp aria-hidden="true" className="h-5 w-5" />
      </a>
       <div className="fixed bottom-0 left-0 z-[999] w-full border-t border-white/10 bg-[#0B0D10]/95 p-2 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl gap-2">

        {/* Call Button - 50% */}
        <a
          href="tel:+918130160306"
          className="flex w-1/2 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#191D22] px-4 py-5 text-sm font-bold text-white transition-all duration-300 hover:border-[#E64A19] hover:bg-[#24282D]"
        >
          <Phone size={18} />
          Call Now
        </a>

        {/* WhatsApp Button - 50% */}
        <a
          href="https://wa.me/918130160306"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-1/2 items-center justify-center gap-2 rounded-full bg-[#E64A19] px-4 py-5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#FF5722]"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>

      </div>
    </div>
    </footer>
  );
}
