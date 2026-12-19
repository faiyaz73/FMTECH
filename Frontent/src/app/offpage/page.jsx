import React from 'react'
import OffPageHero from '../off-page-component/OffPageHero';
import OffPageIntroduction from '../off-page-component/OffPageIntroduction';
import OffPageServices from '../off-page-component/OffPageServices';
import WhyOffPageSEO from '../off-page-component/WhyOffPageSEO';
import SEOStrategies from '../off-page-component/SEOStrategies';
import OffPageWorkingProcess from '../off-page-component/OffPageWorkingProcess';
import WhyChooseFMTECH from '../off-page-component/WhyChooseFMTECH';
import OffPageFAQ from '../off-page-component/OffPageFAQ';
import FinalCTA from '../FinalCTA/page';



export default function page() {
  return (
    <div>
      <OffPageHero/>
      <OffPageIntroduction/>
      <OffPageServices/>
      <WhyOffPageSEO/>
      <SEOStrategies/>
      <OffPageWorkingProcess/>
      <WhyChooseFMTECH/>
      <OffPageFAQ/>
      <FinalCTA/>
    </div>
  )
}
