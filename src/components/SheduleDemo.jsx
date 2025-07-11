import { CalendarMonth } from '@mui/icons-material';
import ScrollInView from './ScrollView';
import demo from '../assets/demo.png';
import { Link } from 'react-router-dom';

const ScheduleDemo = () => {
    return (
        <section className="py-16 bg-[linear-gradient(to_bottom_right,#140536FF,#5519C4FF)] overflow-hidden text-white px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center justify-between gap-20">
                {/* Left: Text Content */}
                
                    <div>
                        <ScrollInView direction="left" delay={0.2}>
                            <div className="flex items-center gap-3 mb-4">
                                <CalendarMonth fontSize="large" />
                                <h2 className="text-3xl md:text-4xl font-bold">Schedule a Free Demo</h2>
                            </div>
                        </ScrollInView>
                        <ScrollInView direction="left" delay={0.4}>
                            <p className="text-lg mb-6">
                                Experience ClockInCare in action. We’ll walk you through how our platform can simplify your workflows,
                                empower your caregivers, and improve client satisfaction.
                            </p>
                        </ScrollInView>
                        <ScrollInView direction="bottom" delay={0.6}>
                            <Link to='/demo' className="px-6 cursor-pointer py-3 bg-white text-blue-800 font-semibold rounded hover:bg-gray-200 transition">
                                Book Your Demo
                            </Link>
                        </ScrollInView>
                    </div>
                

                {/* Right: Illustration  */}
                <ScrollInView direction="right" delay={0.8}>
                    <div className="flex justify-center">
                        <img src={demo} alt="Schedule a demo" className="max-w-md h-full w-full rounded-xl shadow-lg"/>
                    </div>
                </ScrollInView>
            </div>
        </section>
    );
};

export default ScheduleDemo;
