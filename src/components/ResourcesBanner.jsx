import ScrollInView from './ScrollView';
import { CheckCircleOutline } from '@mui/icons-material';
import bannerBg from '../assets/resourcesBanner.jpg';
import { Link } from 'react-router-dom';

const ResourcesBanner = () => {
    return (
        <section
            className="relative bg-cover bg-center text-white px-3 md:px-auto pt-20 lg:pt-40 pb-24 overflow-hidden"
            style={{ backgroundImage: `url(${bannerBg})` }}>
            <div className="absolute inset-0 bg-black/60 z-0" />
            <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                <div>
                    <ScrollInView direction="left" delay={0.2}>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Empower Your Team with Expert Knowledge
                        </h1>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.4}>
                        <p className="text-lg mb-6 max-w-xl">
                            Access tutorials, whitepapers, guides, and case studies that help your homecare agency thrive with ClockInCare.
                        </p>
                    </ScrollInView>

                    <ScrollInView direction="bottom" delay={0.6}>
                        <Link to='/blogs' className="bg-white text-purple-700 px-6 py-3 font-semibold rounded hover:bg-gray-100 transition">
                            Browse Resources
                        </Link>
                    </ScrollInView>
                </div>

                {/* Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <ScrollInView direction="right" delay={0.3}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Step-by-Step Guides</h3>
                                <p className="text-sm opacity-90">
                                Onboard faster with detailed documentation tailored to caregivers and admins.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.5}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Video Tutorials</h3>
                                <p className="text-sm opacity-90">
                                Watch hands on videos demonstrating best practices and workflows.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.7}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Case Studies</h3>
                                <p className="text-sm opacity-90">
                                See how agencies like yours have streamlined operations using ClockInCare.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.9}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Compliance Insights</h3>
                                <p className="text-sm opacity-90">
                                Understand how our tools help meet regulatory requirements and audits.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>
                </div>
            </div>
        </section>
    );
};

export default ResourcesBanner;
