import React from 'react';
import visitInsightsImage from '../assets/productBanner.jpg'; 
import ScrollInView from './ScrollView';

export const VisitInsightsComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Text Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Real-Time Visit Analytics
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Visit Insights for Home Care
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Turn every visit into actionable insight. With real-time tracking and powerful analytics, you can monitor care delivery, measure caregiver performance, and ensure quality care is being provided every time.
                        </p>
                    </ScrollInView>

                    {/* Features Section */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Smarter Oversight</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Track visit durations, care tasks, and location validations.</li>
                                <li>Identify missed visits or late clock-ins in real time.</li>
                                <li>Get alerts for no-shows and care gaps instantly.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Data-Driven Decisions</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Visual dashboards and reports on caregiver performance.</li>
                                <li>Optimize scheduling and staff coverage based on trends.</li>
                                <li>Improve care planning with historical visit data.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Care Quality Assurance</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Ensure each visit meets quality standards and compliance.</li>
                                <li>Document visit activities and caregiver observations.</li>
                                <li>Support training and feedback using real visit data.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={visitInsightsImage}
                            alt="Visit Insights Interface"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
