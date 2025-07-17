import React from 'react';
import marketingImage from '../assets/careers.jpg';
import ScrollInView from './ScrollView';

export const MarketingSoftwareComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Fuel Growth With Smarter Outreach
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Marketing Software for Home Care
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Grow your home care agency with powerful marketing tools built specifically for the industry. From
                            lead tracking to automated campaigns, we help you convert interest into long-term clients.
                        </p>
                    </ScrollInView>

                    {/* Lead Management */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Lead Management</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Centralize all inquiries and referrals in one intuitive dashboard.</li>
                                <li>Track lead source performance and follow-up actions.</li>
                                <li>Assign leads to team members with automated task reminders.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Email & Campaign Automation */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Email & Campaign Automation</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Launch automated email series for new leads or lapsed clients.</li>
                                <li>Customizable templates for newsletters, follow-ups, and promotions.</li>
                                <li>Built-in scheduling and reporting for campaign performance.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Marketing Analytics */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Marketing Analytics</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>View detailed metrics on campaigns, conversion rates, and ROI.</li>
                                <li>Identify your highest-performing lead sources and referral channels.</li>
                                <li>Make data driven decisions with real time marketing dashboards.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={marketingImage}
                            alt="Home Care Marketing Software Interface"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
