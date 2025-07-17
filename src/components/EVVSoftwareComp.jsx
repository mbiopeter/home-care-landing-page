import React from 'react';
import evvImage from '../assets/productBanner.jpg';
import ScrollInView from './ScrollView';

export const EVVSoftwareComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Verified Visits. Verified Trust.
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Home Care’s Most Trusted EVV Software
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Ensure accountability, accuracy, and compliance with industry-leading Electronic Visit Verification (EVV).
                            Trusted by agencies nationwide to meet Medicaid mandates and protect against fraud.
                        </p>
                    </ScrollInView>

                    {/* Real-Time Verification */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Real Time Verification</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Track clock-in/out with GPS, biometrics, or phone-based check-in methods.</li>
                                <li>Live status updates ensure visits happen as scheduled — no more guesswork.</li>
                                <li>Custom alerts for no-shows, late arrivals, and early departures.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Compliance Confidence */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Compliance Confidence</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Fully compliant with all state and federal EVV mandates including 21st Century Cures Act.</li>
                                <li>Integrated documentation ensures audit readiness at all times.</li>
                                <li>Secure, HIPAA-compliant data handling with full logs and timestamps.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Simple for Caregivers */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Simple for Caregivers</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>One-tap check-in/check-out with a mobile-friendly interface.</li>
                                <li>Step-by-step visit documentation guided by your agency’s workflow.</li>
                                <li>Supports offline mode for areas without reliable signal.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={evvImage}
                            alt="EVV Software Dashboard"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
