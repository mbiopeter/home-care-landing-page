import React from "react";
import { Link } from "react-router-dom";
import ScrollInView from "./ScrollView";

import blogImg from '../assets/blog.jpg';

const pressReleases = [
    {
        title: "ClockInCare Launches Revolutionary Caregiver Communication Platform",
        date: "July 15, 2025",
        image: blogImg,
        excerpt: "ClockInCare unveils its real-time messaging and shift reporting tools, helping agencies boost caregiver collaboration and reduce phone call volume.",
    },
    {
        title: "New AI-Powered Scheduling Module Improves Home Care Efficiency",
        date: "June 30, 2025",
        image: blogImg,
        excerpt: "The latest ClockInCare AI scheduler optimizes shift matching and availability, helping reduce gaps in care and overtime costs by over 20%.",
    },
    {
        title: "ClockInCare Expands EVV Compliance Features Nationwide",
        date: "May 10, 2025",
        image: blogImg,
        excerpt: "Now supporting all 50 states, ClockInCare makes Electronic Visit Verification (EVV) compliance seamless with integrated GPS and voice check-ins.",
    },
    {
        title: "ClockInCare Recognized as Top Innovator in Home Care Tech Awards",
        date: "April 18, 2025",
        image: blogImg,
        excerpt: "ClockInCare was named 'Best in Innovation' for its intuitive mobile caregiver tools and HIPAA-compliant communication platform.",
    },
    {
        title: "Seamless Family Portal Gives Loved Ones Real-Time Care Visibility",
        date: "March 12, 2025",
        image: blogImg,
        excerpt: "Families can now log in to ClockInCare’s secure portal to monitor daily care notes, visit history, and medication reminders — all in one place.",
    },
    {
        title: "ClockInCare Adds Multilingual Support to Enhance Caregiver Access",
        date: "February 25, 2025",
        image: blogImg,
        excerpt: "To better serve a diverse workforce, ClockInCare’s platform now supports 8 languages including Spanish, Mandarin, Tagalog, and Vietnamese.",
    },
];

const PressReleasesComp = () => {
    return (
        <section className="max-w-7xl mx-auto px-5 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pressReleases.map((press, index) => (
                <ScrollInView key={index} duration={(index + 1) * 0.4} direction="bottom" distance={50}>
                    <div className="bg-white rounded-lg shadow border border-gray-200 overflow-hidden transition hover:shadow-lg">
                        <img src={press.image} alt={press.title} className="w-full h-48 object-cover" />
                        <div className="p-5">
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">{press.title}</h3>
                            <p className="text-sm text-gray-500 mb-2">{press.date}</p>
                            <p className="text-sm text-gray-700 mb-4">{press.excerpt}</p>
                        </div>
                    </div>
                </ScrollInView>
            ))}
        </section>
    );
};

export default PressReleasesComp;
