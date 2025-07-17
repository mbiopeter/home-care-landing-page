import React, { useState } from "react";
import { Link } from "react-router-dom";
import operation from "../assets/operationfeatures.jpg";
import caregiver from "../assets/caregiverfeatures.jpg";
import analytic from "../assets/analyticfeatures.jpg";
import ScrollInView from "./ScrollView";

const categories = [
    {
        title: "Operations",
        id:'operations',
        image: operation,
        links: [
            { name: "Admin Mobile App", route: "/admin-app" },
            { name: "Billing", route: "/billing" },
            { name: "Payment Processing", route: "/payment" },
            { name: "Scheduling", route: "/scheduling" },
        ],
    },
    {
        title: "Caregiver & Client Tools",
        id:'caregiver',
        image: caregiver,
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
        id:'analytics',
        image: analytic,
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
                            <img src={cat.image} alt={cat.title} className="w-full h-48 object-cover" />
                            <div className="p-4">
                                <button
                                    onClick={() => toggleExpand(index)}
                                    className={`w-full flex justify-between items-center px-4 py-3 border border-gray-300 rounded text-left font-semibold text-white hover:bg-blue-900-100 transition ${isOpen ? "bg-blue-500" : "bg-blue-700"}`}>
                                    <span>{cat.title}</span>
                                    <span className="text-xl font-bold">{isOpen ? "-" : "+"}</span>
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
