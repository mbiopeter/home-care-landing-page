import React from 'react';
import ScrollInView from './ScrollView';
import benefitsImage from '../assets/banner.png';

const ClockInCareBenefits = () => {
    return (
        <ScrollInView direction="bottom" distance={50} duration={0.7}>
            <section className="max-w-7xl mx-auto px-5 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center" id='benefits'>
                <div>
                    <h2 className="text-3xl font-bold mb-4">Why Choose ClockInCare?</h2>
                    <p className="text-gray-700 text-lg mb-6">
                        ClockInCare empowers home care agencies with intuitive tools, seamless integrations,
                        and powerful automation simplifying operations and improving the care experience for everyone.
                    </p>

                    <ul className="list-disc pl-5 space-y-3 text-gray-700 text-base">
                        <li>Faster, smarter caregiver scheduling</li>
                        <li>Built-in EVV compliance with GPS & voice verification</li>
                        <li>Real-time caregiver-to-office communication</li>
                        <li>Client and family portals for better visibility</li>
                        <li>AI-powered reporting and insights</li>
                        <li>Multilingual support for diverse teams</li>
                        <li>Streamlined onboarding and training tools</li>
                    </ul>
                </div>

                <div className="flex justify-center">
                    <img
                        src={benefitsImage}
                        alt="ClockInCare Benefits"
                        className="h-auto w-full max-w-md rounded-lg shadow"
                    />
                </div>
            </section>
        </ScrollInView>
    );
};

export default ClockInCareBenefits;
