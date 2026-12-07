import AboutHero from "../component/about-component/About-hero";
import MissionVision from "../component/about-component/about-our-vision";
import AboutOurCoreServices from "../component/about-component/AboutOurCoreServices";
import WhyChooseUs from "../component/about-component/WhyChooseUs";
import FinalCTA from "../FinalCTA/page";


export const metadata = {
  title: "About FMTECH | Digital Solutions & Technology Agency",
  description:
    "Learn about FMTECH, a digital solutions agency providing website development, e-commerce, SEO, digital marketing and software development services.",
  alternates: {
    canonical: "https://yourdomain.com/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero/>
      <MissionVision/>
    <WhyChooseUs/>
    <AboutOurCoreServices/>
    <FinalCTA/>
  

    </>
  );
}