import ScrollInView from './ScrollView';
import blogImg from '../assets/blog.jpg';
import { Link } from 'react-router-dom';

const resources = [
    {
        title: "Utilizing Predictive Analytics to Reduce Hospital Readmissions",
        type: "Blog",
        image: blogImg,
        excerpt: "Discover how AxisCare uses predictive analytics to reduce hospital readmissions by identifying high-risk clients and improving care transitions for home care agencies.",
        date: "June 20, 2025",
    },
    {
        title: "Recommended Caregivers",
        type: "Product Tours",
        image: blogImg,
        excerpt: "Experience the ease of AxisCare scheduling with our recommended caregiver feature.",
        date: "June 15, 2025",
    },
    {
        title: "The Top 3 Time Wasters in Home Care (& How to Automate Them Away)",
        type: "On-Demand Webinars",
        image: blogImg,
        excerpt: "Learn how a branded mobile app for your agency can eliminate operational chaos and improve caregiver operations through a mobile-first strategy.",
        date: "May 2, 2025",
    },
    {
        title: "The Importance of Person-Centered Plans for IDD",
        type: "Tip Sheets",
        image: blogImg,
        excerpt: "Discover the importance of person-centered plans for IDD and frameworks tailored to support autonomy and individual needs.",
        date: "April 18, 2025",
    },
    {
        title: "Agency Sees Substantial Financial Benefits With WOTC Integration",
        type: "Case Studies",
        image: blogImg,
        excerpt: "Through AxisCare’s integration with Rockerbox for WOTC, A First Name Basis streamlined tax credit applications, increased financial benefits, and removed admin burden.",
        date: "March 10, 2025",
    },
    {
        title: "How Scheduling Can Impact Caregiver Turnover",
        type: "Blog",
        image: blogImg,
        excerpt: "Discover how effective scheduling can improve caregiver turnover, boost satisfaction, and improve retention in home care agencies.",
        date: "February 28, 2025",
    },
    {
        title: "Payroll Management Product Tour",
        type: "Product Tours",
        image: blogImg,
        excerpt: "Experience flexible payroll with custom rates and simplified pay management using AxisCare's payroll system.",
        date: "February 15, 2025",
    },
    {
        title: "Solving the Caregiver Crisis Through Training & Recognition",
        type: "Blog",
        image: blogImg,
        excerpt: "The caregiver crisis is real—discover how training, recognition, and advanced scheduling are helping agencies improve staff engagement.",
        date: "January 29, 2025",
    },
    {
        title: "5 Ways to Improve Scheduling for Your Home Care Agency",
        type: "Tip Sheets",
        image: blogImg,
        excerpt: "Boost efficiency, caregiver satisfaction, and client outcomes with these 5 expert scheduling strategies.",
        date: "January 10, 2025",
    },
    {
        title: "Build Your Team, Scale Your Business",
        type: "On-Demand Webinars",
        image: blogImg,
        excerpt: "Learn to scale your home care agency with leadership strategies and the Predictive Index Assessment.",
        date: "December 19, 2024",
    },
    {
        title: "AxisCare + Cypress HomeCare: Driving Innovation",
        type: "Case Studies",
        image: blogImg,
        excerpt: "Discover how Cypress HomeCare uses AxisCare to provide exceptional care while growing their business.",
        date: "December 1, 2024",
    },
    {
        title: "Top 10 Solutions to Scheduler Frustrations in Home Care",
        type: "Blog",
        image: blogImg,
        excerpt: "Unpack the top 10 strategies that reduce scheduling challenges and improve operations.",
        date: "November 20, 2024",
    },
    {
        title: "The GUIDE Model Explained",
        type: "On-Demand Webinars",
        image: blogImg,
        excerpt: "Explore a transformative dementia care model supporting families with education, respite, and care coordination.",
        date: "October 30, 2024",
    },
    {
        title: "Report Customization for Data-Driven Operations",
        type: "Product Tours",
        image: blogImg,
        excerpt: "Generate actionable insights with custom reports that drive smarter decisions and improve compliance.",
        date: "October 10, 2024",
    },
    {
        title: "Top Growth Opportunities for Home Health Care in 2025",
        type: "Blog",
        image: blogImg,
        excerpt: "Discover the top opportunities in home health care for 2025—from tech adoption to compliance strategies.",
        date: "September 25, 2024",
    },
    {
        title: "How to Attract & Hire Top Talent Faster",
        type: "On-Demand Webinars",
        image: blogImg,
        excerpt: "Join experts to explore caregiver recruitment best practices and tech integrations that speed up hiring.",
        date: "August 30, 2024",
    },
    {
        title: "How EHR Systems Can Impact Home Care Agencies",
        type: "Blog",
        image: blogImg,
        excerpt: "Streamline your agency's workflow with an EHR system designed for compliance, scheduling, and communication.",
        date: "August 5, 2024",
    },
    {
        title: "5 Methods to Improve Your Home Care Business's ROI",
        type: "Blog",
        image: blogImg,
        excerpt: "Maximize ROI with expert operational strategies that enhance efficiency and stakeholder engagement.",
        date: "July 15, 2024",
    },
    {
        title: "Mobile App Reporting Tour",
        type: "Product Tours",
        image: blogImg,
        excerpt: "Manage real-time caregiver issues with iOS-compatible mobile app reporting and location approval tools.",
        date: "June 28, 2024",
    },
    {
        title: "How to Create a Caregiver Mentor Program",
        type: "Tip Sheets",
        image: blogImg,
        excerpt: "Learn how a mentor program can reduce turnover and improve team cohesion in your home care agency.",
        date: "June 10, 2024",
    }
];


const ResourcesGrids = () => {
    return (
        <section className="bg-gray-100 py-16 px-12 overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <ScrollInView direction="top" delay={0.1}>
                    <div className="text-center mb-10">
                        <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2">
                            Explore Our Resources
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Insights, Tools & Stories for Home Care Leaders
                        </h2>
                    </div>
                </ScrollInView>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {resources.map((item, i) => (
                        <ScrollInView key={i} direction='bottom' delay={i * 0.4}>
                            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition flex flex-col h-full">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-48 w-full object-cover"
                                />
                                {/* Resource Type Label */}
                                <div className="bg-blue-900 text-white text-xs uppercase font-semibold px-3 py-1 absolute mt-3 ml-3 rounded shadow-md z-10">
                                    {item.type}
                                </div>

                                <div className="p-6 flex flex-col flex-grow">
                                    <p className="text-sm text-gray-500">{item.date}</p>
                                    <h3 className="text-xl font-semibold text-gray-900 mt-2 mb-3">
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-4">{item.excerpt}</p>
                                    <Link 
                                        to="/blogs"
                                        className="text-blue-600 font-medium hover:underline mt-auto">
                                        Read More →
                                    </Link>
                                </div>
                            </div>
                        </ScrollInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ResourcesGrids;
