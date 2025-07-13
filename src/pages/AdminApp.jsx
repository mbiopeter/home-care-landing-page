import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { AdminAppComp } from '../components/AdmonAppComp'
import bannerBg from '../assets/adminappbanner.jpg';

const AdminApp = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Streamlined Home Care Management' 
                description='Simplify caregiving with our all in one platform track appointments, manage caregivers, and ensure seamless care delivery at home.' 
            />
            <AdminAppComp />
            <ScheduleDemo />
        </div>
    )
}

export default AdminApp
