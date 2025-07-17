import React from 'react';
import biImage from '../assets/intelligence.jpg';
import ScrollInView from './ScrollView';

export const BusinessIntelComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Text Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Real Time Insights for Smarter Decision-Making
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Business Intelligence at Your Fingertips
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Make faster, data-driven decisions with visual dashboards, KPIs, and actionable reports built
                            specifically for home care agencies. ClockInCare’s Business Intelligence tools empower leadership
                            teams with clarity and control.
                        </p>
                    </ScrollInView>

                    {/* Data-Driven Insights */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Data-Driven Insights</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Track key performance metrics like revenue, hours of care, and client growth.</li>
                                <li>Monitor caregiver performance, scheduling gaps, and missed visits instantly.</li>
                                <li>Visualize trends using customizable charts and dashboards.</li>
                                <li>View live census and compare against historical data for operational forecasting.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Custom Reports & KPIs */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Custom Reports & KPIs</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Build and schedule automated reports to be sent to stakeholders.</li>
                                <li>Pin mission-critical KPIs to your dashboard for instant visibility.</li>
                                <li>Drill down into data by location, coordinator, client, or caregiver.</li>
                                <li>Align business strategy with daily operational insights.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Predictive & Strategic Tools */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Predictive & Strategic Tools</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>
                                    Use AI-driven forecasting to anticipate staffing and demand shifts.
                                </li>
                                <li>
                                    Identify high-risk cases and performance bottlenecks early with alerting logic.
                                </li>
                                <li>
                                    Compare branch productivity to company benchmarks for smart scaling.
                                </li>
                                <li>
                                    Improve operational health with measurable, data-backed planning.
                                </li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={biImage}
                            alt="Business Intelligence Dashboard"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
