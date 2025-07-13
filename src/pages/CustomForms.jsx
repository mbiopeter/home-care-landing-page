import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { CustomFormsComp } from '../components/CustomFormsComp'
import bannerBg from '../assets/adminappbanner.jpg';

const CustomeForms = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Tailored Forms for Personalized Home Care' 
                description='Create, manage, and track custom forms for assessments, care plans, and documentation built to fit the unique needs of your home care workflow.' 
            />
            <CustomFormsComp />
            <ScheduleDemo />
        </div>
    )
}

export default CustomeForms
