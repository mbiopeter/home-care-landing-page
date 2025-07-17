import React from 'react';
import {
    Phone as PhoneIcon,
    Email as EmailIcon,
    LocationOn as LocationIcon,
    Facebook,
    Twitter,
    Instagram,
    LinkedIn,
    YouTube,
    Search as SearchIcon,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import footerLogo from '../assets/Clockincare.png';
import aicpa from '../assets/Clockincare.png';
import ScrollInView from '../components/ScrollView';

const footerLinks = {
    Features: {
        'Team Management': [
            { label: 'Dashboard Overview', path: '/features' },
            { label: 'Mobile Clock-Ins', path: '/caregiver-app' },
            { label: 'Staff Feedback', path: '/caregiver-survey' },
            { label: 'Custom Task Forms', path: '/custom-forms' },
            { label: 'Performance Reports', path: '/custom-reporting' },
            { label: 'Visit Verification (EVV)', path: '/evv' },
        ],
        'Client Support': [
            { label: 'Family App', path: '/client-family' },
            { label: 'Feedback Forms', path: '/caregiver-survey' },
            { label: 'Health Reports', path: '/medical' },
            { label: 'Incident Tracking', path: '/hospitalization' },
            { label: 'Medication Reminders', path: '/medical' },
            { label: 'Shift Scheduling', path: '/scheduling' },
            { label: 'Visit Notes', path: '/visits' },
        ],
    },
    Resources: [
        { label: 'Blog', path: '/blogs' },
        { label: 'Caregiver Hub', path: '/caregiver-details' },
        { label: 'Customer Stories', path: '/customer-support' },
        { label: 'EVV Compliance Map', path: '/evv' },
        { label: 'Glossary of Terms', path: '/resources' },
        { label: 'Software Comparisons', path: '/customer-support/Software-release' },
        { label: 'Home Health Tech Guide', path: '/resources' },
    ],
    Company: [
        { label: 'About ClockInCare', path: '/company' },
        { label: 'Join Our Team', path: '/company' },
        { label: 'Get in Touch', path: '/demo' },
        { label: 'Media & Newsroom', path: '/company' },
        { label: 'Privacy Statement', path: '/company' },
        { label: 'Security Commitments', path: '/company' },
        { label: 'Terms of Use', path: '/company' },
    ],
    Pricing: [
        { label: 'Pricing Overview', path: '/pricing' }
    ]
};

const Footer = () => {
    return (
        <footer className="bg-[#0C223F] text-white px-5 lg:px-20 py-10 md:px-16 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                {/* Contact & Search */}
                <ScrollInView direction="left" distance={200}>
                    <div className="space-y-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search"
                                className="w-full pl-4 pr-10 py-2 rounded-full bg-white/10 text-white outline-none"
                            />
                            <SearchIcon className="absolute right-3 top-2 text-white/70" />
                        </div>
                        <div className="space-y-1 text-sm">
                            <p className="flex items-center gap-2"><PhoneIcon fontSize="small" /> (888) 999-1212</p>
                            <p className="flex items-start gap-2"><EmailIcon fontSize="small" /> <span><strong>Sales:</strong> hello@clockincare.com</span></p>
                            <p className="flex items-start gap-2"><EmailIcon fontSize="small" /> <span><strong>Support:</strong> support@clockincare.com</span></p>
                            <p className="flex items-start gap-2"><LocationIcon fontSize="small" /> 420 Care Drive, Suite 101, Austin, TX 73301</p>
                        </div>
                        <img src={aicpa} alt="Verification" className="h-16 mt-2" />
                    </div>
                </ScrollInView>

                {/* Features */}
                <ScrollInView direction="top" distance={200} delay={0.2}>
                    <div className="text-sm space-y-4">
                        {Object.entries(footerLinks.Features).map(([section, items], idx) => (
                            <div key={section}>
                                <h3 className={`font-semibold mb-2 ${idx % 2 === 0 ? 'text-[#FF6B6B]' : 'text-[#FFD93D]'}`}>
                                    {section}
                                </h3>
                                <ul className="space-y-1">
                                    {items.map(({ label, path }) => (
                                        <li key={label}>
                                            <Link to={path} className="hover:underline cursor-pointer block">
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </ScrollInView>

                {/* Resources */}
                <ScrollInView direction="bottom" distance={100} delay={0.3}>
                    <div className="text-sm">
                        <h3 className="font-semibold text-[#6BCB77] mb-2">Resources</h3>
                        <ul className="space-y-1">
                            {footerLinks.Resources.map(({ label, path }) => (
                                <li key={label}>
                                    <Link to={path} className="hover:underline cursor-pointer block">
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </ScrollInView>

                {/* Company + Pricing */}
                <ScrollInView direction="right" distance={200} delay={0.4}>
                    <div className="text-sm">
                        <h3 className="font-semibold text-[#4D96FF] mb-2">Company</h3>
                        <ul className="space-y-1 mb-4">
                            {footerLinks.Company.map(({ label, path }) => (
                                <li key={label}>
                                    <Link to={path} className="hover:underline cursor-pointer block">
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <h3 className="font-semibold text-[#FF9F1C] mb-1">Pricing</h3>
                        <ul className="space-y-1">
                            {footerLinks.Pricing.map(({ label, path }) => (
                                <li key={label}>
                                    <Link to={path} className="hover:underline cursor-pointer block text-xs">
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </ScrollInView>
            </div>

            {/* Bottom Row */}
            <div className="border-t border-white/20 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-sm">
                <p>© 2025 ClockInCare. All Rights Reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <Facebook className="cursor-pointer hover:text-[#4267B2]" />
                    <Twitter className="cursor-pointer hover:text-[#1DA1F2]" />
                    <Instagram className="cursor-pointer hover:text-[#E1306C]" />
                    <LinkedIn className="cursor-pointer hover:text-[#0A66C2]" />
                    <YouTube className="cursor-pointer hover:text-[#FF0000]" />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
