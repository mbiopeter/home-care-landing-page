import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';
import CustomerSupportComp from '../components/CustomerSupportComp';

const CustomerSupport = () => {
    return (
        <div>
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Get Help and Support When You Need It' 
                description='Access dedicated customer support resources, troubleshoot common issues, and connect with our team to ensure your agency runs smoothly.' 
            />
            <CustomerSupportComp/>
            <ScheduleDemo />
        </div>
    )
}

export default CustomerSupport
