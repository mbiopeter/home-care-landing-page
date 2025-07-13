import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { ClientFamilyPortalComp } from '../components/ClientFamilyPortalComp'
import bannerBg from '../assets/adminappbanner.jpg';

const ClientFamily = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Stay Connected to Care at Home' 
                description='Give clients and families real-time access to schedules, updates, and care plans—promoting transparency, trust, and peace of mind.' 
            />
            <ClientFamilyPortalComp />
            <ScheduleDemo />
        </div>
    )
}

export default ClientFamily
