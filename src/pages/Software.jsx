import React from 'react';

import { FeaturesBanner } from '../components/AdminAppBanner';
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';
import ReleaseDetails from '../components/ReleaseDetails';
import ClockincareRequest from '../components/ClockincareRequest';
import FAQSection from '../components/FAQSection'; // ✅ Added for software release FAQs

const faqData = [
    {
        question: "How often does ClockInCare release software updates?",
        answer: `ClockInCare follows a bi-weekly release schedule for minor enhancements and a quarterly cycle for major feature releases. Critical security patches may be deployed as needed.`
    },
    {
        question: "Will updates affect my agency’s day-to-day operations?",
        answer: `No. All updates are performed during off-peak hours and are designed to be backward compatible. You’ll receive advanced notice if any changes may require admin review.`
    },
    {
        question: "Where can I find information about recent releases?",
        answer: `Our Release Notes section in the dashboard provides a summary of every update, including bug fixes, new features, and performance improvements. Email notifications are also sent.`
    },
    {
        question: "Do I need to manually install updates?",
        answer: `No action is required. ClockInCare is a cloud-based platform, and all updates are deployed automatically. Your system will always run the latest version.`
    },
    {
        question: "Can I preview or test upcoming features?",
        answer: `Yes. Agencies can opt into our beta program to test upcoming tools and provide feedback before full rollout. Contact support to enroll.`
    }
];

const Software = () => {
    return (
        <div>
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading="Stay Informed with the Latest Software Releases" 
                description="Explore our most recent feature updates, performance improvements, and product enhancements to keep your agency running at its best with ClockInCare."/>
            <ReleaseDetails />
            <FAQSection faqData={faqData} />
            <ClockincareRequest />
            <ScheduleDemo />
        </div>
    );
};

export default Software;
