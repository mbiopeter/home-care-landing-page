import React from 'react';
import ScrollInView from './ScrollView';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';

export const FeaturesBanner = ({bannerBg, heading, description}) => (
    <section className="relative z-1 bg-cover bg-center text-white pt-28 overflow-hidden pb-32" style={{ backgroundImage: `url(${bannerBg})` }}>
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto text-center pt-20">
            <ScrollInView direction="top" delay={0.1}>
                <h1 className="text-5xl font-bold mb-4">{heading}</h1>
                <p className="text-lg max-w-2xl mx-auto">
                    {description}
                </p>
            </ScrollInView>
            <ScrollInView className='pt-7' direction="bottom" distance={50} delay={0.4}>
                <Link to='/demo#getStarted' className='px-6 py-3 font-bold text-[16px] text-white border-4 rounded-sm border-blue-900 bg-blue-800 cursor-pointer hover:bg-white hover:text-gray-700 transition-all duration-300'>
                    Get Started
                    <ArrowForwardIcon className='pl-1' />
                </Link>
            </ScrollInView>
        </div>
    </section>
);
