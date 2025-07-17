import ScrollInView from './ScrollView';
import { CheckCircleOutline } from '@mui/icons-material';
import bannerBg from '../assets/solutionBanner.jpg';

const SolutionBanner = () => {
    return (
        <section className="relative bg-cover bg-center overflow-hidden text-white px-3 md:px-auto pt-20 lg:pt-40 pb-24 " style={{ backgroundImage: `url(${bannerBg})` }}>
            <div className="absolute inset-0 bg-black/60 z-0" />
            <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                <div>
                    <ScrollInView direction="left" delay={0.2}>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Transform Homecare with ClockInCare
                        </h1>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.4}>
                        <p className="text-lg mb-6 max-w-xl">
                            Discover how clockInCare platform simplifies scheduling, tracks caregiver activities,
                            ensures compliance, and enhances the quality of care all in real time.
                        </p>
                    </ScrollInView>

                    <ScrollInView direction="bottom" delay={0.6}>
                        <button className="bg-white text-purple-700 px-6 py-3 font-semibold rounded hover:bg-gray-100 transition">
                            Explore Our Solutions
                        </button>
                    </ScrollInView>
                </div>

                {/* Highlighted Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <ScrollInView direction="right" delay={0.3}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Real-Time Scheduling</h3>
                                <p className="text-sm opacity-90">
                                    Ensure timely visits with smart scheduling and instant updates.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.5}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Mobile Clock-Ins</h3>
                                <p className="text-sm opacity-90">
                                    Caregivers can clock in and out using GPS-enabled mobile access.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.7}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Compliance Tracking</h3>
                                <p className="text-sm opacity-90">
                                    Stay audit-ready with built-in regulatory compliance tools.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.9}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Family Portals</h3>
                                <p className="text-sm opacity-90">
                                    Keep families informed with real-time updates and communication.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>
                </div>
            </div>
        </section>
    );
};

export default SolutionBanner;
