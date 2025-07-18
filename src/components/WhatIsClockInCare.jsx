import React from 'react';
import ScrollInView from './ScrollView';

const WhatIsClockInCare = () => {
    return (
        <ScrollInView direction="bottom" distance={50} duration={0.5}>
            <section className="max-w-5xl mx-auto px-5 py-12 text-center" id='whatIsClockInCare'>
                <h2 className="text-3xl font-bold mb-4">What is ClockInCare?</h2>
                <p className="text-gray-700 text-lg">
                    ClockInCare is a modern home care software platform built to simplify scheduling, boost caregiver-client communication,
                    and ensure compliance across every aspect of care delivery. Whether you're a small agency or a large provider,
                    ClockInCare helps you deliver more organized, efficient, and compassionate care.
                </p>
            </section>
        </ScrollInView>
    );
};

export default WhatIsClockInCare;
