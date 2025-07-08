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
        {/**Hero section */}
        <BackgroundVideoHero />
        {/**Trusted agencies */}
        <TrustedAgencies />
         {/**Description */}
        <HomeCareDescription />
        {/**Customizable Software Solution */}
        <CustomizableSoftware />
        {/**Our aproach */}
        <OurApproach />
        {/**What you get */}
        <WhatYouGet />
        {/**Hear From Our Customers */}
        <CustomerTestimonials />
        {/**Schedule a Demo */}
        <ScheduleDemo />
        {/**Trustees count */}
        <TrusteesCount />
        {/**Blog */}
        <BlogPreview />
    </div>
  )
}

export default Home
