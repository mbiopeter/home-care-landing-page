import React from 'react';
import formsImage from '../assets/caregiverSurvey.jpg';
import ScrollInView from './ScrollView';

export const CustomFormsComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Tailored Workflows, Better Outcomes
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Custom Forms for Personalized Care
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Build and deploy custom forms that match your agency's care standards. Whether for assessments,
                            compliance, or caregiver notes you control the format, flow, and required data.
                        </p>
                    </ScrollInView>

                    {/* Flexible Configuration */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Flexible Configuration</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Create forms for any use case: daily logs, supervisory visits, or incident reports.</li>
                                <li>Drag-and-drop builder with field validation, conditional logic, and required fields.</li>
                                <li>Tailor forms to specific clients, caregivers, or payer requirements.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Streamlined Compliance */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Streamlined Compliance</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Ensure every form meets regulatory and documentation standards.</li>
                                <li>Auto sync forms with client records and schedule completion workflows.</li>
                                <li>Digital signatures, timestamps, and audit logs built in.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Mobile-Ready and Easy to Use */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Mobile-Ready and Easy to Use</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Caregivers can complete forms in the field using their mobile devices.</li>
                                <li>Offline support ensures access even without internet connectivity.</li>
                                <li>Auto-save functionality prevents data loss during longer visits.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={formsImage}
                            alt="Custom Forms Interface"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
