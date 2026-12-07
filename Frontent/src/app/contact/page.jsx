import React from 'react'
import ContactHero from '../component/contact-component/Hero';
import ContactInformation from '../component/contact-component/ContactDetails';
import ContactForm from '../component/contact-component/ContactForm';
import WhyChooseUs from '../component/about-component/WhyChooseUs';
import WorkingProcess from '../component/contact-component/WorkingProcess';
import ContactFAQ from '../component/contact-component/ContactFAQ';
import FinalCTA from '../FinalCTA/page';


export default function page() {
  return (
    <div>
<ContactHero/>
<ContactInformation/>
<ContactForm/>
<WhyChooseUs/>
<WorkingProcess/>
<ContactFAQ/>
<FinalCTA/>
    </div>
  )
}
 