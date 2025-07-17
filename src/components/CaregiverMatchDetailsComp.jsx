import React from 'react';
import { useNavigate } from 'react-router-dom';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import PetsIcon from '@mui/icons-material/Pets';
import ScheduleIcon from '@mui/icons-material/Schedule';
import ScrollInView from '../components/ScrollView';
import caregiverClientMatch from '../assets/onboardingSupport.jpg'; 

const CaregiverMatchDetailsCompPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto p-6 md:p-16">

                {/* Header */}
                <ScrollInView direction="top" delay={0.2}>
                    <div className="text-center mb-16">
                        <h2 className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
                            ClockInCare Matching Engine
                        </h2>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2 leading-tight">
                            Fostering Caregiver and Client Relationships
                        </h1>
                        <p className="text-gray-600 mt-6 text-lg md:text-xl max-w-3xl mx-auto">
                            Build trust and continuity with our intelligent caregiver-client matching system. Reduce turnover,
                            improve satisfaction, and increase care quality.
                        </p>
                    </div>
                </ScrollInView>

                {/* Image + Value Section */}
                <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
                    <ScrollInView direction="left" delay={0.4}>
                        <img
                            src={caregiverClientMatch}
                            alt="Caregiver Matching"
                            className="rounded-lg w-full shadow-lg"/>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.6}>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                                Smart Matching for Meaningful Connections
                            </h2>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                Intelligent algorithms identify the best caregiver for each shift — not just based on
                                availability, but a deeper understanding of skills, historical shifts, overtime balance, and
                                client preferences like pet compatibility or gender.
                            </p>
                            <p className="text-gray-700 text-lg mt-4">
                                This ensures a better experience for both caregivers and clients, increasing satisfaction and
                                long-term retention.
                            </p>
                        </div>
                    </ScrollInView>
                </div>

                {/* Feature Grid */}
                <ScrollInView direction="bottom" delay={0.7}>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                        <div className="flex items-start">
                            <PeopleAltIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Skill-Based Matching</h3>
                                <p className="text-gray-600">Match based on clinical experience, training, and certifications.</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <ScheduleIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Smart Availability</h3>
                                <p className="text-gray-600">Real-time calendar awareness and overtime protection.</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <PetsIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Client Preferences</h3>
                                <p className="text-gray-600">Respect allergies, pet concerns, gender, and communication styles.</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <ThumbUpAltIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Relationship Building</h3>
                                <p className="text-gray-600">Promote continuity and trust with familiar caregiver-client pairings.</p>
                            </div>
                        </div>
                    </div>
                </ScrollInView>

                {/* Algorithm Walkthrough */}
                <ScrollInView direction="bottom" delay={0.8}>
                    <div className="mb-20">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                            How Our Matching Algorithm Works
                        </h2>
                        <ol className="list-decimal pl-6 space-y-3 text-gray-700 text-lg">
                            <li>Analyze client profile including care plan, needs, and preferences</li>
                            <li>Scan caregiver database for matching skills and availability</li>
                            <li>Weigh previous shift history, overtime balance, and compatibility</li>
                            <li>Apply client-specific filters (e.g. pet-friendly, gender-specific)</li>
                            <li>Offer top matches to scheduler with ranked suggestions</li>
                        </ol>
                    </div>
                </ScrollInView>
            </div>
        </div>
    );
};

export default CaregiverMatchDetailsCompPage;
