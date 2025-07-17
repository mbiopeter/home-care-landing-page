import { useState, useRef } from 'react';
import { ExpandMore, ExpandLess } from '@mui/icons-material';
import ScrollInView from './ScrollView';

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

    const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleQuestion = (index) => {
        setOpenIndex(index === openIndex ? null : index);
    };

    return (
        <section className="bg-gray-50 py-16 px-6 overflow-hidden" id='questions'>
            <div className="max-w-6xl mx-auto">
                <ScrollInView direction="bottom" delay={0.1}>
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
                    Frequently Asked Questions
                </h2>
                </ScrollInView>
                <div className="space-y-4">
                    {faqData.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <ScrollInView key={index} direction="bottom" delay={0.1 + index * 0.1}>
                                    <div className="bg-white border border-gray-100 rounded-sm shadow-sm overflow-hidden transition-all duration-300">
                                    <button
                                        onClick={() => toggleQuestion(index)}
                                        className="w-full flex justify-between items-center px-6 py-5 text-left text-gray-900 font-medium hover:bg-gray-100 transition">
                                            {item.question}
                                            <span className="ml-4 text-gray-500 transform transition-transform duration-300">
                                            {isOpen ? <ExpandLess /> : <ExpandMore />}
                                        </span>
                                    </button>
                                    <div
                                        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[400px] py-4' : 'max-h-0'}`}>
                                        <div className="text-sm text-gray-700 whitespace-pre-line">
                                            {item.answer}
                                        </div>
                                    </div>
                                </div>
                            </ScrollInView>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
