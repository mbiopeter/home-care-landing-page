import React from 'react';
import medicationImage from '../assets/evvMedicaid.jpg';
import ScrollInView from './ScrollView';

export const MedicationRemindersComp = () => {
    return (
        <section className="bg-white py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                {/* Left: Content */}
                <div>
                    <ScrollInView direction="top" delay={0.1}>
                        <h5 className="text-sky-600 text-sm font-semibold uppercase mb-2">
                            Reliable Alerts for Better Adherence
                        </h5>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.2}>
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">
                            Medication Reminders
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="top" delay={0.3}>
                        <p className="text-gray-600 mb-8">
                            Ensure clients never miss a dose with automated, customizable medication reminders—delivered directly to caregivers’ or clients’ mobile devices.
                        </p>
                    </ScrollInView>

                    {/* Timely Notifications */}
                    <ScrollInView direction="left" delay={0.1}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Timely Notifications</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Set up recurring reminders based on medication schedules.</li>
                                <li>Push notifications and alerts sent to caregivers and clients.</li>
                                <li>Helps reduce missed or incorrect doses.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Easy Management */}
                    <ScrollInView direction="left" delay={0.2}>
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Easy Schedule Management</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Caregivers can view and confirm administration tasks in real time.</li>
                                <li>Admins can track compliance from the back office.</li>
                                <li>Updates sync across devices instantly.</li>
                            </ul>
                        </div>
                    </ScrollInView>

                    {/* Improved Outcomes */}
                    <ScrollInView direction="left" delay={0.3}>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Improved Health Outcomes</h3>
                            <ul className="list-disc list-inside text-gray-600 space-y-2">
                                <li>Supports care plan adherence and chronic condition management.</li>
                                <li>Provides documentation of medication compliance for reporting.</li>
                                <li>Reduces medication errors and hospital visits.</li>
                            </ul>
                        </div>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className="w-full flex justify-center lg:justify-end">
                        <img
                            src={medicationImage}
                            alt="Medication Reminder Interface"
                            className="w-full h-auto max-w-full rounded-xl shadow-2xl"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};
