import React, { useState } from 'react';
import { Search } from '@mui/icons-material';
import blog from '../assets/blog.jpg';
import ScrollInView from './ScrollView'; // ✅ Import ScrollInView
import { Link } from 'react-router-dom';

const allWebinarsData = [
    // Webinar data unchanged...
    {
        title: "Mastering Virtual Collaboration with Zoom Workplace",
        date: "Jul 18, 8 PM GMT+3",
        tag: "Zoom Workplace",
        image: blog
    },
    {
        title: "Leveraging AI for Better Customer Service",
        date: "Jul 20, 7 PM GMT+3",
        tag: "Zoom Contact Center",
        image: blog
    },
    {
        title: "Healthcare Trends 2025: Telehealth & Zoom Integration",
        date: "Jul 25, 6 PM GMT+3",
        tag: "Healthcare",
        image: blog
    },
    {
        title: "Zoom Security Essentials: Stay Protected in 2024",
        date: "Jun 10, 8 PM GMT+3",
        tag: "Security",
        image: blog
    },
    {
        title: "Reimagining Education: Hybrid Learning with Zoom",
        date: "Jun 3, 6 PM GMT+3",
        tag: "Education",
        image: blog
    },
    {
        title: "Scaling Remote Teams: Best Practices from 2024",
        date: "May 22, 5 PM GMT+3",
        tag: "Remote Work",
        image: blog
    },
];

