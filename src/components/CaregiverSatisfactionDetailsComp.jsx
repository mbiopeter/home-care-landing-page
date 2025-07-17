import React from 'react';
import { useNavigate } from 'react-router-dom';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import AssessmentIcon from '@mui/icons-material/Assessment';
import FeedbackIcon from '@mui/icons-material/Feedback';
import ScrollInView from '../components/ScrollView';
import caregiverFeedbackImg from '../assets/caregiverSurvey.jpg';

const CaregiverSatisfactionDetailsComp = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto p-6 md:p-16">

                {/* Page Header */}
                <ScrollInView direction="bottom" delay={0.1}>
                    <div className="text-center mb-16">
                        <h2 className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
                            Workforce Engagement
                        </h2>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2 leading-tight">
                            Increased Caregiver Job Satisfaction
                        </h1>
                        <p className="text-gray-600 mt-6 text-lg md:text-xl max-w-3xl mx-auto">
                            Boost retention by actively listening to your caregivers. ClickInCare’s mobile app
                            empowers real-time staff feedback through custom, targeted questions.
                        </p>
                    </div>
                </ScrollInView>

                {/* Image + Description */}
                <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
                    <ScrollInView direction="left" delay={0.2}>
                        <img
                            src={caregiverFeedbackImg}
                            alt="Caregiver Feedback"
                            className="rounded-lg w-full shadow-lg"
                        />
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.3}>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                                Empower Your Team with Their Voice
                            </h2>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                Deliver timely, relevant questions directly to caregivers through push notifications.
                                Their responses feed into your dashboard, giving you actionable insights into morale,
                                stress, and satisfaction levels in real time.
                            </p>
                            <p className="text-gray-700 text-lg mt-4">
                                Identify challenges before they become issues. Show caregivers that their voice matters,
                                and build a culture of trust and transparency.
                            </p>
                        </div>
                    </ScrollInView>
                </div>

                {/* Feature Highlights */}
                <ScrollInView direction="bottom" delay={0.4}>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                        <div className="flex items-start">
                            <NotificationsActiveIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Push Notifications</h3>
                                <p className="text-gray-600">Send quick, scheduled or triggered satisfaction surveys to caregivers' phones.</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <FeedbackIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Custom Questions</h3>
                                <p className="text-gray-600">Ask exactly what you want from general wellness to role-specific concerns.</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <AssessmentIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Real-Time Insights</h3>
                                <p className="text-gray-600">Responses sync instantly with your dashboard for up-to-date visibility.</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <SentimentSatisfiedAltIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Increased Retention</h3>
                                <p className="text-gray-600">Happy caregivers stay longer. Prove you’re listening and reduce churn.</p>
                            </div>
                        </div>
                    </div>
                </ScrollInView>

                {/* Strategy Walkthrough */}
                <ScrollInView direction="bottom" delay={0.5}>
                    <div className="mb-20">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                            How It Works
                        </h2>
                        <ol className="list-decimal pl-6 space-y-3 text-gray-700 text-lg">
                            <li>Admin creates a short survey from the dashboard</li>
                            <li>Survey is sent automatically via push notification</li>
                            <li>Caregiver responds directly in the mobile app</li>
                            <li>Dashboard aggregates responses in real time</li>
                            <li>Managers receive alerts on negative trends or patterns</li>
                        </ol>
                    </div>
                </ScrollInView>

            </div>
        </div>
    );
};

export default CaregiverSatisfactionDetailsComp;
