import React from 'react';

import { FeaturesBanner } from '../components/AdminAppBanner';
import ScheduleDemo from '../components/SheduleDemo';
import bannerBg from '../assets/adminappbanner.jpg';

import BookTicketForm from '../components/BookTicketForm';
import LicensingComp from '../components/LicensingComp';
import FAQSection from '../components/FAQSection';

const faqData = [
    {
        question: "What kind of licensing support does ClockInCare provide?",
        answer: `ClockInCare offers comprehensive support for licensing compliance, including state-specific documentation tools, automated EVV (Electronic Visit Verification), and audit-ready reporting. Our platform helps your agency stay aligned with regulatory requirements.`
    },
    {
        question: "Does ClockInCare meet state and federal home care regulations?",
        answer: `Yes. ClockInCare is designed to support compliance with both federal and state-specific regulations such as HIPAA, EVV mandates, and Medicaid billing standards. We constantly update our system to reflect evolving compliance standards.`
    },
    {
        question: "Can ClockInCare assist during licensing audits or renewals?",
        answer: `Absolutely. ClockInCare provides centralized access to visit logs, caregiver credentials, care plans, and more — all formatted for audit-readiness. You can easily generate reports required by licensing agencies.`
    },
    {
        question: "Is there any additional cost for compliance or licensing features?",
        answer: `Most compliance tools, including EVV, incident reporting, credential tracking, and automated reminders, are included in the base subscription. Some advanced integrations, such as third-party compliance checkers, may be add-ons.`
    },
    {
        question: "How does ClockInCare help maintain caregiver and client documentation for licensing?",
        answer: `ClockInCare includes secure digital file storage for caregiver certifications, background checks, and client consent forms. Automated alerts help ensure documents remain up-to-date and valid for regulatory inspections.`
    },
    {
        question: "Does ClockInCare provide updates when licensing laws change?",
        answer: `Yes. Our compliance team monitors regulation changes across the U.S. and ensures that updates are reflected in our system. You’ll receive in-app alerts and support when licensing standards shift in your state.`
    },
];

const Licensing = () => {
    return (
        <div>
            <FeaturesBanner 
                bannerBg={bannerBg} 
                heading="Licensing Support Center" 
                description="Ensure your agency remains compliant and audit-ready. Explore ClockInCare’s powerful licensing tools and support options designed for home care agencies." 
            />
            <LicensingComp />
            <FAQSection faqData={faqData} />
            <BookTicketForm />
            <ScheduleDemo />
        </div>
    );
};

export default Licensing;
