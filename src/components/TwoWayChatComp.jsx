import React from 'react';
import chatImage from '../assets/onboardingSupport.jpg';
import ScrollInView from './ScrollView';

export const TwoWayChatComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Real Time, Secure Communication
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            HIPAA-Compliant Two-Way Chat
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Keep your care team and caregivers aligned with encrypted, real-time messaging. Our chat tool ensures secure communication between office staff, caregivers, and even family members all while staying HIPAA compliant.
                        </p>
                    </ScrollInView>

                    {/* Chat Capabilities */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Powerful, Easy-to-Use Messaging</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Instant message delivery to caregiver or office device.</li>
                                <li>Send updates, alerts, reminders, or follow-ups.</li>
                                <li>Track message delivery and read confirmations.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* HIPAA Compliance */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">HIPAA-Safe and Secure</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Encrypted communication across all devices.</li>
                                <li>No personal device number sharing required.</li>
                                <li>Message logs stored securely for auditing and compliance.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Improve Retention */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Support, Trust, and Retention</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Build stronger relationships between teams and caregivers.</li>
                                <li>Empower caregivers with faster support and less confusion.</li>
                                <li>Boost caregiver satisfaction through timely communication.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={chatImage}
                            alt="Two-Way Chat Interface"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
