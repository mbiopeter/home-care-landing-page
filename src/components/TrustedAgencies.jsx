import React from 'react';
import ScaleFadeInView from './ScaleFadeInView ';
import logo from '../assets/Clockincare.png';
import ScrollInView from './ScrollView';

const agencyLogos = [
    { src: logo },{ src: logo },{ src: logo },{ src: logo },{ src: logo },{ src: logo },{ src: logo },{ src: logo },{ src: logo },{ src: logo },{ src: logo },{ src: logo },
];

const TrustedAgencies = () => {
    return (
        <section className="py-12 text-center overflow-hidden">
            <ScrollInView direction="top" delay={0.1}>
                <div className="text-center mb-10">
                    <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2">
                        Recognized Nationwide
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Trusted Agencies
                    </h2>
                </div>
            </ScrollInView>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 px-4 max-w-7xl mx-auto">
                {agencyLogos.map((logo, index) => (
                    <ScaleFadeInView key={index} delay={index * 0.2}>
                        <div className='bg-gray-50 h-30 p-2 rounded-sm border-gray-200 shadow'>
                            <img src={logo.src} className="max-h-14 mx-auto object-contain"/>
                        </div>
                    </ScaleFadeInView>
                ))}
            </div>
        </section>
    );
};

export default TrustedAgencies;