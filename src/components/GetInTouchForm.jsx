import { useState } from "react";
import ScrollInView from "./ScrollView";

const GetInTouchForm = () => {
    const [step, setStep] = useState(0);
    const [form, setForm] = useState({
        email: "",
        firstName: "",
        lastName: "",
        phone: "",
        company: "",
        state: "",
        clients: "",
        licensed: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const validateEmail = (email) => {
        return /\S+@\S+\.\S+/.test(email);
    };

    const handleNext = () => {
        if (step === 0 && validateEmail(form.email)) {
        setStep(1);
        } else if (step === 1 && form.firstName && form.lastName && form.phone) {
        setStep(2);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <section className="bg-white py-20 px-6 overflow-hidden" id='getStarted'>
            <div className="max-w-4xl mx-auto">
                <ScrollInView direction="bottom" delay={0.1}>
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
                        Ready to Elevate Your Agency&apos;s Operations?
                    </h2>
                    <p className="text-center text-gray-600 max-w-xl mx-auto mb-10">
                        Get in touch for a personalized demonstration and a clear pricing guide to start optimizing your care delivery today.
                    </p>
                </ScrollInView>
                <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-6 rounded-xl shadow">
                    {step >= 0 && (
                        <ScrollInView direction="bottom" delay={0.2}>
                            <div>
                                <label className="block font-medium text-gray-700 mb-1">
                                Work Email<span className="text-red-500">*</span>
                                </label>
                                <input
                                type="email"
                                name="email"
                                required
                                value={form.email}
                                onChange={handleChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                            </div>
                        </ScrollInView>
                    )}

                    {step >= 1 && (
                        <ScrollInView direction="bottom" delay={0.3}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        First Name<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        required
                                        value={form.firstName}
                                        onChange={handleChange}
                                        className="w-full border outline-blue-700 border-gray-300 rounded-lg px-4 py-2"/>
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        Last Name<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        required
                                        value={form.lastName}
                                        onChange={handleChange}
                                        className="w-full border outline-blue-700 border-gray-300 rounded-lg px-4 py-2"/>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block font-medium text-gray-700 mb-1">
                                        Phone Number<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={form.phone}
                                        onChange={handleChange}
                                        className="w-full border outline-blue-700 border-gray-300 rounded-lg px-4 py-2"/>
                                </div>
                            </div>
                        </ScrollInView>
                    )}

                    {step >= 2 && (
                        <ScrollInView direction="bottom" delay={0.4}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        Company Name<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="company"
                                        required
                                        value={form.company}
                                        onChange={handleChange}
                                        className="w-full outline-blue-700 border border-gray-300 rounded-lg px-4 py-2"/>
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        State<span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="state"
                                        required
                                        value={form.state}
                                        onChange={handleChange}
                                        className="w-full outline-blue-700 border border-gray-300 rounded-lg px-4 py-2"/>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block font-medium text-gray-700 mb-1">
                                        How many clients are you currently serving?*
                                    </label>
                                    <select
                                        name="clients"
                                        required
                                        value={form.clients}
                                        onChange={handleChange}
                                        className="w-full border outline-blue-700 border-gray-300 rounded-lg px-4 py-2">
                                        <option value="">Select</option>
                                        <option value="Small Agencies">Small Agencies (Up to 15 Clients)</option>
                                        <option value="Medium Agencies">Medium Agencies (15 – 500 Clients)</option>
                                        <option value="Large Agencies">Large Agencies (500 – 1,000 Clients)</option>
                                        <option value="Enterprise Agencies">Enterprise Agencies (1,000+ Clients)</option>
                                    </select >
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block font-medium text-gray-700 mb-1">
                                        Is your agency licensed for home care services?*
                                    </label>
                                    <select
                                        name="licensed"
                                        required
                                        value={form.licensed}
                                        onChange={handleChange}
                                        className="w-full border  outline-blue-700 border-gray-300 rounded-lg px-4 py-2">
                                        <option value="">Select</option>
                                        <option value="yes">Yes</option>
                                        <option value="no">No</option>
                                    </select>
                                </div>
                            </div>
                        </ScrollInView>
                    )}

                    <div className="flex justify-between pt-4">
                        {step > 0 && (
                        <button
                            type="button"
                            onClick={() => setStep(step - 1)}
                            className="px-4 py-2 text-gray-600 hover:text-blue-600 font-medium">
                            ← Previous
                        </button>
                        )}
                        {step < 2 ? (
                        <button
                            type="button"
                            onClick={handleNext}
                            className="ml-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                            Next →
                        </button>
                        ) : (
                        <button
                            type="submit"
                            className="ml-auto px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                            Submit
                        </button>
                        )}
                    </div>
                </form>
            </div>
        </section>
    );
};

export default GetInTouchForm;
