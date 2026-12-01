
import HomeBanner from "./component/home-banner/HomeBanner";
import Processwork from "./component/home-banner/Process-work";
import ServicesShowcase from "./component/home-banner/ServicesShowcase";
import WhyChooseUs from "./component/home-banner/WhyChoose-Us";
import Feedback from "./component/home-banner/Feedback";
import Article from "./component/home-banner/Article";
import FAQ from "./component/home-banner/FAQ";
import ContactForm from "./component/home-banner/Contact-Form";

// Homepage SEO Metadata
export const metadata = {
  title: "Web Development & Digital Solutions | FMTECH",

  description:
    "FMTECH provides professional website development, e-commerce development, digital marketing, SEO and custom software solutions to help businesses grow online.",

  keywords: [
    "FMTECH",
    "Website Development Company",
    "Web Development Services",
    "E-Commerce Development",
    "Digital Marketing Agency",
    "SEO Services",
    "Software Development Company",
    "Custom Software Development",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Web Development & Digital Solutions | FMTECH",
    description:
      "Grow your business with professional website development, e-commerce, SEO and digital marketing solutions from FMTECH.",
    url: "/",
    siteName: "FMTECH",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "FMTECH Web Development and Digital Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Web Development & Digital Solutions | FMTECH",
    description:
      "Professional website development, e-commerce, SEO and digital marketing services by FMTECH.",
    images: ["/og-home.jpg"],
  },
};

export default function Home() {
  return (
    <main>
      <HomeBanner />

      <section aria-label="Our work process">
        <Processwork />
      </section>

      <section aria-label="Our digital services">
        <ServicesShowcase />
      </section>

      <section aria-label="Why choose FMTECH">
        <WhyChooseUs />
      </section>

      <section aria-label="Client testimonials">
        <Feedback />
      </section>

      <section aria-label="Latest articles">
        <Article />
      </section>

      <section aria-label="Frequently asked questions">
        <FAQ />
      </section>

      <section aria-label="Contact FMTECH">
        <ContactForm />
      </section>
    </main>
  );
}
