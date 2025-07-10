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
    { title: "Admin Mobile App", icon: <Smartphone /> },
    { title: "Billing", icon: <AttachMoney /> },
    { title: "Business Intelligence", icon: <BarChart /> },
    { title: "Caregiver Mobile App", icon: <MedicalServices /> },
    { title: "Caregiver Satisfaction Survey", icon: <Assessment /> },
    { title: "Client + Family Portals", icon: <Groups /> },
    { title: "Custom Forms", icon: <NoteAlt /> },
    { title: "Custom Reporting", icon: <InsertChart /> },
    { title: "Electronic Visit Verification", icon: <VerifiedUser /> },
    { title: "Hospitalizations", icon: <LocalHospital /> },
    { title: "Marketing", icon: <Campaign /> },
    { title: "Medication Reminders", icon: <Medication /> },
    { title: "Payment Processing", icon: <Payments /> },
    { title: "Scheduling", icon: <CalendarMonth /> },
    { title: "Two-Way Chat", icon: <Chat /> },
    { title: "Visit Insights", icon: <Analytics /> },
];

const FeaturesGrid = () => {
    return (
        <section className="bg-white py-16 px-6 overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <ScrollInView direction="bottom" delay={0.1}>
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
                        Explore Our Features
                    </h2>
                </ScrollInView>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {features.map((feature, i) => (
                        <ScrollInView key={i} direction="bottom" delay={0.1 + i * 0.05}>
                            <div className="border cursor-pointer border-gray-200 shadow rounded-sm p-4 flex items-center gap-4 hover:shadow-lg transition bg-white h-full">
                                <div className="text-blue-600">{feature.icon}</div>
                                <span className="text-gray-800 font-medium">{feature.title}</span>
                            </div>
                        </ScrollInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesGrid;
