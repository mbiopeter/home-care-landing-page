import React from 'react';

import { FeaturesBanner } from '../components/AdminAppBanner';
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';

import TechSupportComp from '../components/TechSupportComp';
import TechSupportForm from '../components/TechSupportForm';

const TechSupport = () => {
    return (
        <div>
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading='Technical Support When You Need It Most' 
                description='Get expert technical assistance, explore our support resources, and resolve your issues quickly and efficiently with help from our team.' 
            />
            <TechSupportComp />
            <TechSupportForm />
            <ScheduleDemo />
        </div>
    );
};

export default TechSupport;
