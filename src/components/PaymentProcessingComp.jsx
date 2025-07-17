import React from 'react';
import paymentImage from '../assets/pricing.jpg';
import ScrollInView from './ScrollView';

export const PaymentProcessingComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Text Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Secure, Simple, and Seamless
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Effortless Payment Processing
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Simplify how your agency gets paid with secure, automated payment tools. Whether you're billing clients,
                            families, or third-party payers, our system makes financial management effortless.
                        </p>
                    </ScrollInView>

                    {/* Key Features */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Automated Invoicing</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Generate and send invoices instantly after visits are completed.</li>
                                <li>Customizable billing cycles and payment terms.</li>
                                <li>Track status and payment history in real time.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Multiple Payment Options</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Accept credit cards, ACH, and digital wallets securely.</li>
                                <li>Enable families and clients to pay directly from the portal.</li>
                                <li>Automated receipts and notifications keep everyone informed.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Integrated Reconciliation</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Automatically match payments with services rendered.</li>
                                <li>Export to QuickBooks and other accounting platforms.</li>
                                <li>Minimize manual entry and reduce accounting errors.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={paymentImage}
                            alt="Payment Processing Interface"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
