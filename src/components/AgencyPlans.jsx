import ScrollInView from './ScrollView';
import ApartmentIcon from '@mui/icons-material/Apartment';
import DomainIcon from '@mui/icons-material/Domain';
import BusinessIcon from '@mui/icons-material/Business';
import CorporateFareIcon from '@mui/icons-material/CorporateFare';
import { Link } from 'react-router-dom';

const agencyPlans = [
    {
        icon: <ApartmentIcon fontSize="large" style={{ color: "#1E88E5" }} />,
        title: "Small Agencies",
        range: "Up to 15 Clients",
        description: "Focus on building lasting client relationships while we handle the rest.",
        direction: "left"
    },
    {
        icon: <DomainIcon fontSize="large" style={{ color: "#1E88E5" }} />,
        title: "Medium Agencies",
        range: "15 – 500 Clients",
        description: "Improve caregiver coordination and optimize operational efficiency.",
        direction: "bottom"
    },
    {
        icon: <BusinessIcon fontSize="large" style={{ color: "#FBC02D" }} />,
        title: "Large Agencies",
        range: "500 – 1,000 Clients",
        description: "Tailor ClockInCAre to your agency’s specific requirements.",
        direction: "bottom"
    },
    {
        icon: <CorporateFareIcon fontSize="large" style={{ color: "#757575" }} />,
        title: "Enterprise Agencies",
        range: "1,000+ Clients",
        description: "Discover how ClockInCAre can be your partner in growth.",
        direction: "right"
    },
];

const AgencyPlans = () => {
    return (
        <section className="bg-gray-50 py-16 px-6 overflow-hidden" id='agency'>
            <div className="max-w-6xl mx-auto">
                <ScrollInView direction="bottom" delay={0.1}>
                    <div className="text-center mb-12">
                        <p className="text-sm tracking-wider text-blue-600 font-semibold mb-2">
                            Agencies Size
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            ClockInCAre for Every Agency Size
                        </h2>
                    </div>
                </ScrollInView>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {agencyPlans.map((plan, i) => (
                        <ScrollInView key={i} direction={plan.direction} delay={0.1 + i * 0.1}>
                            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-md hover:shadow-lg transition flex flex-col h-full">
                                <div className="mb-4 flex justify-center">{plan.icon}</div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-1 text-center">{plan.title}</h3>
                                <p className="text-sm text-gray-500 mb-3 text-center">{plan.range}</p>
                                <p className="text-gray-600 text-sm mb-6 text-center flex-grow">{plan.description}</p>
                                <div className="mt-auto text-center">
                                    <Link to='#getStarted' className="bg-blue-600 cursor-pointer text-white py-2 px-4 rounded hover:bg-blue-700 transition">
                                        Request a Quote
                                    </Link>
                                </div>
                            </div>
                        </ScrollInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AgencyPlans;
