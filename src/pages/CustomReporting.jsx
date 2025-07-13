import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { ReportingSoftwareComp } from '../components/ReportingSoftwareComp'
import bannerBg from '../assets/adminappbanner.jpg';

const CustomeReporting = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Custom Reporting for Smarter Home Care Decisions' 
                description='Easily generate detailed reports on caregiver performance, client care, and agency operations turning data into actionable insights for better outcomes.' 
            />
            <ReportingSoftwareComp />
            <ScheduleDemo />
        </div>
    )
}

export default CustomeReporting
