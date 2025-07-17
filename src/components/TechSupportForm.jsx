import React from 'react';
import ScrollInView from './ScrollView';

const TechSupportForm = () => {
    return (
        <ScrollInView direction="top" delay={0.1}>
            <div className="max-w-7xl mx-auto p-10 text-sm text-gray-800 overflow-hidden">
                <h2 className="text-2xl font-semibold mb-6">Technical Support Form</h2>
                <form className="space-y-6 text-[16px] text-gray-700">

                    <div className="flex gap-6">
                        <div className="w-full">
                            <label>First Name</label><br />
                            <input type="text" className="w-full border border-gray-300 outline-blue-600 px-3 py-3" />
                        </div>
                        <div className="w-full">
                            <label>Last Name</label><br />
                            <input type="text" className="w-full border border-gray-300 outline-blue-600 px-3 py-3" />
                        </div>
                    </div>

                    <div className="flex gap-6">
                        <div className="w-full">
                            <label>Phone Number</label><br />
                            <input type="text" className="w-full border border-gray-300 outline-blue-600 px-3 py-3" />
                        </div>
                        <div className="w-full">
                            <label>Email</label><br />
                            <input type="email" className="w-full border border-gray-300 outline-blue-600 px-3 py-3" />
                        </div>
                    </div>

                    <div className="flex gap-6">
                        <div className="w-full">
                            <label>License ID</label><br />
                            <input type="text" className="w-full border border-gray-300 outline-blue-600 px-3 py-3" />
                        </div>
                        <div className="w-full">
                            <label>Software Version</label><br />
                            <input type="text" className="w-full border border-gray-300 outline-blue-600 px-3 py-3" />
                        </div>
                    </div>

                    <div>
                        <label>Software Product Inquiry:</label><br />
                        <div className="pl-4 pt-2 space-y-2">
                            <div><input type="radio" name="product" /> GSE - General Structural Engineering</div>
                            <div><input type="radio" name="product" /> Petroleum Structural Engineering® (PSE)</div>
                            <div><input type="radio" name="product" /> Telecom Software</div>
                            <div><input type="radio" name="product" /> BSE - Bridge Structural Engineering</div>
                            <div><input type="radio" name="product" /> HSE - Highway Sign Structural Engineering</div>
                            <div><input type="radio" name="product" /> Steel-Wood Bridge (SWB)</div>
                            <div><input type="radio" name="product" /> Virtual Tower Structures® (VTS)</div>
                            <div><input type="radio" name="product" /> Engineering Calculators</div>
                        </div>
                    </div>

                    <div>
                        <label>Question</label><br />
                        <textarea rows="5" className="w-full border border-gray-300 outline-blue-600 px-3 py-3"></textarea>
                    </div>

                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded font-semibold"
                    >
                        Submit Request
                    </button>
                </form>
            </div>
        </ScrollInView>
    );
};

export default TechSupportForm;
