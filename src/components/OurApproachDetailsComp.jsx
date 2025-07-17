import React from 'react';
import { useNavigate } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import InsightsIcon from '@mui/icons-material/Insights';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';

import ourApproachImage from '../assets/ourApproach.jpg';
import caregiverSupportImg from '../assets/compliance.jpg';
import analyticsImg from '../assets/executive.jpg';

const OurApproachDetailsComp = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen overflow-hidden bg-gradient-to-b from-blue-50 via-white to-blue-100 py-16 px-6">
            <div className="max-w-7xl mx-auto space-y-24">

                {/* Heading */}
                <section className="text-center max-w-3xl mx-auto">
                    <h2 className="text-blue-600 text-sm font-semibold uppercase tracking-widest">Our Approach</h2>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">
                        Empathy Driven. Tech Enabled.
                    </h1>
                    <p className="text-lg text-gray-600 mt-6 leading-relaxed">
                        At ClockInCare, we blend the human touch with intelligent tools to empower caregivers, delight clients,
                        and simplify operations for home care agencies. Technology should never replace compassion it should support it.
                    </p>
                </section>

                {/* Hero Image */}
                <section>
                    <img
                        src={ourApproachImage}
                        alt="Caregiver helping patient"
                        className="w-full max-h-[500px] object-cover rounded-2xl shadow-lg"/>
                </section>

                {/* Narrative Cards */}
                <section className="space-y-16">
                    {[
                        {
                            icon: <FavoriteIcon fontSize="large" className="text-red-500" />,
                            title: 'Human-Centered Design',
                            text: 'Our platform is shaped by real caregiver feedback and built to match their natural workflows. From intuitive mobile interfaces to simplified shift confirmations, every touchpoint prioritizes user comfort and efficiency because care begins with caregivers feeling supported.'
                        },
                        {
                            icon: <AutoAwesomeIcon fontSize="large" className="text-yellow-500" />,
                            title: 'Automation Without Compromise',
                            text: 'We automate what matters not the human connection. Automated schedule generation, smart reminders, and EVV compliance tracking reduce paperwork, prevent errors, and give staff time to focus on meaningful care.'
                        },
                        {
                            icon: <InsightsIcon fontSize="large" className="text-green-500" />,
                            title: 'Insights That Improve Outcomes',
                            text: 'Real-time dashboards reveal trends in client visits, missed shifts, caregiver satisfaction, and more. Agencies use these insights to make proactive staffing decisions, reduce turnover, and elevate the quality of care over time.'
                        },
                        {
                            icon: <SupportAgentIcon fontSize="large" className="text-blue-500" />,
                            title: 'Support Tailored for Care Teams',
                            text: 'From onboarding to scaling, our team delivers personalized support tailored to your agency’s needs. We offer hands-on training, dedicated account managers, and a real human on the other side of the phone.'
                        },
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 transition">
                            <div className="flex items-center mb-4 space-x-3">
                                {item.icon}
                                <h3 className="text-2xl font-semibold text-gray-800">{item.title}</h3>
                            </div>
                            <p className="text-gray-700 leading-relaxed">{item.text}</p>
                        </div>
                    ))}
                </section>

                {/* Image with Text - Left Image */}
                <section className="flex flex-col md:flex-row items-center gap-10">
                    <img
                        src={caregiverSupportImg}
                        alt="Caregiver with client"
                        className="rounded-xl shadow-md w-full md:w-1/2 object-cover max-h-[420px]"/>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">
                            Designed for Real-World Caregiving
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Caregiving is demanding. That’s why we built a system that reduces burnout and boosts caregiver confidence.
                            Whether they’re clocking in via GPS, checking ADLs, or sending visit notes everything is accessible,
                            mobile-optimized, and stress-free.
                        </p>
                    </div>
                </section>

                {/* Image with Text - Right Image */}
                <section className="flex flex-col md:flex-row-reverse items-center gap-10">
                    <img
                        src={analyticsImg}
                        alt="Analytics dashboard"
                        className="rounded-xl shadow-md w-full md:w-1/2 object-cover max-h-[420px]"/>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">
                            Data-Driven, But Human-Focused
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Track KPIs like shift adherence, caregiver engagement, and client satisfaction then use the data to improve.
                            Our analytics tools don’t just monitor they empower your team to make compassionate, well-informed decisions.
                        </p>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default OurApproachDetailsComp;
