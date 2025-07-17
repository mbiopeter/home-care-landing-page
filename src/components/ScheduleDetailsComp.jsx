import React from 'react';
import ScheduleIcon from '@mui/icons-material/Schedule';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import sheduling from '../assets/caregiverSchedule.jpg';
import clockInCareSchedule from '../assets/clockInCareSchedule.jpg';
import ScrollInView from '../components/ScrollView';

const SchedulingDetailsComp = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto p-6 md:p-16">

                {/* Hero Section */}
                <ScrollInView direction="top" delay={0.2}>
                    <div className="text-center mb-16">
                        <h2 className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
                            ClockInCare Home Care Software
                        </h2>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-3 leading-tight">
                            Smarter Scheduling for Reliable Care
                        </h1>
                        <p className="text-gray-600 mt-6 text-lg md:text-xl max-w-3xl mx-auto">
                            Automate your home care scheduling process with ClockInCare’s intuitive platform, built for
                            efficiency, accuracy, and caregiver satisfaction.
                        </p>
                    </div>
                </ScrollInView>

                {/* Image + Text Section */}
                <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
                    <ScrollInView direction="left" delay={0.4}>
                        <img
                            src={sheduling}
                            alt="Scheduling Software"
                            className="w-full h-auto rounded-lg shadow-lg"/>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.6}>
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5">
                                Efficient and Accurate Scheduling
                            </h2>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                Scheduling is at the heart of your agency’s growth and success. ClockInCare’s caregiver
                                scheduling software uses intuitive and intelligent algorithms to make scheduling quicker
                                and with fewer errors.
                            </p>
                            <p className="text-gray-700 text-lg leading-relaxed mt-4">
                                Drag-and-drop functionality makes schedule changes effortless, and caregivers love how
                                easy our mobile app makes clocking in/out and documenting visits.
                            </p>
                        </div>
                    </ScrollInView>
                </div>

                {/* Key Benefits */}
                <ScrollInView direction="bottom" delay={0.8}>
                    <div className="grid md:grid-cols-3 gap-8 mb-20">
                        {[
                            {
                                title: 'Error Reduction',
                                desc: 'Avoid double-bookings and missed visits with real-time conflict detection and smart scheduling.'
                            },
                            {
                                title: 'Faster Scheduling',
                                desc: 'Build or update shift plans quickly using drag-and-drop tools and customizable templates.'
                            },
                            {
                                title: 'Caregiver Empowerment',
                                desc: 'Give caregivers real-time visibility into their schedules via our easy-to-use mobile app.'
                            }
                        ].map((item, idx) => (
                            <div key={idx}>
                                <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                                <p className="text-gray-600 mt-2">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </ScrollInView>

                {/* Features with Icons */}
                <ScrollInView direction="bottom" delay={1}>
                    <div className="grid md:grid-cols-2 gap-12 mb-20">
                        <div className="flex items-start">
                            <ScheduleIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Smart Scheduling</h3>
                                <p className="text-gray-700">
                                    Our system optimizes time and resources by offering conflict checks, smart suggestions,
                                    and real-time availability tracking.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <SmartphoneIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Mobile-Friendly Experience</h3>
                                <p className="text-gray-700">
                                    Caregivers can clock in/out, view schedules, and submit visit notes on the go through our
                                    secure mobile app.
                                </p>
                            </div>
                        </div>
                    </div>
                </ScrollInView>

                {/* Mobile App */}
                <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
                    <ScrollInView direction="left" delay={0.6}>
                        <img
                            src={clockInCareSchedule}
                            alt="Mobile App"
                            className="rounded-md shadow-lg w-full max-h-[500px] object-cover"/>
                    </ScrollInView>
                    <ScrollInView direction="right" delay={0.8}>
                        <ul className="list-disc pl-6 space-y-3 text-gray-700 text-lg">
                            <li>Clock in/out with GPS & time verification</li>
                            <li>Instant access to updated schedules</li>
                            <li>Submit notes and visit details in real time</li>
                            <li>Get reminders for upcoming shifts</li>
                        </ul>
                    </ScrollInView>
                </div>

                {/* Workflow */}
                <ScrollInView direction="bottom" delay={1}>
                    <div className="mb-20">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                            How ClockInCare Scheduling Works
                        </h2>
                        <ol className="list-decimal space-y-3 pl-6 text-gray-700 text-lg">
                            <li>Create recurring or one-time shifts</li>
                            <li>Assign caregivers based on availability, preferences, and skills</li>
                            <li>Receive smart conflict resolution suggestions</li>
                            <li>Send real-time notifications to caregivers</li>
                            <li>Track shift completion and generate reports effortlessly</li>
                        </ol>
                    </div>
                </ScrollInView>

            </div>
        </div>
    );
};

export default SchedulingDetailsComp;
