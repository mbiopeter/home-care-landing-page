import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { CustomFormsComp } from '../components/CustomFormsComp'
import bannerBg from '../assets/adminappbanner.jpg';


const CustomeForms = () => {
    return (
        <div >
            <FeaturesBanner bannerBg={bannerBg} heading='Compassionate Home Care, Made Simple' description='Empowering caregivers and families with intuitive tools for managing care, scheduling visits, and improving quality of life at home.'/>
            <CustomFormsComp />
            <ScheduleDemo />
        </div>
    )
}

export default CustomeForms
