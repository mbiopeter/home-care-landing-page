import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { CaregiverAppComp } from '../components/CaregiverAppComp'
import bannerBg from '../assets/adminappbanner.jpg';

const CaregiverApp = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Empowering Caregivers, Enhancing Lives' 
                description='Give caregivers the tools they need to provide exceptional home care—track tasks, access schedules, and communicate with ease, all in one place.' 
            />
            <CaregiverAppComp />
            <ScheduleDemo />
        </div>
    )
}

export default CaregiverApp
