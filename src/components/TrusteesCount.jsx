import { Groups, ThumbUp, Shield } from '@mui/icons-material';
import ScrollInView from './ScrollView';

const stats = [
    { icon: <Groups fontSize="large" />, title: 'Agencies', count: '1,200+' },
    { icon: <ThumbUp fontSize="large" />, title: 'Caregivers Empowered', count: '10,000+' },
    { icon: <Shield fontSize="large" />, title: 'Compliance Audits Passed', count: '98%' },
];

const TrusteesCount = () => {
    return (
        <section className="bg-white overflow-hidden py-16 px-6" id='agenciesTrustees'>
            <div className="max-w-7xl mx-auto text-center">
            <ScrollInView direction="bottom" delay={0.1}>
                    <div className="text-center mb-10">
                        <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2">
                            Trusted by Leading Agencies
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Why Agencies Trust ClockInCare
                        </h2>
                    </div>
                </ScrollInView>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    {stats.map((stat, i) => (
                        <ScrollInView key={i} direction="bottom" delay={0.2 + i * 0.1}>
                            <div className="bg-gray-50 p-8 rounded-lg shadow hover:shadow-lg transition text-center">
                                <div className="text-blue-700 mb-4">{stat.icon}</div>
                                <h3 className="text-2xl font-bold text-gray-900">{stat.count}</h3>
                                <p className="text-gray-600 mt-1">{stat.title}</p>
                            </div>
                        </ScrollInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrusteesCount;
