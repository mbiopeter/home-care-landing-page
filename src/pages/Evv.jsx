import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { EVVSoftwareComp } from '../components/EVVSoftwareComp'
import bannerBg from '../assets/adminappbanner.jpg';

const Evv = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Reliable EVV for Compliant Home Care' 
                description='Ensure accurate visit tracking and meet state compliance with easy to-use Electronic Visit Verification—built for caregivers and agencies alike.' 
            />
            <EVVSoftwareComp />
            <ScheduleDemo />
        </div>
    )
}

export default Evv
