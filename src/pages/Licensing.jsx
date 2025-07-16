import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';

import BookTicketForm from '../components/BookTicketForm';
import LicensingComp from '../components/LicensingComp';

const Licensing = () => {
    return (
        <div>
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Licensing Support Center' 
                description='Access dedicated customer support resources, troubleshoot common issues, and connect with our team to ensure your agency runs smoothly.'/>
            <LicensingComp />
            <BookTicketForm />
            <ScheduleDemo />
        </div>
    )
}

export default Licensing
