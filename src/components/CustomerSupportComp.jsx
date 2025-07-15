import React from 'react';
import { Link } from 'react-router-dom';
import ScrollInView from './ScrollView';
import topic from '../assets/blog.jpg';

const helpTopics = [
    {
        id: 1,
        title: "Scheduling Visits",
        excerpt: "Set up caregiver shifts, recurring appointments, and client visits using ClockInCare's scheduling features.",
        image: topic,
        date: "Updated: July 2025",
        direction: "up"
    },
    {
        id: 2,
        title: "Client Management",
        excerpt: "Manage client details, care plans, and communication preferences efficiently.",
        image: topic,
        date: "Updated: July 2025",
        direction: "left"
    },
    {
        id: 3,
        title: "Clock-In Issues",
        excerpt: "Troubleshoot problems with mobile clock-ins, location tracking, and device settings.",
        image: topic,
        date: "Updated: July 2025",
        direction: "right"
    },
    {
        id: 4,
        title: "Billing Questions",
        excerpt: "Get answers about invoicing, payment methods, and insurance billing support.",
        image: topic,
        date: "Updated: July 2025",
        direction: "up"
    },
    {
        id: 5,
        title: "Data Privacy",
        excerpt: "Understand how ClockInCare protects personal health information (PHI) and complies with HIPAA.",
        image: topic,
        date: "Updated: July 2025",
        direction: "left"
    },
    {
        id: 6,
        title: "Integrations",
        excerpt: "Learn how to integrate ClockInCare with calendars, payroll, or third-party tools.",
        image: topic,
        date: "Updated: July 2025",
        direction: "right"
    }
];

const CustomerSupportComp = () => {
    return (
        <div className="bg-gray-50 text-gray-800">
            {/* Help Topics */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <h2 className="text-3xl font-semibold mb-10 text-gray-800">Popular Help Topics</h2>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {helpTopics.map((post, i) => (
                        <ScrollInView key={post.id} direction={post.direction} delay={0.1 + i * 0.1}>
                            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition flex flex-col h-full">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="h-52 w-full object-cover"/>
                                <div className="p-6 flex flex-col flex-1">
                                    <p className="text-sm text-gray-500 mb-1">{post.date}</p>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4 flex-1">
                                        {post.excerpt}
                                    </p>
                                    <Link
                                        to={`/blogs/${post.id}`}
                                        className="text-blue-600 font-medium hover:underline mt-auto">
                                        Read More →
                                    </Link>
                                </div>
                            </div>
                        </ScrollInView>
                    ))}
                </div>
            </section>

            {/* Support Form */}
            <section className="bg-white py-16 px-6 max-w-7xl mx-auto">
                <h2 className="text-3xl font-semibold mb-8 text-center">Submit a Support Request</h2>
                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">Full Name</label>
                        <input
                            type="text"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Jane Doe"
                            required/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Email Address</label>
                        <input
                            type="email"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="youremail@example.com"
                            required/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Issue Description</label>
                        <textarea
                            rows={5}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Describe the problem you’re facing..."
                            required></textarea>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Upload Screenshots or Documents</label>
                        <input
                            type="file"
                            multiple
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-600 file:text-white file:cursor-pointer hover:file:bg-blue-700"/>
                    </div>
                    <div className="text-center">
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
                            Submit Request
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
};

export default CustomerSupportComp;
