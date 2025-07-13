import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { TwoWayChatComp } from '../components/TwoWayChatComp'
import bannerBg from '../assets/adminappbanner.jpg';

const Chart = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Real-Time Communication for Better Home Care' 
                description='Foster stronger connections between caregivers, families, and care teams with secure, instant two-way messaging—because great care starts with clear communication.' 
            />
            <TwoWayChatComp />
            <ScheduleDemo />
        </div>
    )
}

export default Chart
