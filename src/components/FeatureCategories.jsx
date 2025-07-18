import React, { useState } from "react";
import { Link } from "react-router-dom";
import operation from "../assets/operationfeatures.jpg";
import caregiver from "../assets/caregiverfeatures.jpg";
import analytic from "../assets/analyticfeatures.jpg";
import ScrollInView from "./ScrollView";
import ControlPointIcon from '@mui/icons-material/ControlPoint';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';

import DeveloperModeIcon from '@mui/icons-material/DeveloperMode';
import AirlineSeatReclineNormalIcon from '@mui/icons-material/AirlineSeatReclineNormal';
import AssessmentIcon from '@mui/icons-material/Assessment';

const categories = [
    {
        title: "Operations",
        desc: "Streamline administrative workflows with powerful tools for billing, scheduling, and payment processing. Improve efficiency across your agency's core operations.",
        id: 'operations',
        image: operation,
        icon: <DeveloperModeIcon className="text-white" fontSize="large" />,
        links: [
            { name: "Admin Mobile App", route: "/admin-app" },
            { name: "Billing", route: "/billing" },
            { name: "Payment Processing", route: "/payment" },
            { name: "Scheduling", route: "/scheduling" },
        ],
    },
    {
        title: "Caregiver & Client Tools",
        desc: "Empower caregivers and enhance client experiences with mobile tools, satisfaction surveys, secure portals, and visit verification technologies.",
        id: 'caregiver',
        image: caregiver,
        icon: <AirlineSeatReclineNormalIcon className="text-white" fontSize="large" />,
        links: [
            { name: "Caregiver Mobile App", route: "/caregiver-app" },
            { name: "Caregiver Satisfaction Survey", route: "/caregiver-survey" },
            { name: "Client + Family Portals", route: "/client-family" },
            { name: "Electronic Visit Verification", route: "/evv" },
            { name: "Hospitalizations", route: "/hospitalization" },
            { name: "Medication Reminders", route: "/medical" },
        ],
    },
    {
        title: "Analytics & Customization",
        desc: "Make smarter decisions with real-time business insights and tailored reporting tools. Customize forms and communication features to fit your unique agency needs.",
        id: 'analytics',
        image: analytic,
        icon: <AssessmentIcon className="text-white" fontSize="large" />,
        links: [
            { name: "Business Intelligence", route: "/business-intelligence" },
            { name: "Custom Forms", route: "/custom-forms" },
            { name: "Custom Reporting", route: "/custom-reporting" },
            { name: "Marketing", route: "/marketing" },
            { name: "Visit Insights", route: "/visits" },
            { name: "Two-Way Chat", route: "/chart" },
        ],
    },
];

const FeatureCategories = () => {
    const [expanded, setExpanded] = useState({});

    const toggleExpand = (index) => {
        setExpanded((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    return (
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 py-6 px-5 gap-12 items-start overflow-hidden">
            {categories.map((cat, index) => {
                const isOpen = expanded[index];
                return (
                    <ScrollInView key={index}  duration={(index + 1) * 0.5} direction="bottom" distance={50}>
                        <div className="bg-white rounded border border-gray-300 overflow-hidden shadow hover:shadow-md transition" id={cat.id}>
                            <div className="w-full h-65 relative">
                                <img src={cat.image} alt={cat.title} className="w-full h-65 object-cover" />
                                <div className="absolute flex items-center justify-center gap-4 flex-col p-5 text-white top-0 left-0 w-full h-full bg-[linear-gradient(to_bottom_right,#5519C480,#140536FF)]">
                                    <span className="font-bold text-[22px]">{cat.title}</span>
                                    <div>
                                        {cat.icon}
                                    </div>
                                    <span className="text-center">{cat.desc}</span>
                                </div>
                            </div>
                            
                            <div className="p-4">
                                <button
                                    onClick={() => toggleExpand(index)}
                                    className={`w-full flex justify-between items-center px-4 py-3 border border-gray-300 rounded text-left font-semibold text-white hover:bg-blue-900-100 transition ${isOpen ? "bg-blue-500" : "bg-blue-700"}`}>
                                    <span>View all features</span>
                                    <span className="text-xl font-bold">{isOpen ? <RemoveCircleOutlineIcon/> : <ControlPointIcon/>}</span>
                                </button>

                                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                                    <ul className="space-y-2 mt-2">
                                        {cat.links.map((link, i) => (
                                            <li key={i}>
                                                <Link to={link.route} className="text-sm text-gray-700 hover:text-blue-600 block">
                                                    • {link.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </ScrollInView>
                );
            })}
        </div>
    );
};

export default FeatureCategories;
