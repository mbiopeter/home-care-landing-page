import React from 'react'
import PricingPlan from '../components/PricingPlan'
import AgencyPlans from '../components/AgencyPlans'
import FeaturesGrid from '../components/FeaturesGrid'
import CustomerTestimonials from '../components/CustomerTestimonials'
import FAQSection from '../components/FAQSection'
import GetInTouchForm from '../components/GetInTouchForm'

const Pricing = () => {
    return (
        <div>
            <PricingPlan />
            <AgencyPlans />
            <FeaturesGrid />
            <CustomerTestimonials />
            <FAQSection />
            <GetInTouchForm />
        </div>
    )
}

export default Pricing
