import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { VisitInsightsComp } from '../components/VisitInsightsComp'
import bannerBg from '../assets/adminappbanner.jpg';

const Visits = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Actionable Insights from Every Home Care Visit' 
                description='Track visit details, caregiver performance, and client outcomes—turning every visit into valuable data for better care delivery and agency growth.' 
            />
            <VisitInsightsComp />
            <ScheduleDemo />
        </div>
    )
}

export default Visits
