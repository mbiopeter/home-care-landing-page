import React from 'react';

import { FeaturesBanner } from '../components/AdminAppBanner';
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';

import TechSupportComp from '../components/TechSupportComp';
import TechSupportForm from '../components/TechSupportForm';
import FAQSection from '../components/FAQSection';

const faqData = [
    {
        question: "What kind of technical support does ClockInCare offer?",
        answer: `ClockInCare provides 24/7 support through live chat, email, and ticketing. Our in-house team is trained to handle software troubleshooting, configuration, and account management issues for both admins and caregivers.`
    },
    {
        question: "How quickly can I expect a response from support?",
        answer: `Response times vary by issue severity, but most tickets receive a reply within 1–4 business hours. Urgent issues like system outages or access problems are prioritized automatically.`
    },
    {
        question: "Does ClockInCare offer onboarding and setup assistance?",
        answer: `Yes. New clients receive personalized onboarding with a dedicated support rep who walks you through setup, data migration, training, and go-live preparation to ensure a smooth launch.`
    },
    {
        question: "Can caregivers contact support directly?",
        answer: `Absolutely. We provide caregiver-facing support to help with login issues, mobile app questions, and clock-in/clock-out problems—freeing up your admin team.`
    },
    {
        question: "Where can I find self-help guides or documentation?",
        answer: `You can access our full knowledge base, how-to videos, and step-by-step setup guides directly in the admin dashboard under the ‘Help’ tab. New articles are added weekly.`
    },
    {
        question: "Do I need to pay extra for technical support?",
        answer: `No. All standard technical support is included in your ClockInCare subscription. Optional priority support tiers are available for agencies needing faster SLAs or dedicated reps.`
    }
];

const TechSupport = () => {
    return (
        <div>
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading="Technical Support When You Need It Most" 
                description="Get expert technical assistance, explore our support resources, and resolve your issues quickly and efficiently with help from our team." 
            />
            <TechSupportComp />
            <FAQSection faqData={faqData} />
            <TechSupportForm />
            <ScheduleDemo />
        </div>
    );
};

export default TechSupport;
