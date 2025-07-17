import { Link } from 'react-router-dom';
import schedule from '../assets/schedule.png';
import ScrollInView from './ScrollView';
import '../styles/glow.css';

const CustomizableSoftware = () => {
    return (
        <section
            id="customizableSoftware"
            className="py-16 px-6 z-10 bg-[linear-gradient(to_bottom_right,#5519C4FF,#140536FF)] overflow-hidden">
            <div className="max-w-7xl pt-20 mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                
                {/* Left: Image */}
                <ScrollInView direction="left" delay={0.6}>
                    <div className="flex justify-center">
                        <img
                            src={schedule}
                            alt="Customizable Dashboard Interface"
                            className="w-full max-w-md md:max-w-full rounded-xl shadow-lg object-cover"/>
                    </div>
                </ScrollInView>

                {/* Right: Content */}
                <div className="text-left">
                    <ScrollInView direction="right" delay={0.2}>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Customizable Software Solutions
                        </h2>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.4}>
                        <p className="text-lg text-white mb-4 leading-relaxed">
                            Empower your team with a platform that molds to your agency’s needs. Whether you manage a small team or operate across states, ClockInCare provides all you need:
                        </p>
                    </ScrollInView>

                    <ScrollInView direction="right" delay={0.6}>
                        <ul className="list-disc list-inside text-white space-y-2 mb-6">
                            <li><strong>Drag-and-drop</strong> scheduling tools</li>
                            <li><strong>Role-based access</strong> for staff, admins, and clients</li>
                            <li><strong>Visual dashboards</strong> for actionable insights</li>
                            <li><strong>Forms & workflow templates</strong> for rapid customization</li>
                        </ul>
                    </ScrollInView>

                    {/* Always-Glowing Button */}
                    <ScrollInView direction="bottom" delay={0.8} distance={30}>
                        <div className="mt-4">
                            <Link to="/features" className="glow-on-hover always-glow">
                                Explore Features
                            </Link>
                        </div>
                    </ScrollInView>
                </div>
            </div>
        </section>
    );
};

export default CustomizableSoftware;
