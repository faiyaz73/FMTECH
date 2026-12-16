import React from 'react'
import HeroSectionWeb from '../website-component/HeroSectionWeb';
import WebServices from '../website-component/WebsiteVisitors';
import WhyChooseUsWebsite from '../website-component/WhyChooseUsWebsite';
import DevelopmentProcess from '../website-component/DevelopmentProcess';
import Technologies from '../website-component/Technologies';
import Portfolio from '../website-component/Portfolio';
import FAQWeb from '../website-component/FAQWeb';
import FinalCTA from '../FinalCTA/page';


export default function page() {
  return (
    <>
    <HeroSectionWeb/>
    <WebServices/>
    <WhyChooseUsWebsite/>
    <DevelopmentProcess/>
    <Technologies/>
    <Portfolio/>
    <FAQWeb/>
    <FinalCTA/>
    </>
  )
}
