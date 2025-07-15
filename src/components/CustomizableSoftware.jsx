import { Link } from 'react-router-dom';
import schedule from '../assets/schedule.png';
import ScrollInView from './ScrollView';

const CustomizableSoftware = () => {
    const pulseStyle = {
        animation: 'colorPulse 10s ease-in-out infinite',
    };

    const styleTag = `
        @keyframes colorPulse {
        0%, 100% {
            background-color: #2563eb;
        }
        25% {
            background-color: #D8A61DFF;
        }
        50% {
            background-color: #D8491DFF;
        }
        75% {
            background-color: #42D81DFF;
        }
        100% {
            background-color: #D81D9AFF;
        }
    }`;

    return (
        <section className="py-16 px-6 bg-[linear-gradient(to_bottom_right,#5519C4FF,#140536FF)] overflow-hidden">
            <style>{styleTag}</style>
            <div className="max-w-7xl pt-20 mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
                {/* Left: Image */}
                <ScrollInView direction='left' delay={0.6} >
                    <div className="flex justify-center">
                        <img src={schedule} alt="Customizable Dashboard Interface" className="w-full max-w-md md:max-w-full rounded-xl shadow-lg object-cover"/>
                    </div>
                </ScrollInView>
                {/* Right: Content */}
                <div className="text-left ">
                    <ScrollInView direction='right' delay={0.2}>
                        <div className="flex items-center gap-3 mb-4">
                            <h2 className="text-3xl md:text-4xl font-bold text-white">
                                Customizable Software Solutions
                            </h2>
                        </div>
                    </ScrollInView>
                    <ScrollInView direction='right' delay={0.4}>
                        <p className="text-lg text-white mb-4 leading-relaxed">
                            Empower your team with a platform that molds to your agency’s needs to you manage a small team or operate across states, ClockInCare provides all you need:
                        </p>
                    </ScrollInView>
                    <ScrollInView direction='right' delay={0.6} >
                        <ul className="list-disc list-inside text-white space-y-2 mb-6">
                            <li><strong>Drag-and-drop</strong> scheduling tools</li>
                            <li><strong>Role-based access</strong> for staff, admins, and clients</li>
                            <li><strong>Visual dashboards</strong> for actionable insights</li>
                            <li><strong>Forms & workflow templates</strong> for rapid customization</li>
                        </ul>
                    </ScrollInView>
                <ScrollInView direction="bottom" elay={0.8} distance={30}>
                    <Link
                        to="/features"
                        style={pulseStyle}
                        className="mt-4 cursor-pointer px-6 py-3 bg-blue-600 text-white rounded-sm font-semibold animate-pulse">
                        Explore Features
                    </Link>
                </ScrollInView>
                </div>
            </div>
        </section>
    );
};

export default CustomizableSoftware;
