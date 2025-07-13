import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { BillingAppComp } from '../components/BillingAppComp'
import bannerBg from '../assets/adminappbanner.jpg';

const Billing = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Simplified Billing for Home Care Services' 
                description='Easily manage invoices, track payments, and ensure accurate billing built specifically for home care agencies and families.' 
            />
            <BillingAppComp />
            <ScheduleDemo />
        </div>
    )
}

export default Billing
