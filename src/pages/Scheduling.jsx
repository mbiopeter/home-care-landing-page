import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { SchedulingSoftwareComp } from '../components/SchedulingSoftwareComp'
import bannerBg from '../assets/adminappbanner.jpg';
import { PaymentsOutlined } from '@mui/icons-material';


const Scheduling = () => {
    return (
        <div >
            <FeaturesBanner bannerBg={bannerBg} heading='Compassionate Home Care, Made Simple' description='Empowering caregivers and families with intuitive tools for managing care, scheduling visits, and improving quality of life at home.'/>
            <SchedulingSoftwareComp />
            <ScheduleDemo />
        </div>
    )
}

export default Scheduling
