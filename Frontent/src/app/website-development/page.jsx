
import React from "react";

import HeroSectionWeb from "../website-component/HeroSectionWeb";
import WebServices from "../website-component/WebsiteVisitors";
import WhyChooseUsWebsite from "../website-component/WhyChooseUsWebsite";
import DevelopmentProcess from "../website-component/DevelopmentProcess";
import Technologies from "../website-component/Technologies";
import Portfolio from "../website-component/Portfolio";
import FAQWeb from "../website-component/FAQWeb";
import FinalCTA from "../FinalCTA/page";

// SEO Metadata
export const metadata = {
  title: "Website Development Company in Delhi | FMTECH",

  description:
    "Looking for professional website development in Delhi? FMTECH builds responsive, SEO-friendly and high-performance business websites, eCommerce stores and custom web solutions.",

  keywords: [
    "Website Development Company in Delhi",
    "Website Development Services",
    "Web Development Company in Delhi",
    "Professional Website Design",
    "Business Website Development",
    "Ecommerce Website Development",
    "Custom Website Development",
    "Responsive Website Design",
    "Next.js Website Development",
    "React Website Development",
    "WordPress Development",
    "FMTECH"
  ],

  alternates: {
    canonical: "https://fmtech.com/website-development",
  },

  openGraph: {
    title: "Website Development Company in Delhi | FMTECH",
    description:
      "Build a powerful online presence with FMTECH. Get modern, responsive, SEO-friendly and high-performance website development solutions.",
    url: "https://fmtech.com/website-development",
    siteName: "FMTECH",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://fmtech.com/website-development-og.jpg",
        width: 1200,
        height: 630,
        alt: "FMTECH Website Development Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Website Development Company in Delhi | FMTECH",
    description:
      "Get professional website development services with modern design, responsive layouts and SEO-friendly solutions from FMTECH.",
    images: [
      "https://fmtech.com/website-development-og.jpg",
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function Page() {
  return (
    <>
      <HeroSectionWeb />
      <WebServices />
      <WhyChooseUsWebsite />
      <DevelopmentProcess />
      <Technologies />
      <Portfolio />
      <FAQWeb />
      <FinalCTA />
    </>
  );
}
