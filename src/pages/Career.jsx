import React from 'react';
import bannerBg from '../assets/adminappbanner.jpg';
import { FeaturesBanner } from '../components/AdminAppBanner';

import WhatIsClockInCare from '../components/WhatIsClockInCare';
import CoreValues from '../components/CoreValues';
import ClockInCareBenefits from '../components/ClockInCareBenefits';
import CustomerTestimonials from '../components/CustomerTestimonials';
import { OurCareerPortal } from '../components/CompanyDetails';

const Career = () => {
    return (
        <div>
            <FeaturesBanner
                bannerBg={bannerBg}
                heading="Careers at ClockInCare"
                description="Join a mission-driven team that's transforming the future of home care technology. Explore our values, vision, and what makes ClockInCare a great place to grow." 
            />
            <WhatIsClockInCare />
            <CoreValues />
            <ClockInCareBenefits />
            <CustomerTestimonials />
            <OurCareerPortal /> 
        </div>
    );
};

export default Career;
