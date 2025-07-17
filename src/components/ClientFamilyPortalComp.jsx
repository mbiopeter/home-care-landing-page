import React from 'react';
import portalImage from '../assets/banner.png';
import ScrollInView from './ScrollView';

export const ClientFamilyPortalComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Visibility. Trust. Peace of Mind.
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Client + Family Portal for Full Transparency
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Keep families informed, involved, and confident with real-time access to schedules, visit notes,
                            and caregiver updates all from a secure, easy-to-use online portal.
                        </p>
                    </ScrollInView>

                    {/* Real-Time Visibility */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Real-Time Visibility</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Family members can view visit history, schedules, and care notes in real-time.</li>
                                <li>Track clock-ins, clock-outs, and service details without needing to call the office.</li>
                                <li>Notifications for visit status, cancellations, and changes keep families in the loop.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Secure Communication */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Secure Communication</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Message care coordinators or staff securely through the portal.</li>
                                <li>HIPAA-compliant platform protects sensitive client data.</li>
                                <li>Eliminate phone tag by centralizing updates and requests.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Empowered Family Involvement */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Empowered Family Involvement</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Family members can participate in care planning and updates remotely.</li>
                                <li>Easy access to care documents, assessments, and care plans.</li>
                                <li>Boosts client satisfaction and improves retention by building trust.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={portalImage}
                            alt="Client Family Portal Interface"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
