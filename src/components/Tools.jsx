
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
        <section className="py-16 px-6 flex flex-col gap-20 bg-white overflow-hidden">
            <ToolContainer data={schedulingData} alignment='left' />
            <ToolContainer data={matchingData} alignment='right' />
            <ToolContainer data={surveyData} alignment='left' />
            <ToolContainer data={appData} alignment='right' />
        </section>
    )
}

export default Tools


const ToolContainer = ({data, alignment}) => {
    return(
        <div className={`max-w-6xl mx-auto `}>
            <div className={`w-full flex flex-col gap-10 ${alignment === 'left' ? 'lg:flex-row': 'lg:flex-row-reverse'} justify-between items-center `}>
                <div className="text-left w-[100%] lg:w-[50%]">
                    <ScrollInView direction="top" delay={data.delay + 0.2}>
                        <h2 className="text-2xl md:text-2xl font-bold mb-2 text-gray-900">
                            {data.title}
                        </h2>
                        <p className="text-gray-700 text-[16px] font-[700] text-lg leading-relaxed mb-4">{data.subtitle}</p>
                    </ScrollInView>
                    <ScrollInView direction={alignment} delay={data.delay + 0.2}>
                        <p className="text-gray-700 text-[16px] text-lg leading-relaxed mb-4">{data.desc}</p>
                    </ScrollInView>
                    <ScrollInView direction="bottom" delay={data.delay + 0.2}>
                        <a href="#" className="text-blue-600 font-medium hover:underline  mt-auto">
                            Learn More →
                        </a>
                    </ScrollInView>
                </div>

                <ScrollInView direction={alignment === 'left' ? 'right':'left'} delay={data.delay + 0.2}>
                    <div className="flex w-full lg:w-[100%] justify-center">
                        <img 
                            src={data.img} 
                            alt="Solutions overview" 
                            className="h-70 rounded-xl shadow-lg object-cover"/>
                    </div>
                </ScrollInView>
            </div>  
        </div>
    )
}