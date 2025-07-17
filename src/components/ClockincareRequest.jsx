import React from 'react';
import ScrollInView from './ScrollView';

const ClockincareRequest = () => {
    return (
        <div className="flex flex-col md:flex-row max-w-7xl  mx-auto p-8 gap-10 overflow-hidden">
            
            {/* Left side */}
            <ScrollInView direction="top" delay={0.1}>
                <div className="flex-1 space-y-6">
                    <h1 className="text-3xl font-bold">Committed to Innovation.</h1>
                    <p className="text-gray-700">
                        Guided by a spirit of innovation, Clockincare is dedicated to providing cutting-edge home care software that enhances productivity and streamlines operations for agencies of all sizes, from local providers to national networks and healthcare institutions.
                    </p>
                    <p className="text-gray-700">
                        For over a decade, we have stayed focused on our mission to continuously drive innovation in the home care sector, always anticipating new ways to deliver technological advancements that improve client care and agency efficiency. You can trust Clockincare to deliver reliable, scalable, and efficient software solutions tailored to your unique operational needs.
                    </p>
                    <p className="text-gray-700">
                        Each new version introduces powerful features, improved capabilities, and aligns with our vision to offer the market an integrated and truly user-friendly home care management platform. As a result, agencies discover innovative tools that simplify workflows, ensure compliance, and improve client outcomes.
                    </p>
                    <p className="text-gray-700">
                        With a valid subscription, agencies benefit from all new releases, designed to maximize productivity, streamline scheduling and billing, and meet the evolving challenges of today’s home care environment.
                    </p>
                </div>
            </ScrollInView>

            {/* Right side form */}
            <ScrollInView direction="top" delay={0.2}>
                <div className="flex-1 border border-gray-200 shadow-sm rounded-sm p-8">
                    <h2 className="text-2xl font-semibold mb-5">Version 38.2.1</h2>
                    <p className="text-gray-600 mb-8">
                        To request the latest Clockincare version, please complete the form below. A secure download link will be sent to your company email address.
                    </p>
                    <form className="space-y-5">
                        <div className="flex gap-5">
                            <input
                                type="text"
                                placeholder="First name"
                                className="flex-1 border p-3 border-gray-300 outline-blue-600"
                            />
                            <input
                                type="text"
                                placeholder="Last name"
                                className="flex-1 border p-3 border-gray-300 outline-blue-600"
                            />
                        </div>
                        <input
                            type="email"
                            placeholder="Please use your company email address..."
                            className="w-full border p-3 border-gray-300 outline-blue-600"
                        />
                        <input
                            type="text"
                            placeholder="License ID or Product Key"
                            className="w-full border p-3 border-gray-300 outline-blue-600"
                        />

                        <div className="space-y-2">
                            <label className="block font-semibold">Clockincare Modules</label>
                            <div className="space-y-1">
                                <div>
                                    <input type="radio" name="product" /> 
                                    <span className="ml-2">Care Management</span>
                                </div>
                                <div>
                                    <input type="radio" name="product" /> 
                                    <span className="ml-2">Scheduling & Visits</span>
                                </div>
                                <div>
                                    <input type="radio" name="product" /> 
                                    <span className="ml-2">Billing & Payroll</span>
                                </div>
                                <div>
                                    <input type="radio" name="product" /> 
                                    <span className="ml-2">Electronic Visit Verification (EVV)</span>
                                </div>
                                <div>
                                    <input type="radio" name="product" /> 
                                    <span className="ml-2">Clinical Documentation</span>
                                </div>
                                <div>
                                    <input type="radio" name="product" /> 
                                    <span className="ml-2">Family Portal</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <input type="checkbox" />
                            <span>I authorize communications.</span>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white p-3 hover:bg-blue-700 transition"
                        >
                            SEND REQUEST
                        </button>
                    </form>
                </div>
            </ScrollInView>
        </div>
    );
};

export default ClockincareRequest;
