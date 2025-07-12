import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { VisitInsightsComp } from '../components/VisitInsightsComp'
import bannerBg from '../assets/adminappbanner.jpg';
import { PaymentsOutlined } from '@mui/icons-material';


const Visits = () => {
    return (
        <div >
            <FeaturesBanner bannerBg={bannerBg} heading='Compassionate Home Care, Made Simple' description='Empowering caregivers and families with intuitive tools for managing care, scheduling visits, and improving quality of life at home.'/>
            <VisitInsightsComp />
            <ScheduleDemo />
        </div>
    )
}

export default Visits