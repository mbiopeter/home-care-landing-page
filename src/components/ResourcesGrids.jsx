import ScrollInView from './ScrollView';
import { MenuBook, Description, VideoLibrary } from '@mui/icons-material';

const resources = [
    {
        title: 'Getting Started Guide',
        description: 'Learn how to set up and onboard your team with ClockInCare in just a few steps.',
        icon: <MenuBook className="text-blue-600" />,
        type: 'Guide',
        link: '/resources/getting-started',
    },
    {
        title: 'ClockInCare Feature Overview',
        description: 'Understand key features like real-time tracking, reporting, and caregiver scheduling.',
        icon: <Description className="text-green-600" />,
        type: 'Documentation',
        link: '/resources/features',
    },
    {
        title: 'Video Tutorial: Scheduling',
        description: 'Watch a walkthrough of how to schedule caregivers and manage shifts efficiently.',
        icon: <VideoLibrary className="text-red-600" />,
        type: 'Video',
        link: '/resources/scheduling-video',
    },
    {
        title: 'Security & Compliance',
        description: 'Learn how we help your agency stay HIPAA compliant and secure.',
        icon: <Description className="text-purple-600" />,
        type: 'Whitepaper',
        link: '/resources/security-compliance',
    },
    {
        title: 'Case Study: HopeBridge Care',
        description: 'See how one agency streamlined operations using ClockInCare.',
        icon: <MenuBook className="text-yellow-600" />,
        type: 'Case Study',
        link: '/resources/case-study-hopebridge',
    },
];

const ResourcesGrids = () => {
    return (
        <section className="bg-white overflow-x-hidden py-20 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <ScrollInView direction="top" delay={0.1}>
                <div className="text-center mb-12">
                    <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2">
                        Resources
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Learn and Explore
                    </h2>
                    <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                        Browse guides, tutorials, and case studies to get the most out of ClockInCare.
                    </p>
                </div>
                </ScrollInView>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {resources.map((res, i) => (
                        <ScrollInView key={res.link} direction="bottom" delay={0.2 + i * 0.1}>
                        <a
                            href={res.link}
                            className="block bg-gray-50 hover:bg-white shadow-md hover:shadow-lg transition rounded-xl p-6 h-full border border-transparent hover:border-gray-200">
                            <div className="flex items-center mb-4">
                                <div className="bg-gray-100 p-3 rounded-full mr-4">
                                    {res.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800">{res.title}</h3>
                                    <p className="text-sm text-gray-500">{res.type}</p>
                                </div>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed">{res.description}</p>
                        </a>
                    </ScrollInView>
                ))}
                </div>
            </div>
        </section>
    );
};

export default ResourcesGrids;
