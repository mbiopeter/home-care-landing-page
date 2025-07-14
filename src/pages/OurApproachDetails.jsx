import React from 'react'

import { FeaturesBanner } from '../components/AdminAppBanner'
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';
import OurApproachDetailsComp from '../components/OurApproachDetailsComp';

const OurApproachDetails = () => {
    return (
        <div >
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Our Approach to Empowering Exceptional Home Care' 
                description='Discover how our personalized, data-driven, and client-centered approach transforms care delivery enhancing outcomes for clients and operational success for agencies.'/>
            <OurApproachDetailsComp/>
            <ScheduleDemo />
        </div>
    )
}

export default OurApproachDetails