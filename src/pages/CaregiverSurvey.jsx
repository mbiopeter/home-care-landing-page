import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { CaregiverSurveyComp } from '../components/CaregiverSurveyComp'
import bannerBg from '../assets/adminappbanner.jpg';

const CaregiverSurvey = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Listening to Those Who Care' 
                description='Gather valuable feedback from caregivers to improve care delivery, boost satisfaction, and build a stronger home care team.' 
            />
            <CaregiverSurveyComp />
            <ScheduleDemo />
        </div>
    )
}

export default CaregiverSurvey
