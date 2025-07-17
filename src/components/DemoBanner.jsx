import React from 'react'
import bannerBg from '../assets/demoBanner.jpg';
import ScrollInView from './ScrollView';
export const DemoScheduleBanner = () => (
    <section className="relative bg-cover bg-center text-white pt-28 pb-32 overflow-hidden" style={{ backgroundImage: `url(${bannerBg})` }}>
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto text-center pt-20">
            <ScrollInView direction="top" delay={0.1}>
                <h1 className="text-5xl font-bold mb-4">Schedule Your Live Demo</h1>
                <p className="text-lg max-w-2xl mx-auto">
                    See our platform in action and get personalized insights from our product experts.
                </p>
            </ScrollInView>
        </div>
    </section>
);
