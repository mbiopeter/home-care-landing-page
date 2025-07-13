import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { BillingAppComp } from '../components/BillingAppComp'
import bannerBg from '../assets/adminappbanner.jpg';
import FeatureCategories from '../components/FeatureCategories';

const Features = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='All-in-One Home Care Software Features' 
                description='Explore a full suite of tools designed for home care success—from scheduling and billing to caregiver communication and client engagement.' 
            />
            <FeatureCategories />
            <ScheduleDemo />
        </div>
    )
}

export default Features
