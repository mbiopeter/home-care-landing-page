import React from 'react';

import { FeaturesBanner } from '../components/AdminAppBanner';
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';
import ReleaseDetails from '../components/ReleaseDetails';
import ClockincareRequest from '../components/ClockincareRequest';

const Software = () => {
    return (
        <div>
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Technical Support When You Need It Most' 
                description='Get expert technical assistance, explore our support resources, and resolve your issues quickly and efficiently with help from our team.' 
            />
            <ReleaseDetails />
            <ClockincareRequest />
            <ScheduleDemo />
        </div>
    );
};

export default Software;
