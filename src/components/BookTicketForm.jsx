import React from 'react';
import ScrollInView from './ScrollView';

const BookTicketForm = () => {
    return (
        <ScrollInView direction="top" delay={0.1}>
            <div className="max-w-7xl mx-auto p-10 bg-white shadow-md -md overflow-hidden">
                <h2 className="text-2xl font-semibold mb-1">Create a licensing support ticket</h2>
                <p className="text-sm text-gray-600 mb-10">
                    Need assistance? Please fill out the licensing form.
                </p>

                <form className="text-sm space-y-10">
                    {/* Name and Contact */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-[16px] text-gray-700">
                        <div>
                            <label className="block mb-2 font-medium">First Name</label>
                            <input
                                type="text"
                                className="w-full border border-gray-300 px-4 py-3  outline-blue-600"/>
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">Last Name</label>
                            <input
                                type="text"
                                className="w-full border border-gray-300 px-4 py-3  outline-blue-600"/>
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">Phone Number</label>
                            <input
                                type="text"
                                className="w-full border border-gray-300 px-4 py-3  outline-blue-600"/>
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">Email</label>
                            <input
                                type="email"
                                className="w-full border border-gray-300 px-4 py-3  outline-blue-600"/>
                        </div>
                    </div>

                    {/* License Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div>
                            <label className="block mb-2 font-medium">Product Key</label>
                            <input
                                type="text"
                                className="w-full border border-gray-300 px-4 py-3  outline-blue-600"/>
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">License ID</label>
                            <input
                                type="text"
                                className="w-full border border-gray-300 px-4 py-3  outline-blue-600"/>
                        </div>
                        <div>
                            <label className="block mb-2 font-medium">Version</label>
                            <input
                                type="text"
                                className="w-full border border-gray-300 px-4 py-3  outline-blue-600"/>
                        </div>
                    </div>

                    {/* Software Product */}
                    <div>
                        <label className="block mb-4 font-medium">Software Product</label>
                        <div className="space-y-3 pl-3">
                            {[
                                'GSE – General Structural Engineering',
                                'PSE – Petroleum Structural Engineering',
                                'Telecom Software',
                                'BSE – Bridge Structural Engineering',
                                'ISE – Industrial Structural Engineering',
                                'SWB – Steel-Wood Bridge',
                                'VTS – Virtual Tower Structures',
                                'Engineering Calculators',
                            ].map((label, index) => (
                                <div key={index}>
                                    <input
                                        type="radio"
                                        name="software"
                                        id={`soft-${index}`}
                                        className="mr-2"/>
                                    <label htmlFor={`soft-${index}`}>{label}</label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Issue Category */}
                    <div>
                        <label className="block mb-2 font-medium">
                            Choose the option that best describes your issue
                        </label>
                        <select className="w-full border border-gray-300 px-4 py-3  outline-blue-600">
                            <option>Unable to activate license</option>
                            <option>Invalid product key</option>
                            <option>License expired</option>
                            <option>Need to transfer license</option>
                        </select>
                    </div>

                    {/* Licensing Issue */}
                    <div>
                        <label className="block mb-2 font-medium">Licensing Issue</label>
                        <textarea
                            rows="4"
                            className="w-full border border-gray-300 px-4 py-3  outline-blue-600"
                            placeholder="Please describe the licensing issue you’re experiencing, including any error messages."></textarea>
                    </div>

                    {/* Diagnostic Log */}
                    <div>
                        <label className="block mb-2 font-medium">Diagnostic Log File</label>
                        <textarea
                            rows="4"
                            className="w-full border border-gray-300 px-4 py-3  outline-blue-600"
                            placeholder="Paste information from your diagnostic log file here."></textarea>
                    </div>
                    <div>
                        <button
                            type="submit"
                            className="bg-blue-600 text-white font-semibold px-6 py-3  hover:bg-blue-700 transition">
                            Submit Ticket
                        </button>
                    </div>
                </form>
            </div>
        </ScrollInView>
    );
};

export default BookTicketForm;
