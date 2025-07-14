import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';
import CaregiverSatisfactionDetailsComp from '../components/CaregiverSatisfactionDetailsComp';

const CaregiverSatifactionDetails = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Boost Caregiver Satisfaction and Retention' 
                description='Gain insights into caregiver feedback, engagement, and workplace satisfaction to create a supportive environment that drives retention and improves care delivery.' />
            <CaregiverSatisfactionDetailsComp/>
            <ScheduleDemo />
        </div>
    )
}

export default CaregiverSatifactionDetails
