import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { SchedulingSoftwareComp } from '../components/SchedulingSoftwareComp'
import bannerBg from '../assets/adminappbanner.jpg';

const Scheduling = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Simplified Scheduling for Smarter Home Care' 
                description='Easily match caregivers to clients, avoid gaps in coverage, and manage last-minute changes built to keep your home care operations running smoothly.' 
            />
            <SchedulingSoftwareComp />
            <ScheduleDemo />
        </div>
    )
}

export default Scheduling
