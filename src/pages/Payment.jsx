import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo'
import { PaymentProcessingComp } from '../components/PaymentProcessingComp'
import bannerBg from '../assets/adminappbanner.jpg';

const Payment = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Secure, Hassle Free Home Care Payments' 
                description='Easily invoice, accept online payments, and reconcile transactions built to keep home care agencies, families, and payers in perfect sync.' 
            />
            <PaymentProcessingComp />
            <ScheduleDemo />
        </div>
    )
}

export default Payment
