import React from 'react';
import surveyImage from '../assets/caregiverSurvey.jpg';
import ScrollInView from './ScrollView';

export const CaregiverSurveyComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Text Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Listen. Learn. Retain.
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Caregiver Satisfaction Surveys Built Into the Workflow
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Empower your team by regularly capturing feedback with easy-to-complete surveys built directly into
                            the Caregiver App. Improve retention by understanding what matters most to your caregivers in real time.
                        </p>
                    </ScrollInView>

                    {/* Real-Time Feedback */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Real Time Feedback</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Gather anonymous feedback after visits or on a scheduled cadence.</li>
                                <li>Quick response formats ensure high participation and honest answers.</li>
                                <li>Instant visibility into caregiver sentiment trends over time.</li>
                                <li>Use insights to identify burnout risks or training needs.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Data-Driven Retention */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Data-Driven Retention</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Pinpoint satisfaction dips before they lead to turnover.</li>
                                <li>Compare satisfaction metrics by region, coordinator, or client type.</li>
                                <li>Track positive feedback and use it to recognize top performers.</li>
                                <li>Generate reports for HR or leadership review with ease.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Embedded and Intuitive */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Embedded and Intuitive</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Surveys are built into the app – no separate logins or tools required.</li>
                                <li>Optional survey triggers: post visit, weekly, or milestone-based.</li>
                                <li>Customizable questions to align with your culture and priorities.</li>
                                <li>Mobile first design ensures easy access and completion anytime.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={surveyImage}
                            alt="Caregiver Satisfaction Survey"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
