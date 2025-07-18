import React from 'react'
import PricingPlan from '../components/PricingPlan'
import AgencyPlans from '../components/AgencyPlans'
import FeaturesGrid from '../components/FeaturesGrid'
import CustomerTestimonials from '../components/CustomerTestimonials'
import FAQSection from '../components/FAQSection'
import GetInTouchForm from '../components/GetInTouchForm'
import { PricingBanner } from '../components/PricingBanner';
const faqData = [
    {
        question: "What features are included in the base price of ClockInCare’s?",
        answer: `ClockInCare’s’s base price includes features needed to effectively run a home care agency, such as:
        Billing, Caregiver Satisfaction Survey, Client + Family Portals, Custom Forms, Custom Reporting, Electronic Visit Verification (EVV), Hospitalization Tracking, Marketing, Medication Reminders, Mobile App, Scheduling, Two-Way Chat, and Visit Insights are all included in the base price of ClockInCare’s. To view all of our add-on features, visit the Integrations Marketplace.`
    },
    {
        question: "Does ClockInCare’s’s price include technical support and updates?",
        answer: `Yes. All ClockInCare’s customers, no matter the agency size, have access to AxisCare’s Award-Winning Customer Support Team for technical support and assistance. AxisCare’s web-based software, Caregiver Mobile App, and Admin Mobile App receive regular updates.`
    },
    {
        question: "Are there additional costs or subscription fees associated with ClockInCare’s after purchase?",
        answer: `Your agency’s success is our mission. Our pricing is flexible and depends on the size of your agency and the number of clients you serve. We offer optional integrations for agencies that choose to add to their AxisCare subscription to help their agency grow.`
    },
    {
        question: "How can home care software improve my home care agency?",
        answer: `A few benefits of home care software include Optimized Operations, Enhanced Caregiver Experiences, Cost Savings, Data-Driven Decisions, and more. Read our blog, 7 Benefits of Using Home Care Scheduling Software, to learn more.`
    },
];

const Pricing = () => {
    return (
        <div>
            <PricingBanner />
            <PricingPlan />
            <AgencyPlans />
            <FeaturesGrid />
            <CustomerTestimonials />
            <FAQSection faqData={faqData}/>
            <GetInTouchForm />
        </div>
    )
}

export default Pricing
