import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { MarketingSoftwareComp } from '../components/MarketingSoftwareComp'
import bannerBg from '../assets/adminappbanner.jpg';

const Marketing = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Grow Your Home Care Agency with Smart Marketing' 
                description='Attract new clients and caregivers with powerful marketing tools track leads, automate outreach, and grow your home care business with ease.' 
            />
            <MarketingSoftwareComp />
            <ScheduleDemo />
        </div>
    )
}

export default Marketing
