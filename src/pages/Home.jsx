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

const Home = () => {
  return (
    <div className='w-[100vw] overflow-x-hidden'>
        <BackgroundVideoHero />
      {/*   <TrustedAgencies /> */}
      {/*   <HomeCareDescription /> */}
        <CustomizableSoftware />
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
