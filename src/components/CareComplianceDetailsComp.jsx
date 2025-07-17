import React from 'react';
import { useNavigate } from 'react-router-dom';
import GpsFixedIcon from '@mui/icons-material/GpsFixed';
import NoteAltIcon from '@mui/icons-material/NoteAlt';
import RuleIcon from '@mui/icons-material/Rule';
import ChecklistIcon from '@mui/icons-material/Checklist';
import ScrollInView from '../components/ScrollView';
import complianceImage from '../assets/compliance.jpg';

const CareComplianceDetailsComp = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 overflow-hidden">
            <div className="max-w-7xl mx-auto p-6 md:p-16">

                {/* Header */}
                <ScrollInView direction="bottom" delay={0.1}>
                    <div className="text-center mb-16">
                        <h2 className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
                            Care Compliance & Mobility
                        </h2>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2 leading-tight">
                            A More Efficient and Compliant Care Process
                        </h1>
                        <p className="text-gray-600 mt-6 text-lg md:text-xl max-w-3xl mx-auto">
                            Ensure caregivers are fully informed, guided, and compliant from the moment a visit starts.
                            ClickInCare simplifies care delivery and EVV adherence all from one app.
                        </p>
                    </div>
                </ScrollInView>

                {/* Image + Description */}
                <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
                    <ScrollInView direction="left" delay={0.2}>
                        <img
                            src={complianceImage}
                            alt="Care Compliance Software"
                            className="rounded-lg w-full shadow-lg"/>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.3}>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                                Everything Caregivers Need In One App
                            </h2>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                ClickInCare gives your caregivers the tools and details needed for confident, informed
                                client visits including GPS location, personalized care plans, and visit-specific documentation,
                                all while staying compliant with your state’s EVV regulations.
                            </p>
                            <p className="text-gray-700 text-lg mt-4">
                                Reduce missed steps, improve client safety, and maintain audit-ready logs.
                            </p>
                        </div>
                    </ScrollInView>
                </div>

                {/* Feature Highlights */}
                <ScrollInView direction="bottom" delay={0.4}>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                        <div className="flex items-start">
                            <GpsFixedIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">GPS & EVV Verification</h3>
                                <p className="text-gray-600">
                                    Location-based clock-ins with GPS and electronic visit verification (EVV) built in.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <NoteAltIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">Client Notes & Preferences</h3>
                                <p className="text-gray-600">
                                    Caregivers access critical notes, allergy alerts, and service preferences instantly.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <ChecklistIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">ADLs & Care Plans</h3>
                                <p className="text-gray-600">
                                    Step-by-step guidance for completing Activities of Daily Living and care documentation.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <RuleIcon className="text-blue-600 mr-4 mt-1" fontSize="large" />
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">State EVV Compliance</h3>
                                <p className="text-gray-600">
                                    Stay compliant with your region’s EVV requirements effortlessly with automatic logging.
                                </p>
                            </div>
                        </div>
                    </div>
                </ScrollInView>

                {/* Workflow */}
                <ScrollInView direction="bottom" delay={0.5}>
                    <div className="mb-20">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                            From Clock-In to Care Plan Seamless & Secure
                        </h2>
                        <ol className="list-decimal pl-6 space-y-3 text-gray-700 text-lg">
                            <li>Caregiver receives visit notification and opens app</li>
                            <li>App verifies GPS and clock-in time (EVV)</li>
                            <li>Visit details, notes, ADLs, and care plan are displayed</li>
                            <li>Caregiver documents tasks and adds visit notes</li>
                            <li>Clock-out completes the EVV submission automatically</li>
                        </ol>
                    </div>
                </ScrollInView>
            </div>
        </div>
    );
};

export default CareComplianceDetailsComp;
