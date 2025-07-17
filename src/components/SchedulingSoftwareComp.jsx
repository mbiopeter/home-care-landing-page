import React from 'react';
import schedulingImage from '../assets/caregiverSchedule.jpg';
import ScrollInView from './ScrollView';

export const SchedulingSoftwareComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Flexible, Fast, and Built for Home Care
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Smart Scheduling Software
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Eliminate double-bookings, reduce scheduling conflicts, and streamline caregiver coordination with our intelligent scheduling tools built for the dynamic needs of home care.
                        </p>
                    </ScrollInView>

                    {/* Dynamic Scheduling */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Dynamic & Real-Time Scheduling</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Drag-and-drop calendar interface for quick adjustments.</li>
                                <li>Instant updates sync across caregiver and admin apps.</li>
                                <li>Color-coded views by client, caregiver, or shift type.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Shift Coverage Alerts */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Shift Coverage Alerts</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Get notified of open shifts or overlapping assignments.</li>
                                <li>Quickly broadcast openings to eligible caregivers.</li>
                                <li>One-click assignment for speed and accuracy.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Compliance & Optimization */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Compliance & Optimization</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Match caregivers to clients based on skills, location, and preferences.</li>
                                <li>Built-in alerts for overtime, missed visits, and max hour thresholds.</li>
                                <li>Maintain compliance with state regulations and agency rules.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={schedulingImage}
                            alt="Scheduling Software Interface"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
