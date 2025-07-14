import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';
import CareComplianceDetailsComp from '../components/CareComplianceDetailsComp';

const CaregiverComplianceDetails = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Ensure Compliance and Maintain High Standards of Care' 
                description='Monitor caregiver certifications, training, and documentation to stay audit-ready, meet regulatory requirements, and deliver safe, consistent home care.'/>
            <CareComplianceDetailsComp/>
            <ScheduleDemo />
        </div>
    )
}

export default CaregiverComplianceDetails
