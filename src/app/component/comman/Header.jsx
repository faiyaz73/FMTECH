"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const mainLinks = [
  { label: "Home", href: "/", current: true },
  { label: "Pages", href: "/pages" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
];

const services = [
  { label: "Website Development", href: "/services/website-development" },
  { label: "SMO", href: "/services/smo" },
  { label: "Email Marketing", href: "/services/email-marketing" },
  { label: "Content Writing", href: "/services/content-writing" },
  { label: "Meta Ads", href: "/services/meta-ads" },
  { label: "Google Ads", href: "/services/google-ads" },
  { label: "GMB (Google My Business)", href: "/services/GMB (Google My Business)" },
];

const seoServices = [
  { label: "Off Page SEO", href: "/services/off-page-seo" },
  { label: "On Page SEO", href: "/services/on-page-seo" },
  { label: "Technical SEO", href: "/services/technical-seo" },
];

const portfolioItems = [
  "E-commerce Website",
  "Corporate Website",
  "Portfolio Website",
  "Landing Page Website",
];

function Chevron({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={`h-3 w-3 transition-transform duration-200 ${className}`}
      fill="none"
      viewBox="0 0 12 12"
    >
      <path
        d="m2.5 4.5 3.5 3 3.5-3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Brand({ onClick }) {
  return (
    <Link
      aria-label="FMTech home"
      className="group flex shrink-0 items-center"
      href="/"
      onClick={onClick}
    >
      <span className="flex items-center text-[2rem] font-black leading-none tracking-[-0.075em] sm:text-[2.4rem] lg:text-[3.55rem]">
        <span>FM</span>
        <span className="relative mx-[0.015em] inline-flex h-[0.79em] w-[0.79em] items-center justify-center rounded-full border-[0.105em] border-[#ed7908] text-[#ed7908]">
          <span className="absolute inset-[0.18em] rounded-full border-[0.075em] border-[#ed7908]" />
          <span className="absolute left-[0.35em] top-[0.35em] h-[0.43em] w-[0.075em] origin-top rotate-45 rounded-full bg-[#ed7908]" />
          <span className="absolute right-[-0.13em] top-[-0.14em] h-[0.26em] w-[0.26em] rotate-45 border-r-[0.09em] border-t-[0.09em] border-[#ed7908]" />
        </span>
        <span>TECH</span>
      </span>
    </Link>
  );
}

function PortfolioLinks({ onNavigate, mobile = false }) {
  return (
    <div className={mobile ? "mt-1 border-l border-white/10 pl-4" : "py-2"}>
      {portfolioItems.map((item) => (
        <Link
          className={`flex items-center text-sm font-medium transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f18410] ${
            mobile
              ? "min-h-10"
              : "px-5 py-2.5 text-white/85 hover:bg-white/[0.045]"
          }`}
          href="/portfolio"
          key={item}
          onClick={onNavigate}
        >
          {item}
        </Link>
      ))}
    </div>
  );
}

function ServicesLinks({
  onNavigate,
  seoOpen,
  setSeoOpen,
  mobile = false,
}) {
  const linkClass = mobile
    ? "flex min-h-10 items-center text-sm font-medium text-white/85 transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f18410]"
    : "flex min-h-10 items-center px-5 text-sm font-medium text-white/85 transition-colors hover:bg-white/[0.045] hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f18410]";

  return (
    <div className={mobile ? "mt-1 border-l border-white/10 pl-4" : "py-2"}>
      <div className="flex items-center">
        <Link
          className={`${linkClass} min-w-0 flex-1`}
          href="/services/seo"
          onClick={onNavigate}
        >
          SEO
        </Link>
        <button
          aria-controls={mobile ? "mobile-seo-links" : "desktop-seo-links"}
          aria-expanded={seoOpen}
          aria-label={seoOpen ? "Hide SEO specialties" : "Show SEO specialties"}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-white/70 transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f18410] ${
            mobile ? "" : "mr-2"
          }`}
          onClick={() => setSeoOpen((open) => !open)}
          type="button"
        >
          <Chevron className={seoOpen ? "rotate-180" : ""} />
        </button>
      </div>
      {seoOpen && (
        <div
          className={`${
            mobile
              ? "mb-2 border-l border-[#ed7908]/45 pl-3"
              : "mb-1 ml-5 border-l border-[#ed7908]/45"
          }`}
          id={mobile ? "mobile-seo-links" : "desktop-seo-links"}
        >
          {seoServices.map(({ label, href }) => (
            <Link
              className={`flex min-h-9 items-center text-[0.84rem] text-white/70 transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f18410] ${
                mobile ? "pl-3" : "px-4"
              }`}
              href={href}
              key={label}
              onClick={onNavigate}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
      {services.map(({ label, href }) => (
        <Link
          className={linkClass}
          href={href}
          key={label}
          onClick={onNavigate}
        >
          {label}
        </Link>
      ))}
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDesktopMenu, setOpenDesktopMenu] = useState(null);
  const [desktopSeoOpen, setDesktopSeoOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileSeoOpen, setMobileSeoOpen] = useState(false);
  const [mobilePortfolioOpen, setMobilePortfolioOpen] = useState(false);
  const desktopNavRef = useRef(null);
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (menuOpen) closeButtonRef.current?.focus();
  }, [menuOpen]);

  useEffect(() => {
    function handlePointerDown(event) {
      if (
        openDesktopMenu &&
        desktopNavRef.current &&
        !desktopNavRef.current.contains(event.target)
      ) {
        setOpenDesktopMenu(null);
        setDesktopSeoOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [openDesktopMenu]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenDesktopMenu(null);
        setDesktopSeoOpen(false);
        if (menuOpen) {
          setMenuOpen(false);
          setMobileServicesOpen(false);
          setMobileSeoOpen(false);
          setMobilePortfolioOpen(false);
          menuButtonRef.current?.focus();
        }
        return;
      }

      if (event.key !== "Tab" || !menuOpen || !drawerRef.current) return;

      const focusableElements = drawerRef.current.querySelectorAll(
        'a[href], button:not([disabled])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function closeDrawer(restoreFocus = false) {
    setMenuOpen(false);
    setMobileServicesOpen(false);
    setMobileSeoOpen(false);
    setMobilePortfolioOpen(false);
    if (restoreFocus) menuButtonRef.current?.focus();
  }

  function toggleDesktopMenu(menu) {
    setDesktopSeoOpen(false);
    setOpenDesktopMenu((current) => (current === menu ? null : menu));
  }

  const desktopDropdownButtonClass =
    "group inline-flex items-center gap-1.5 text-[0.98rem] font-semibold tracking-[-0.025em] text-white/95 transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#f18410]";

  return (
    <header className="relative z-30 border-b border-white/[0.07] bg-[#17110e] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_92%_50%,rgba(112,54,10,0.19),transparent_38%),linear-gradient(100deg,rgba(0,0,0,0.2),transparent_48%,rgba(255,131,18,0.035))]" />
      <div className="relative mx-auto flex min-h-[82px] max-w-[1920px] items-center justify-between gap-5 px-5 sm:px-8 lg:min-h-[138px] lg:px-11">
        <Brand onClick={() => closeDrawer()} />

        <nav
          aria-label="Main navigation"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 whitespace-nowrap xl:flex 2xl:gap-[1.35rem]"
          ref={desktopNavRef}
        >
          {mainLinks.slice(0, 2).map(({ label, href, current }) => (
            <Link
              aria-current={current ? "page" : undefined}
              className={`text-[0.98rem] font-semibold tracking-[-0.025em] transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#f18410] ${
                current ? "text-[#f18410]" : "text-white/95"
              }`}
              href={href}
              key={label}
            >
              {label}
            </Link>
          ))}

          <div className="relative">
            <button
              aria-controls="desktop-portfolio-menu"
              aria-expanded={openDesktopMenu === "portfolio"}
              className={desktopDropdownButtonClass}
              onClick={() => toggleDesktopMenu("portfolio")}
              type="button"
            >
              Portfolio
              <Chevron
                className={openDesktopMenu === "portfolio" ? "rotate-180" : ""}
              />
            </button>
            {openDesktopMenu === "portfolio" && (
              <div
                className="absolute left-1/2 top-full z-40 mt-5 w-64 -translate-x-1/2 border border-white/10 bg-[#211812] py-1 shadow-[0_20px_44px_rgba(0,0,0,0.45)]"
                id="desktop-portfolio-menu"
              >
                <PortfolioLinks
                  onNavigate={() => setOpenDesktopMenu(null)}
                />
              </div>
            )}
          </div>

          <div className="relative">
            <button
              aria-controls="desktop-services-menu"
              aria-expanded={openDesktopMenu === "services"}
              className={desktopDropdownButtonClass}
              onClick={() => toggleDesktopMenu("services")}
              type="button"
            >
              Services
              <Chevron
                className={openDesktopMenu === "services" ? "rotate-180" : ""}
              />
            </button>
            {openDesktopMenu === "services" && (
              <div
                className="absolute left-1/2 top-full z-40 mt-5 w-72 -translate-x-1/2 border border-white/10 bg-[#211812] py-1 shadow-[0_20px_44px_rgba(0,0,0,0.45)]"
                id="desktop-services-menu"
              >
                <ServicesLinks
                  onNavigate={() => {
                    setOpenDesktopMenu(null);
                    setDesktopSeoOpen(false);
                  }}
                  seoOpen={desktopSeoOpen}
                  setSeoOpen={setDesktopSeoOpen}
                />
              </div>
            )}
          </div>

          {mainLinks.slice(2).map(({ label, href }) => (
            <Link
              className="text-[0.98rem] font-semibold tracking-[-0.025em] text-white/95 transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#f18410]"
              href={href}
              key={label}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-4 sm:gap-6 lg:gap-7">
          <Link
            className="hidden items-center gap-2 rounded-full bg-[#ed7908] px-7 py-[1.05rem] text-[0.95rem] font-bold tracking-[0.015em] text-white shadow-[0_8px_24px_rgba(237,121,8,0.13)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ff8916] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white xl:inline-flex"
            href="/contact"
          >
            Grow Your Business
            <span aria-hidden="true" className="text-[1.2rem] leading-none">
              ↗
            </span>
          </Link>

          <button
            aria-controls="header-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="group flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f18410]"
            onClick={() => {
              if (menuOpen) closeDrawer(true);
              else setMenuOpen(true);
            }}
            ref={menuButtonRef}
            type="button"
          >
            <span
              className={`relative h-[3px] w-8 rounded-full bg-white transition-transform duration-200 ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`relative h-[3px] w-8 rounded-full bg-white transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : ""
              }`}
            >
              <span className="absolute -right-1 -top-1.5 h-2 w-2 rounded-full bg-[#ed7908]" />
            </span>
            <span
              className={`relative h-[3px] w-8 rounded-full bg-white transition-transform duration-200 ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            >
              <span className="absolute -left-1 -top-1.5 h-2 w-2 rounded-full bg-[#ed7908]" />
            </span>
          </button>
        </div>
      </div>

      <button
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/65 transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => closeDrawer(true)}
        tabIndex={-1}
        type="button"
      />

      <aside
        aria-hidden={!menuOpen}
        aria-label="Navigation drawer"
        aria-modal={menuOpen ? "true" : undefined}
        className={`fixed inset-y-0 right-0 z-[61] flex w-[min(24rem,100vw)] flex-col border-l border-white/10 bg-[#1d1510] shadow-[-24px_0_64px_rgba(0,0,0,0.42)] transition-transform duration-300 ease-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        id="header-menu"
        inert={!menuOpen}
        ref={drawerRef}
        role="dialog"
      >
        <div className="flex min-h-[82px] items-center justify-between border-b border-white/10 px-5 sm:px-7">
          <Brand onClick={() => closeDrawer()} />
          <button
            aria-label="Close navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-md text-2xl text-white/80 transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f18410]"
            onClick={() => closeDrawer(true)}
            ref={closeButtonRef}
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav
          aria-label="Expanded navigation"
          className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-7"
        >
          <div className="flex flex-col">
            {mainLinks.slice(0, 2).map(({ label, href, current }) => (
              <Link
                aria-current={current ? "page" : undefined}
                className={`flex min-h-12 items-center border-b border-white/[0.08] py-3 text-[0.98rem] font-semibold transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f18410] ${
                  current ? "text-[#f18410]" : "text-white"
                }`}
                href={href}
                key={label}
                onClick={() => closeDrawer()}
              >
                {label}
              </Link>
            ))}

            <section className="border-b border-white/[0.08] py-1">
              <button
                aria-controls="mobile-portfolio-menu"
                aria-expanded={mobilePortfolioOpen}
                className="flex min-h-12 w-full items-center justify-between py-3 text-left text-[0.98rem] font-semibold text-white transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f18410]"
                onClick={() => setMobilePortfolioOpen((open) => !open)}
                type="button"
              >
                Portfolio
                <Chevron className={mobilePortfolioOpen ? "rotate-180" : ""} />
              </button>
              {mobilePortfolioOpen && (
                <div id="mobile-portfolio-menu">
                  <PortfolioLinks mobile onNavigate={() => closeDrawer()} />
                </div>
              )}
            </section>

            <section className="border-b border-white/[0.08] py-1">
              <button
                aria-controls="mobile-services-menu"
                aria-expanded={mobileServicesOpen}
                className="flex min-h-12 w-full items-center justify-between py-3 text-left text-[0.98rem] font-semibold text-white transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f18410]"
                onClick={() => setMobileServicesOpen((open) => !open)}
                type="button"
              >
                Services
                <Chevron className={mobileServicesOpen ? "rotate-180" : ""} />
              </button>
              {mobileServicesOpen && (
                <div id="mobile-services-menu">
                  <ServicesLinks
                    mobile
                    onNavigate={() => closeDrawer()}
                    seoOpen={mobileSeoOpen}
                    setSeoOpen={setMobileSeoOpen}
                  />
                </div>
              )}
            </section>

            {mainLinks.slice(2).map(({ label, href }) => (
              <Link
                className="flex min-h-12 items-center border-b border-white/[0.08] py-3 text-[0.98rem] font-semibold text-white transition-colors hover:text-[#f18410] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f18410]"
                href={href}
                key={label}
                onClick={() => closeDrawer()}
              >
                {label}
              </Link>
            ))}

            <Link
              className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ed7908] px-6 text-sm font-bold tracking-wide text-white transition-colors hover:bg-[#ff8916] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              href="/contact"
              onClick={() => closeDrawer()}
            >
              GET IN TOUCH <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </nav>
      </aside>
    </header>
  );
}
