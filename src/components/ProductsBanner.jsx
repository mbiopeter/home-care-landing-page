import ScrollInView from './ScrollView';
import { CheckCircleOutline } from '@mui/icons-material';
import bannerBg from '../assets/productBanner.jpg';

const ProductsBanner = () => {
    return (
        <section
            className="relative bg-cover bg-center text-white px-3 md:px-auto pt-20 lg:pt-40 pb-24 overflow-hidden"
            style={{ backgroundImage: `url(${bannerBg})` }}>
            <div className="absolute inset-0 bg-black/60 z-0" />
            <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                <div>
                    <ScrollInView direction="left" delay={0.2}>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Powerful Homecare Services by ClockInCare
                        </h1>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.4}>
                        <p className="text-lg mb-6 max-w-xl">
                            Enhanced intelligent scheduling to secure client portals, our suite of digital products and integrated services
                            helps agencies streamline Home care, boost efficiency, and remain compliant while elevating client satisfaction.
                        </p>
                    </ScrollInView>

                    <ScrollInView direction="bottom" delay={0.6}>
                        <button className="bg-white text-purple-700 px-6 py-3 font-semibold rounded hover:bg-gray-100 transition">
                            Explore Our Services
                        </button>
                    </ScrollInView>
                </div>

                {/* Products & Services Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <ScrollInView direction="right" delay={0.3}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Workforce Management Tools</h3>
                                <p className="text-sm opacity-90">
                                    Streamline team operations with scheduling, time tracking, and real time task coordination.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.5}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Client Engagement Services</h3>
                                <p className="text-sm opacity-90">
                                    Enable communication and transparency with digital family portals and feedback tools.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.7}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Regulatory Compliance Products</h3>
                                <p className="text-sm opacity-90">
                                    Stay ahead of audits and regulations with built in policy tracking and secure documentation.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.9}>
                        <div className="flex items-start gap-4">
                            <CheckCircleOutline className="text-green-400 mt-1" />
                            <div>
                                <h3 className="text-xl font-semibold">Billing & Analytics Services</h3>
                                <p className="text-sm opacity-90">
                                    Automate invoicing, monitor performance metrics, and gain insights to grow your business.
                                </p>
                            </div>
                        </div>
                    </ScrollInView>
                </div>
            </div>
        </section>
    );
};

export default ProductsBanner;
