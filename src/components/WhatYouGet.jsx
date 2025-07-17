import { Checklist, AccessTime, Group } from '@mui/icons-material';
import ScrollInView from './ScrollView';
import { Link } from 'react-router-dom';

const features = [
    {
        icon: <Checklist className="text-blue-600 text-5xl" />,
        title: "Task Management",
        description:
        "Empower caregivers to stay organized with dynamic checklists, priority flags, and completion tracking. Admins can easily monitor progress in real time.",
        delay: 0.2,
        directon:'left',
        route:'/scheduling',
    },
    {
        icon: <AccessTime className="text-purple-600 text-5xl" />,
        title: "Time Tracking",
        description:
        "Precise clock-in/out with GPS verification ensures compliance and accountability. View hours logged, breaks taken, and shift history at a glance.",
        delay: 0.4,
        directon:'bottom',
        route:'/visits',
    },
    {
        icon: <Group className="text-green-600 text-5xl" />,
        title: "Team Communication",
        description:
        "Keep your team in sync with secure, HIPAA-compliant messaging. Share updates, broadcast announcements, and tag staff in real time.",
        delay: 0.6,
        directon:'right',
        route:'/chart',
    },
];

const WhatYouGet = () => {
    return (
        <section className="py-10 px-6  bg-gray-50 overflow-hidden" id='platformBenefits'>
            <div className="max-w-6xl mx-auto text-center">
                <ScrollInView direction="top" delay={0.1}>
                    <div className="text-center mb-12">
                        <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2">
                            Platform Benefits
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            What You Get
                        </h2>
                    </div>
                </ScrollInView>

                <div className="grid gap-8 md:grid-cols-3 sm:grid-cols-2">
                {features.map((feature, index) => (
                    <ScrollInView key={index} direction={feature.directon} delay={feature.delay}>
                        <div className="bg-white shadow-md rounded-xl p-6 text-left flex flex-col justify-between h-full hover:shadow-lg transition">
                            <div>
                            <div className="mb-4 flex items-center gap-3">
                                {feature.icon}
                                <h3 className="text-xl font-semibold text-gray-800">
                                {feature.title}
                                </h3>
                            </div>
                            <p className="text-gray-600 text-base leading-relaxed mb-6">
                                {feature.description}
                            </p>
                            </div>
                            <Link to={feature.route} className="mt-auto cursor-pointer  text-sm font-bold text-blue-600 hover:underline">
                                Learn More →
                            </Link>
                        </div>
                    </ScrollInView>
                ))}
                </div>
            </div>
        </section>
    );
};

export default WhatYouGet;
