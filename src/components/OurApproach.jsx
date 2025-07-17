import { Lightbulb } from '@mui/icons-material';
import approachImg from '../assets/approach.png';
import ScrollInView from './ScrollView';
import { Link } from 'react-router-dom';

const OurApproach = () => {
    return (
        <section className="py-16  px-6 bg-[linear-gradient(to_bottom_right,#140536FF,#5519C4FF)] overflow-hidden" id='ourApproach'>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                
                {/* Left: Content */}
                <div className="text-left">
                    <ScrollInView direction='left' delay={0.2}>
                        <div className="flex items-center gap-3 mb-4">
                            <Lightbulb className="text-yellow-500 text-4xl" />
                            <h2 className="text-3xl md:text-4xl font-bold text-white">
                                Our Approach
                            </h2>
                        </div>
                    </ScrollInView>

                    <ScrollInView direction='left' delay={0.4}>
                        <h3 className="text-xl font-semibold text-white mb-4">
                            Empathy Driven. Tech Enabled.
                        </h3>
                    </ScrollInView>

                    <ScrollInView direction='left' delay={0.5}>
                        <p className="text-white text-lg leading-relaxed mb-4">
                            At ClockInCare, we believe human connection should be supported not replaced by technology. Our approach blends compassion with intelligent tools:
                        </p>
                    </ScrollInView>

                    <ScrollInView direction='left' delay={0.6}>
                        <ul className="list-disc list-inside space-y-2 text-white text-base mb-6">
                            <li><strong>Human-centered design</strong> that mirrors caregivers' workflows</li>
                            <li><strong>Automation</strong> to reduce paperwork, not empathy</li>
                            <li><strong>Insights & analytics</strong> to improve care outcomes</li>
                            <li><strong>Onboarding & support</strong> tailored for care agencies</li>
                        </ul>
                    </ScrollInView>

                    <ScrollInView direction="bottom" distance={50} delay={0.8}>
                        <Link to="/our-approach" className="mt-4 px-6 py-3 bg-yellow-500 text-white rounded-md font-semibold hover:bg-yellow-600 transition">
                            Learn More
                        </Link>
                    </ScrollInView>
                </div>

                {/* Right: Image */}
                <ScrollInView direction='right' delay={0.6}>
                    <div className="flex justify-center">
                        <img 
                            src={approachImg} 
                            alt="Empathy and tech working together" 
                            className="w-full h-80 max-w-md md:max-w-full rounded-xl shadow-lg object-cover"
                        />
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};

export default OurApproach;
