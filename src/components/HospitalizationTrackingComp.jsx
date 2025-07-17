import React from 'react';
import hospitalizationImage from '../assets/multiLocation.jpg';
import ScrollInView from './ScrollView';

export const HospitalizationTrackingComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Reduce Readmissions. Elevate Outcomes.
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Hospitalization Tracking Software
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Monitor patient hospitalizations in real-time, improve continuity of care, and identify risk factors
                            early with our integrated hospitalization tracking tools.
                        </p>
                    </ScrollInView>

                    {/* Real-Time Admission Alerts */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Real-Time Admission Alerts</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Instant notifications when a client is hospitalized, transferred, or discharged.</li>
                                <li>Triggers care plan adjustments immediately upon admission or return.</li>
                                <li>Improves handoffs between caregivers, nurses, and coordinators.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Reduce Readmissions */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Reduce Readmissions</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Track post-discharge recovery timelines and flag high-risk clients.</li>
                                <li>Automatic alerts for care follow-ups, home visits, and medication adherence.</li>
                                <li>Helps meet hospital partnership and payer readmission reduction goals.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Centralized Hospitalization History */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Centralized Hospitalization History</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>View hospitalization records alongside client charts and visit logs.</li>
                                <li>Export detailed hospitalization timelines for care reviews or audits.</li>
                                <li>Easy access for case managers and family members via the portal.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={hospitalizationImage}
                            alt="Hospitalization Tracking Dashboard"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