const WebinarsComp = () => {
    const [query, setQuery] = useState('');
    const [sortOption, setSortOption] = useState('Newest');

    const parseDate = (dateStr) => {
        const cleaned = dateStr.split(',')[0] + ' 2025';
        return new Date(cleaned);
    };

    const now = new Date();

    const sortedWebinars = [...allWebinarsData].sort((a, b) => {
        switch (sortOption) {
            case 'A-Z':
                return a.title.localeCompare(b.title);
            case 'Z-A':
                return b.title.localeCompare(a.title);
            case 'Oldest':
                return parseDate(a.date) - parseDate(b.date);
            case 'Newest':
            default:
                return parseDate(b.date) - parseDate(a.date);
        }
    });

    const filteredWebinars = sortedWebinars.filter((event) =>
        (event.title + event.date + event.tag).toLowerCase().includes(query.toLowerCase())
    );

    const upcoming = filteredWebinars.filter(event => parseDate(event.date) >= now);
    const past = filteredWebinars.filter(event => parseDate(event.date) < now);

    const renderCards = (events, isPast = false) =>
        events.map((event, index) => (
            <ScrollInView key={index} direction="bottom" delay={0.1 + index * 0.1}>
                <div className="bg-white rounded-xl overflow-hidden shadow-md max-w-md mx-auto md:mx-0 hover:-translate-y-5 transition-all duration-300">
                    <div className="relative">
                        <img src={event.image} alt="Webinar Preview" className="w-full h-56 object-cover" />
                        <div className="absolute top-2 left-0 bg-[#001f5b] text-white text-xs font-medium px-2 py-1 rounded-br-2xl rounded-tr-2xl">
                            {event.tag}
                        </div>
                        <div className="absolute border border-white flex items-center justify-center bottom-2 left-2 h-13 w-13 rounded-full text-xs text-white font-bold bg-blue-700 hover:bg-white transition-all duration-300 hover:text-blue-700 cursor-pointer">
                            Zoom
                        </div>
                    </div>
                    <div className="p-4">
                        <p className="text-[14px] text-gray-500 mb-1">Zoom Webinar Team | {event.date}</p>
                        <h3 className="font-semibold text-[16px] leading-tight mb-3">{event.title}</h3>
                        <Link to="/webiners/registration" className="text-[#ffffff] border cursor-pointer border-[#006cff] bg-blue-600 text-sm px-4 py-1.5 rounded-full hover:bg-white transition-all duration-300 hover:text-blue-700">
                            {isPast ? 'Watch Now' : 'Register'}
                        </Link>
                    </div>
                </div>
            </ScrollInView>
        ));

    return (
        <div className="text-gray-700 w-full font-sans">
            {/* Hero Section */}
            <section className="bg-[#e8eefc] md:pt-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
                <ScrollInView direction="left" delay={0.1}>
                    <div className="flex pt-20 md:pt-30 px-10 md:px-20 flex-col gap-5 mb-6 md:mb-0">
                        <div className="border border-green-400 bg-green-100 text-green-800 px-4 py-2 rounded-md text-[16px] mb-6">
                            We detect that you are visiting from Kenya. Would you be interested in viewing webinars from EMEA Webinars & Events?{" "}
                            <a href="#" className="text-blue-600 underline">Go to EMEA Webinars & Events</a>
                        </div>
                        <h2 className="text-3xl font-bold mb-4">Webinars & Events</h2>
                        <p className="text-gray-700 mb-6">
                            Check out our content library of live and on-demand Webinars to take a closer look at our products, features, industry trends and more!
                        </p>
                        <button className="bg-[#006cff] w-90 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700">
                            Get Started with Zoom: Live Product Demos
                        </button>
                    </div>
                </ScrollInView>

                {/* Featured Webinar */}
                <ScrollInView direction="right" delay={0.2}>
                    <div className='hidden  relative md:flex justify-end'>
                        <div className="bg-white absolute top-1/2 left-0 transform -translate-y-1/2 rounded-xl overflow-hidden shadow-md max-w-md mx-auto md:mx-0">
                            <div className="relative">
                                <img src={allWebinarsData[0].image} alt="Webinar Preview" className="w-full h-65 object-cover" />
                                <div className="absolute top-2 left-0 bg-[#001f5b] text-white text-xs font-medium px-2 py-1 rounded-br-2xl rounded-tr-2xl">
                                    {allWebinarsData[0].tag}
                                </div>
                                <div className="absolute border border-white flex items-center justify-center bottom-2 left-2 h-13 w-13 rounded-full text-xs text-white font-bold bg-blue-700 hover:bg-white transition-all duration-300 hover:text-blue-700 cursor-pointer">
                                    Zoom
                                </div>
                            </div>
                            <div className="p-4">
                                <p className="text-[14px] text-gray-500 mb-1">Zoom Webinar Team | {allWebinarsData[0].date}</p>
                                <h3 className="font-semibold text-[16px] leading-tight mb-3">{allWebinarsData[0].title}</h3>
                                <button className="text-[#ffffff] border cursor-pointer border-[#006cff] bg-blue-600 text-sm px-4 py-1.5 rounded-full hover:bg-white transition-all duration-300 hover:text-blue-700">
                                    Register
                                </button>
                            </div>
                        </div>
                        <div className='w-3/4 hidden md:block h-[80vh] bg-[#041536]'></div>
                    </div>
                </ScrollInView>
            </section>

            {/* Filters */}
            <section className="px-4 md:px-16 py-10 bg-white">
                <ScrollInView direction="bottom" delay={0.2}>
                    <div className="w-full mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                        <h2 className='text-gray-700 text-[30px] font-semibold'>Upcoming Events</h2>
                        <div className='flex flex-row items-center gap-5'>
                            <div className="flex items-center border border-gray-300 rounded px-4 py-2 w-full md:max-w-md">
                                <Search fontSize="small" className="text-gray-500 mr-2" />
                                <input
                                    type="text"
                                    placeholder="Search webinars..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    className="outline-none flex-1 text-sm bg-transparent"
                                />
                            </div>
                            <div>
                                <select
                                    value={sortOption}
                                    onChange={(e) => setSortOption(e.target.value)}
                                    className="border outline-blue-700 border-gray-300 rounded px-3 py-2 text-sm">
                                    <option value="Newest">Newest</option>
                                    <option value="Oldest">Oldest</option>
                                    <option value="A-Z">A-Z</option>
                                    <option value="Z-A">Z-A</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </ScrollInView>

                {/* Upcoming */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {renderCards(upcoming)}
                    {upcoming.length === 0 && (
                        <div className="text-center text-gray-500 col-span-full">No upcoming webinars found.</div>
                    )}
                </div>

                {/* Past */}
                <ScrollInView direction="bottom" delay={0.2}>
                    <h2 className='text-gray-700 text-[30px] font-semibold mb-6'>Past Events</h2>
                </ScrollInView>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {renderCards(past, true)}
                    {past.length === 0 && (
                        <div className="text-center text-gray-500 col-span-full">No past webinars found.</div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default WebinarsComp;
