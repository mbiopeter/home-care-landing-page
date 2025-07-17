import React from 'react';
import reportingImage from '../assets/caregiverSchedule.jpg';
import ScrollInView from './ScrollView';

export const ReportingSoftwareComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Insight That Drives Better Care
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Reporting Software for Home Care
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Turn your data into actionable insights. Our reporting tools help agencies track performance,
                            monitor compliance, and make data-informed decisions that improve care delivery and operations.
                        </p>
                    </ScrollInView>

                    {/* Performance Dashboards */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Performance Dashboards</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Visualize KPIs like visit completion, overtime, billing accuracy, and more.</li>
                                <li>Identify trends in staff productivity, service delivery, and client outcomes.</li>
                                <li>Custom widgets tailored to your agency’s goals.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Compliance & Audit Tracking */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Compliance & Audit Tracking</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Generate reports for state or federal audits in seconds.</li>
                                <li>Monitor EVV status, caregiver credentials, and documentation compliance.</li>
                                <li>Reduce risk with automated audit alerts and reminders.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Financial & Operational Reports */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Financial & Operational Reports</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Track revenue, expenses, payer mix, and service utilization in real-time.</li>
                                <li>Export reports to Excel, PDF, or schedule them for automated delivery.</li>
                                <li>Drill down to individual clients, caregivers, or branches.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={reportingImage}
                            alt="Home Care Reporting Dashboard"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
