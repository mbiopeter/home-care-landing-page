
import React from 'react';
import sheduling from '../assets/caregiverSchedule.jpg';
import app from '../assets/caregiverApp.jpg';
import matching from '../assets/caregiverMatching.jpg';
import survey from '../assets/caregiverSurvey.jpg';
import ScrollInView from './ScrollView';
import { Link } from 'react-router-dom';

const schedulingData = {
    subtitle:'Efficient and Accurate Scheduling',
    id:'efficientAccurate',
    desc:'Scheduling is at the heart of your agency’s growth and success. ClickInCare’s caregiver scheduling software uses intuitive and intelligent algorithms to make scheduling quicker and with fewer errors. Drag and drop functionality makes schedule changes effortless and caregivers love how easy our mobile app makes clock in/out and visit documentation.',
    img:sheduling,
    route:'/scheduling-details',
    delay:1.0,
}
const matchingData = {
    subtitle:'Fostering Caregiver and Client Relationships',
    id:'fosteringCaregiver',
    desc:'Intelligent algorithms identify the best caregiver for the shift based on skills, availability, overtime, schedule history, and even preferences such as pet allergies.',
    route:'/caregiver-details',
    img:matching,
    delay:1.0,
}

const surveyData = {
    subtitle:'Increased Caregiver Job Satisfaction',
    id:'increasedCaregiver',
    desc:'Aid in your retention efforts by delivering specific and custom questions to your caregivers via push notifications in the ClickInCare Mobile App, giving you a real-time look into your staff’s job satisfaction.',
    route:'/caregiver-satifaction',
    img:survey,
    delay:1.0,
}

const appData = {
    subtitle:'A More Efficient and Compliant Care Process',
    id:'compliantCareProcess',
    desc:'When using the ClickInCare mobile app, caregivers are equipped with all the necessary information needed to perform a smooth client visit, including visit location & GPS, important client notes, ADLs, care plans, and more, while remaining compliant with state EVV regulations.',
    img:app,
    route:'/caregiver-compliance',
    delay:1.0,
}

const Tools = () => {
    return (
        <section className="flex flex-col bg-white overflow-hidden" id='whyClockInCare'>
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
        <div className="w-full border border-gray-300 " id={data.id}>
            <div className={`grid grid-cols-1 lg:grid-cols-2`}>
                {/* Text Column */}
                <div className={`border-b flex flex-col gap-5  lg:border-b-0 lg:border-r border-gray-300 p-6  ${bg}`}>
                    <ScrollInView  direction="left" delay={data.delay + 0.2}>
                        <span className={`text-2xl lg:text-4xl font-normal ${text} mb-6`}>{data.subtitle}</span>
                    </ScrollInView>
                    <ScrollInView  direction="left" delay={data.delay + 0.3}>
                        <hr className={`w-30 border-none h-1  ${bg === 'bg-green-600'? 'bg-blue-600':'bg-green-600'} rounded-full`} />
                    </ScrollInView>
                    
                    <ScrollInView direction={alignment} delay={data.delay + 0.2}>
                        <p className={`text-base mb-6 ${text}`}>{data.desc}</p>
                    </ScrollInView>
                    <ScrollInView direction="bottom" delay={data.delay + 0.2}>
                        <Link to={data.route} className={`mt-4 cursor-pointer border-2 border-green-950 px-10 py-3 ${bg === 'bg-green-600'? 'bg-blue-600':'bg-green-600'} text-white rounded-sm font-semibold hover:bg-white hover:text-gray-700 transition duration-500 `}>
                            Ready To Learn More ?
                        </Link>
                    </ScrollInView>
                </div>

                {/* Image Column */}
                <div className="bg-gray-50 flex justify-center items-center border-t lg:border-t-0">
                    <ScrollInView direction={alignment === 'left' ? 'right' : 'left'} delay={data.delay + 0.2}>
                        <img 
                            src={data.img} 
                            alt="Solutions overview" 
                            className="min-h-full object-contain"/>
                    </ScrollInView>
                </div>
            </div>
        </div>
    );
};

const RightToolContainer = ({ data, alignment,bg, text }) => {
    return (
        <div className="w-full border border-gray-300 " id={data.id}>
            <div className={`flex flex-col-reverse lg:grid grid-cols-1 lg:grid-cols-2`}>

                {/* Image Column */}
                <div className="bg-gray-50 flex justify-center items-center border-t lg:border-t-0">
                    <ScrollInView direction={alignment === 'left' ? 'right' : 'left'} delay={data.delay + 0.2}>
                        <img 
                            src={data.img} 
                            alt="Solutions overview" 
                            className="min-h-full object-contain"/>
                    </ScrollInView>
                </div>
                {/* Text Column */}
                <div className={`border-b flex flex-col gap-5 lg:border-b-0 lg:border-r border-gray-300 p-6 ${bg}`}>
                    <ScrollInView direction="right" delay={data.delay + 0.2}>
                        <span className={`text-2xl lg:text-4xl font-normal ${text} mb-6`}>{data.subtitle}</span>
                    </ScrollInView>
                    <ScrollInView  direction="right" delay={data.delay + 0.3}>
                        <hr className={`w-30 border-none h-1 bg-blue-900 rounded-full  ${bg === 'bg-green-600'? 'bg-blue-600':'bg-green-600'}`} />
                    </ScrollInView>
                    <ScrollInView direction={alignment} delay={data.delay + 0.2}>
                        <p className={`${text} text-base mb-6`}>{data.desc}</p>
                    </ScrollInView>
                    <ScrollInView direction="bottom" delay={data.delay + 0.2}>
                        <Link to={data.route} className="mt-4 cursor-pointer border-2 border-green-950 px-10 py-3 bg-green-600 text-white rounded-sm font-semibold hover:bg-white hover:text-gray-700 transition duration-500 ">
                            Ready To Learn More ?
                        </Link>
                    </ScrollInView>
                </div>
            </div>
        </div>
    );
};