import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { HospitalizationTrackingComp } from '../components/HospitalizationTrackingComp'
import bannerBg from '../assets/adminappbanner.jpg';

const Hospitalization = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Track Hospitalizations, Improve Continuity of Care' 
                description='Monitor hospital admissions and discharges to ensure timely follow ups, reduce readmissions, and maintain seamless home care coordination.' 
            />
            <HospitalizationTrackingComp />
            <ScheduleDemo />
        </div>
    )
}

export default Hospitalization
