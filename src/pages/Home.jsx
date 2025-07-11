import React from 'react'
import BackgroundVideoHero from '../components/BackgroundVideoHero'
import TrustedAgencies from '../components/TrustedAgencies'
import HomeCareDescription from '../components/HomeCareDescription'
import CustomizableSoftware from '../components/CustomizableSoftware'
import OurApproach from '../components/OurApproach'
import WhatYouGet from '../components/WhatYouGet'
import CustomerTestimonials from '../components/CustomerTestimonials'
import ScheduleDemo from '../components/SheduleDemo'
import TrusteesCount from '../components/TrusteesCount'
import BlogPreview from '../components/BlogPreview'
import Tools from '../components/Tools'
import Header from '../components/Header'
import GainControlSection from '../components/GainControlSection'

const Home = () => {
  return (
    <div>
        <BackgroundVideoHero />
      {/*   <TrustedAgencies /> */}
      {/*   <HomeCareDescription /> */}
        <CustomizableSoftware />
        <Header 
          title='Why ClockInCare ?' 
          desc='Discover Some of Our Top-Performing Features to Help Boost Caregiver Retention'/>
        <Tools />
        <GainControlSection />
        <OurApproach />
        <WhatYouGet />
        <CustomerTestimonials />
        <ScheduleDemo />
        <TrusteesCount />
        <BlogPreview />
    </div>
  )
}

export default Home
