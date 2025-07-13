import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { BusinessIntelComp } from '../components/BusinessIntelComp'
import bannerBg from '../assets/adminappbanner.jpg';

const BusinessItelligence = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Insight-Driven Decisions for Home Care' 
                description='Unlock powerful analytics to track performance, optimize operations, and deliver better care outcomes with real-time home care insights.' 
            />
            <BusinessIntelComp />
            <ScheduleDemo />
        </div>
    )
}

export default BusinessItelligence
