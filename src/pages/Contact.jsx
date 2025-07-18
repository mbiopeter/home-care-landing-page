import React from 'react';
import bannerBg from '../assets/adminappbanner.jpg';
import { FeaturesBanner } from '../components/AdminAppBanner';
import GetInTouchForm from '../components/GetInTouchForm';
import CustomerTestimonials from '../components/CustomerTestimonials';

const Contact = () => {
    return (
        <div>
            <FeaturesBanner
                bannerBg={bannerBg}
                heading="Contact ClockInCare"
                description="Have questions, need a demo, or want to speak with our team? We’re here to help. Fill out the form below and a ClockInCare representative will be in touch shortly."
            />
            <GetInTouchForm />
            <CustomerTestimonials />
        </div>
    );
};

export default Contact;
