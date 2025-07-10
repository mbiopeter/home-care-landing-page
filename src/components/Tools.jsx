
import React from 'react';
import sheduling from '../assets/caregiverSchedule.jpg';
import app from '../assets/caregiverApp.jpg';
import matching from '../assets/caregiverMatching.jpg';
import survey from '../assets/caregiverSurvey.jpg';
import ScrollInView from './ScrollView';

const schedulingData = {
    title:'Caregiver Scheduling',
    subtitle:'Efficient and Accurate Scheduling',
    desc:'Scheduling is at the heart of your agency’s growth and success. ClickInCare’s caregiver scheduling software uses intuitive and intelligent algorithms to make scheduling quicker and with fewer errors. Drag and drop functionality makes schedule changes effortless and caregivers love how easy our mobile app makes clock in/out and visit documentation.',
    img:sheduling,
    delay:1.0,
}
const matchingData = {
    title:'Caregiver Matching',
    subtitle:'Fostering Caregiver and Client Relationships',
    desc:'Intelligent algorithms identify the best caregiver for the shift based on skills, availability, overtime, schedule history, and even preferences such as pet allergies.',
    img:matching,
    delay:1.0,
}

const surveyData = {
    title:'Caregiver Satisfaction Survey',
    subtitle:'Increased Caregiver Job Satisfaction',
    desc:'Aid in your retention efforts by delivering specific and custom questions to your caregivers via push notifications in the ClickInCare Mobile App, giving you a real-time look into your staff’s job satisfaction.',
    img:survey,
    delay:1.0,
}

const appData = {
    title:'Caregiver Mobile App',
    subtitle:'A More Efficient and Compliant Care Process',
    desc:'When using the ClickInCare mobile app, caregivers are equipped with all the necessary information needed to perform a smooth client visit, including visit location & GPS, important client notes, ADLs, care plans, and more, while remaining compliant with state EVV regulations.',
    img:app,
    delay:1.0,
}

const Tools = () => {
    return (
        <section className="flex flex-col bg-white overflow-hidden">
            <LeftToolContainer data={schedulingData} alignment='left' bg='bg-blue-600' text='text-white'/>
            <RightToolContainer data={matchingData} alignment='right' bg='bg-white' text='text-gray-700'/>
            <LeftToolContainer data={surveyData} alignment='left' bg='bg-green-600' text='text-white'/>
            <RightToolContainer data={appData} alignment='right' bg='bg-blue-600' text='text-white'/>
        </section>
    )
}

export default Tools


const LeftToolContainer = ({ data, alignment, bg, text }) => {
    return (
        <div className="w-full border border-gray-300 ">
            <div className={`grid grid-cols-1 lg:grid-cols-2`}>
                {/* Text Column */}
                <div className={`border-b lg:border-b-0 lg:border-r border-gray-300 p-6  ${bg}`}>
                    <ScrollInView  direction="left" delay={data.delay + 0.2}>
                        <h2 className={`text-2xl font-bold ${text} mb-2`}>{data.title}</h2>
                        <p className={`text-lg font-semibold mb-4 ${text}`}>{data.subtitle}</p>
                    </ScrollInView>
                    <ScrollInView direction={alignment} delay={data.delay + 0.2}>
                        <p className={`text-base mb-4 ${text}`}>{data.desc}</p>
                    </ScrollInView>
                    <ScrollInView direction="bottom" delay={data.delay + 0.2}>
                        <a href="#" className=" text-yellow-300  font-medium hover:underline">
                            Learn More →
                        </a>
                    </ScrollInView>
                </div>

                {/* Image Column */}
                <div className="bg-gray-50 flex justify-center items-center border-t lg:border-t-0">
                    <ScrollInView direction={alignment === 'left' ? 'right' : 'left'} delay={data.delay + 0.2}>
                        <img 
                            src={data.img} 
                            alt="Solutions overview" 
                            className="min-h-full object-contain"
                        />
                    </ScrollInView>
                </div>
            </div>
        </div>
    );
};

const RightToolContainer = ({ data, alignment,bg, text }) => {
    return (
        <div className="w-full border border-gray-300 ">
            <div className={`grid grid-cols-1 lg:grid-cols-2 order-2 lg:order-1`}>

                {/* Image Column */}
                <div className="bg-gray-50 flex justify-center items-center border-t lg:border-t-0">
                    <ScrollInView direction={alignment === 'left' ? 'right' : 'left'} delay={data.delay + 0.2}>
                        <img 
                            src={data.img} 
                            alt="Solutions overview" 
                            className="min-h-full object-contain"
                        />
                    </ScrollInView>
                </div>
                {/* Text Column */}
                <div className={`border-b lg:border-b-0 lg:border-r border-gray-300 p-6 ${bg}`}>
                    <ScrollInView direction="right" delay={data.delay + 0.2}>
                        <h2 className={`text-2xl font-bold mb-2 ${text}`}>{data.title}</h2>
                        <p className={` text-lg font-semibold mb-4 ${text}`}>{data.subtitle}</p>
                    </ScrollInView>
                    <ScrollInView direction={alignment} delay={data.delay + 0.2}>
                        <p className={`${text} text-base mb-4`}>{data.desc}</p>
                    </ScrollInView>
                    <ScrollInView direction="bottom" delay={data.delay + 0.2}>
                        <a href="#" className={` text-yellow-300  font-medium hover:underline`}>
                            Learn More →
                        </a>
                    </ScrollInView>
                </div>
            </div>
        </div>
    );
};