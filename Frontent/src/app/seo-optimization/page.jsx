import React from 'react'
import SeoHero from '../seo-component/SeoHero';
import WhySeoMatters from '../seo-component/WhySeoMatters';
import SeoServices from '../seo-component/SeoServices';
import SeoProcess from '../seo-component/SeoProcess';
import SeoWhyChooseUs from '../seo-component/SeoWhyChooseUs';

// SEO Metadata
export const metadata = {
  title: "SEO Services Company in Delhi | FMTECH",

  description:
    "Grow your business with professional SEO services in Delhi. Improve Google rankings, increase organic traffic and build your online visibility with FMTECH.",

  keywords: [
    "SEO Services in Delhi",
    "SEO Company in Delhi",
    "SEO Agency in Delhi",
    "Search Engine Optimization",
    "On Page SEO",
    "Off Page SEO",
    "Technical SEO",
    "Local SEO Services",
    "SEO Experts in Delhi",
    "FMTECH"
  ],

  alternates: {
    canonical: "https://fmtech.com/seo",
  },

  openGraph: {
    title: "SEO Services Company in Delhi | FMTECH",
    description:
      "Improve your Google rankings and grow your business with professional SEO services from FMTECH.",
    url: "https://fmtech.com/seo",
    siteName: "FMTECH",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://fmtech.com/seo-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FMTECH Professional SEO Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "SEO Services Company in Delhi | FMTECH",
    description:
      "Grow your business online with professional SEO services by FMTECH.",
    images: ["https://fmtech.com/seo-og-image.jpg"],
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

export default function page() {
  return (
    <div>
    <SeoHero/>
    <WhySeoMatters/>
    <SeoServices/>
    <SeoProcess/>
    <SeoWhyChooseUs/>
    </div>
  )
}
