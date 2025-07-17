import React from 'react';
import ScrollInView from './ScrollView';
import bannerBg from '../assets/feature.jpg'; //

export const GainControlBanner = () => (
    <section
        className="relative bg-cover bg-center text-white pt-28 pb-32 overflow-hidden"
        style={{ backgroundImage: `url(${bannerBg})` }}>
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto text-center pt-20 px-4">
            <ScrollInView direction="top" delay={0.1}>
                <h1 className="text-5xl font-bold mb-4">
                    Gain Control of Your Operations
                </h1>
                <p className="text-lg max-w-2xl mx-auto">
                    Discover top-performing features designed to streamline your workflow, improve efficiency, and scale your agency with ease.
                </p>
            </ScrollInView>
        </div>
    </section>
);
