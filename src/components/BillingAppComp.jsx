import React from 'react';
import billingImage from '../assets/billing.jpg';
import ScrollInView from './ScrollView';

export const BillingAppComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Text Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Simplified Billing and Payroll Tools
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Hassle-Free Billing & Payroll Management
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            The ClockInCare Billing App equips your team with all the tools they need to manage invoices, process payroll, and
                            ensure compliance all from a single platform designed for accuracy and speed.
                        </p>
                    </ScrollInView>

                    {/* Smart Billing Features */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Smart Billing Features</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Generate and send invoices directly from the mobile interface.</li>
                                <li>Track payments and outstanding balances in real time.</li>
                                <li>
                                    Easily manage billing codes and payer-specific rules to reduce errors and streamline approvals.
                                </li>
                                <li>
                                    View billing history and export detailed reports for audits and accounting purposes.
                                </li>
                                <li>Automated alerts for denied or delayed claims.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Payroll Efficiency */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Payroll Efficiency</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Sync timesheets automatically with visit verification.</li>
                                <li>Export payroll data to integrate with leading accounting systems.</li>
                                <li>Ensure caregivers are paid accurately and on time with fewer administrative steps.</li>
                                <li>Support multiple pay rates, overtime, and mileage reimbursements.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Compliance & Accuracy */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Compliance & Accuracy</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>
                                    HIPAA-compliant data handling ensures sensitive financial records are always protected.
                                </li>
                                <li>
                                    EVV Electronic Visit Verification integration meets state and federal regulations for home care billing.
                                </li>
                                <li>Built-in checks help prevent duplicate entries and underbilling.</li>
                                <li>Audit logs provide transparency and accountability across your team.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={billingImage}
                            alt="Billing App Interface"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
