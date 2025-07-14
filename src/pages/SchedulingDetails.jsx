import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';
import SchedulingDetailsComp from '../components/ScheduleDetailsComp';

const SchedulingDetails = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Simplify Scheduling and Optimize Home Care Operations' 
                description='Easily manage caregiver schedules, track appointments, and explore our demo to see how smart scheduling enhances care coordination and operational efficiency.' />
            <SchedulingDetailsComp/>
            <ScheduleDemo />
        </div>
    )
}

export default SchedulingDetails
