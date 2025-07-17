import React from 'react';
import caregiverImage from '../assets/solution3.png';
import ScrollInView from './ScrollView';

export const CaregiverAppComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Empowering Caregivers On the Go
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Mobile Tools Built for Better Caregiving
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            The AxisCare Caregiver App simplifies day to day responsibilities, streamlines communication,
                            and helps caregivers deliver top-tier care all from the palm of their hand.
                        </p>
                    </ScrollInView>

                    {/* Daily Task Management */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Daily Task Management</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Clock in/out with real-time visit verification and GPS tracking.</li>
                                <li>View upcoming schedules, visit instructions, and client information on the go.</li>
                                <li>Mark completed tasks and submit care notes directly through the app.</li>
                                <li>Receive reminders and alerts for missed tasks or late arrivals.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Secure Communication */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Secure Communication</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>HIPAA-compliant chat with office staff and care coordinators.</li>
                                <li>Instant updates for shift changes, alerts, and time-sensitive messages.</li>
                                <li>Push notifications for real-time communication and acknowledgment.</li>
                                <li>Keep teams connected without relying on external apps or emails.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Caregiver Support & Satisfaction */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Caregiver Support & Satisfaction</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Self-service access to documents, pay stubs, and schedules.</li>
                                <li>Complete satisfaction surveys to share feedback and improve care culture.</li>
                                <li>Promotes accountability while reducing admin workload.</li>
                                <li>Simple and intuitive design tailored to non-technical users.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={caregiverImage}
                            alt="Caregiver Mobile App Interface"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
