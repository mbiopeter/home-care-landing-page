import React from 'react';
import pricing from '../assets/pricing.jpg';
import ScrollInView from './ScrollView';

const PricingPlan = () => {
    return (
        <div className={`max-w-7xl px-6 pt-40 mx-auto overflow-hidden`} id='software'>
            <ScrollInView direction="top" delay={0.2}>
                <div className="text-center pb-10  lg:mx-40">
                    <p className="text-blue-700 text-[16px] text-lg leading-relaxed">Software Plans</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Pricing Plans</h2>
                </div>
            </ScrollInView>
            <div className={`flex flex-col gap-10 lg:flex-row justify-between items-center `}>
                <div className="text-left">

                    <ScrollInView direction='left' delay={0.4}>
                        <p className="text-gray-900 text-[18px] text-center lg:text-start font-bold text-lg leading-relaxed mb-4">Choose the Right Plan for Your Agency</p>
                    </ScrollInView>
                    
                    <ScrollInView direction='left' delay={0.8}>
                        <p className="text-gray-700 text-[16px] text-lg leading-relaxed mb-4">
                            At ClockInCare, we understand that every agency is unique and has its own set of needs and challenges. That’s why we offer flexible pricing options tailored to the size and needs of your agency.
                            AxisCare offers top-rated software and support at a price you can afford. Our pricing is tailored to the size of your agency and the number of clients you serve. We’re happy to provide you with a personalized quote that aligns with your agency’s needs and budget.
                        </p>
                    </ScrollInView>

                </div>

                <ScrollInView direction='right' delay={0.6}>
                    <div className="flex w-full lg:w-[40vw] justify-center">
                        <img 
                            src={pricing} 
                            alt="Solutions overview" 
                            className="h-80 rounded-xl shadow-lg object-cover"/>
                    </div>
                </ScrollInView>
            </div>  
        </div>
    )
}

export default PricingPlan
