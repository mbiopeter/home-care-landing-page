import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';
import CaregiverMatchDetailsCompPage from '../components/CaregiverMatchDetailsComp';

const CaregiverDetails = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Smarter Caregiver-Client Matching for Better Outcomes' 
                description='Match caregivers with clients based on skills, preferences, and compatibility to improve satisfaction, continuity of care, and overall service quality.'/>
            <CaregiverMatchDetailsCompPage/>
            <ScheduleDemo />
        </div>
    )
}

export default CaregiverDetails
