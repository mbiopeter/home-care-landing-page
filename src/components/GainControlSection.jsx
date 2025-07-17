import React from 'react';
import featureImg from '../assets/feature.jpg';
import ScrollInView from './ScrollView';
import { Link } from 'react-router-dom';

const GainControlSection = () => {
    return (
        <section className="bg-gray-50 py-20 px-6 overflow-hidden lg:px-0" id='gainCongtrol'>
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
                <ScrollInView delay={0.4} className='w-full lg:w-1/2' direction='left'>
                    <div className="w-full lg:w-1/2 flex justify-center">
                        <img
                            src={featureImg}
                            alt="Feature Overview"
                            className="rounded-none lg:rounded-xl shadow-lg h-full max-w-md object-cover"/>
                    </div>
                </ScrollInView>

                <div className="w-full lg:w-1/2 text-left">
                    <ScrollInView delay={0.2} direction='right'>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                            Gain Control of Your Operations<br />
                            and Optimize Workflows
                        </h2>
                        <p className="text-lg text-gray-700 font-semibold mb-3">
                            Discover Some of Our Top-Performing Features to Enhance Your Operations, Scale Your Agency With Home Care Software
                        </p>
                        <p className="text-md text-gray-600 mb-6">
                            Discover Some of Our Top-Performing Features to Fuel Your Agency’s Growth
                        </p>
                    </ScrollInView>
                    <ScrollInView delay={0.4} direction='bottom'>
                        <Link to="/control"
                            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition">
                            Learn More →
                        </Link>
                    </ScrollInView>
                </div>
            </div>
        </section>
    );
};

export default GainControlSection;
