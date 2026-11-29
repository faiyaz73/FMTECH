import Image from "next/image";
import HomeBanner from "./component/home-banner/HomeBanner";
import Processwork from "./component/home-banner/Process-work";
import ServicesShowcase from "./component/home-banner/ServicesShowcase";
import WhyChooseUs from "./component/home-banner/WhyChoose-Us";
import Feedback from "./component/home-banner/Feedback";
import Article from "./component/home-banner/Article";
import FAQ from "./component/home-banner/FAQ";
import ContactForm from "./component/home-banner/Contact-Form";

export default function Home() {
  return (
  <>
    <HomeBanner/>
    <Processwork/>
    <ServicesShowcase/>
    <WhyChooseUs/>
    <Feedback/>
    <Article/>
    <FAQ/>
    <ContactForm/>
    </>
    
  );
}
