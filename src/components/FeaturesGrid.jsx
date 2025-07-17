import { Link } from 'react-router-dom';
import ScrollInView from './ScrollView';
import {
    Smartphone,
    AttachMoney,
    BarChart,
    MedicalServices,
    Assessment,
    Groups,
    Assignment,
    InsertChart,
    VerifiedUser,
    LocalHospital,
    Campaign,
    Medication,
    Payments,
    CalendarMonth,
    Chat,
    Analytics,
    NoteAlt
} from '@mui/icons-material';

const features = [
    { title: "Admin Mobile App", icon: <Smartphone />, route: "/admin-app" },
    { title: "Billing", icon: <AttachMoney />, route: "/billing" },
    { title: "Business Intelligence", icon: <BarChart />, route: "/business-intelligence" },
    { title: "Caregiver Mobile App", icon: <MedicalServices />, route: "/caregiver-app" },
    { title: "Caregiver Satisfaction Survey", icon: <Assessment />, route: "/caregiver-survey" },
    { title: "Client + Family Portals", icon: <Groups />, route: "/client-family" },
    { title: "Custom Forms", icon: <NoteAlt />, route: "/custom-forms" },
    { title: "Custom Reporting", icon: <InsertChart />, route: "/custom-reporting" },
    { title: "Electronic Visit Verification", icon: <VerifiedUser />, route: "/evv" },
    { title: "Hospitalizations", icon: <LocalHospital />, route: "/hospitalization" },
    { title: "Marketing", icon: <Campaign />, route: "/marketing" },
    { title: "Medication Reminders", icon: <Medication />, route: "/medical" },
    { title: "Payment Processing", icon: <Payments />, route: "/payment" },
    { title: "Scheduling", icon: <CalendarMonth />, route: "/scheduling" },
    { title: "Two-Way Chat", icon: <Chat />, route: "/chart" },
    { title: "Visit Insights", icon: <Analytics />, route: "/visits" },
];

const FeaturesGrid = () => {
    return (
        <section className="bg-white py-16 px-6 overflow-hidden" id='features'>
            <div className="max-w-6xl mx-auto">
                <ScrollInView direction="bottom" delay={0.1}>
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
                        Explore Our Features
                    </h2>
                </ScrollInView>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {features.map((feature, i) => (
                        <ScrollInView key={i} direction="bottom" delay={0.1 + i * 0.05}>
                            <Link to={feature.route} className="border cursor-pointer border-gray-200 shadow rounded-sm p-4 flex items-center gap-4 hover:shadow-lg transition bg-white h-full">
                                <div className="text-blue-600">{feature.icon}</div>
                                <span className="text-gray-800 font-medium">{feature.title}</span>
                            </Link>
                        </ScrollInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesGrid;
