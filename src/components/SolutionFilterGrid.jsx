import { useState } from 'react';
import ScrollInView from './ScrollView';
import {
    Schedule,
    Shield,
    LocalHospital,
    Group,
    AttachMoney,
    BarChart,
    Vaccines,
    Chat,
    School,
    Lock,
    Today,
    EventAvailable,
    AlarmOn,
    VerifiedUser,
    AccessTime,
    Payments,
    Assessment,
    Medication,
    Forum,
    NotificationsActive,
    LiveHelp,
    Security,
    ManageAccounts,
    Checklist,
    NoteAlt,
    Map,
    ReportProblem,
    Timeline,
    Insights,
    Sms,
    Call,
    Campaign,
    RecordVoiceOver,
    IntegrationInstructions,
    TipsAndUpdates,
    Badge,
    LockOpen,
    SupervisorAccount,
    Key,
    AssignmentInd,
} from '@mui/icons-material';

const categories = [
    'Scheduling',
    'Compliance',
    'Caregiver Tools',
    'Client Engagement',
    'Billing & Payroll',
    'Reporting & Analytics',
    'Medication Management',
    'Communication',
    'Training & Onboarding',
    'Security & Access Control',
];

const allSolutions = [
    // 1. Scheduling
    {
        id: 1,
        title: 'Smart Scheduling',
        category: 'Scheduling',
        description: 'Assign shifts based on caregiver availability and client needs.',
        icon: <Schedule fontSize="large" className="text-purple-700" />,
    },
    {
        id: 2,
        title: 'Recurring Visits',
        category: 'Scheduling',
        description: 'Easily schedule recurring appointments and avoid conflicts.',
        icon: <Today fontSize="large" className="text-purple-700" />,
    },
    {
        id: 3,
        title: 'Shift Notifications',
        category: 'Scheduling',
        description: 'Alert caregivers instantly about new or changed shifts.',
        icon: <NotificationsActive fontSize="large" className="text-purple-700" />,
    },
    {
        id: 4,
        title: 'Time-Off Requests',
        category: 'Scheduling',
        description: 'Manage caregiver time-off and vacations seamlessly.',
        icon: <EventAvailable fontSize="large" className="text-purple-700" />,
    },
    {
        id: 5,
        title: 'Late Clock-In Alerts',
        category: 'Scheduling',
        description: 'Receive alerts for missed or delayed clock-ins.',
        icon: <AlarmOn fontSize="large" className="text-purple-700" />,
    },
    {
        id: 6,
        title: 'Schedule Optimization',
        category: 'Scheduling',
        description: 'Auto-optimize routes and shift assignments.',
        icon: <AccessTime fontSize="large" className="text-purple-700" />,
    },

    // 2. Compliance
    {
        id: 7,
        title: 'EVV Compliance',
        category: 'Compliance',
        description: 'Track visit verification with location & timestamp accuracy.',
        icon: <Shield fontSize="large" className="text-purple-700" />,
    },
    {
        id: 8,
        title: 'HIPAA Secure Storage',
        category: 'Compliance',
        description: 'Keep all health data encrypted and HIPAA-compliant.',
        icon: <VerifiedUser fontSize="large" className="text-purple-700" />,
    },
    {
        id: 9,
        title: 'Audit Trail Logs',
        category: 'Compliance',
        description: 'Full visibility into edits, access logs, and reports.',
        icon: <Assessment fontSize="large" className="text-purple-700" />,
    },
    {
        id: 10,
        title: 'Policy Acknowledgements',
        category: 'Compliance',
        description: 'Ensure staff reviews and accepts key documentation.',
        icon: <School fontSize="large" className="text-purple-700" />,
    },
    {
        id: 11,
        title: 'Automated Compliance Checks',
        category: 'Compliance',
        description: 'Run background validation against state/federal rules.',
        icon: <Security fontSize="large" className="text-purple-700" />,
    },
    {
        id: 12,
        title: 'Incident Reporting',
        category: 'Compliance',
        description: 'Capture and track care-related incidents easily.',
        icon: <ReportProblem fontSize="large" className="text-purple-700" />,
    },

    // 3. Caregiver Tools
    {
        id: 13,
        title: 'Mobile Clock-In',
        category: 'Caregiver Tools',
        description: 'Use GPS-based check-in from any mobile device.',
        icon: <LocalHospital fontSize="large" className="text-purple-700" />,
    },
    {
        id: 14,
        title: 'Care Plan Access',
        category: 'Caregiver Tools',
        description: 'Instant access to client needs and care protocols.',
        icon: <ManageAccounts fontSize="large" className="text-purple-700" />,
    },
    {
        id: 15,
        title: 'Task Checklists',
        category: 'Caregiver Tools',
        description: 'Track daily responsibilities and mark completion.',
        icon: <Checklist fontSize="large" className="text-purple-700" />,
    },
    {
        id: 16,
        title: 'Progress Notes',
        category: 'Caregiver Tools',
        description: 'Log shift observations and changes in conditions.',
        icon: <NoteAlt fontSize="large" className="text-purple-700" />,
    },
    {
        id: 17,
        title: 'Mileage Tracking',
        category: 'Caregiver Tools',
        description: 'Capture miles traveled for reimbursements.',
        icon: <Map fontSize="large" className="text-purple-700" />,
    },
    {
        id: 18,
        title: 'Secure Messaging',
        category: 'Caregiver Tools',
        description: 'Communicate with supervisors and staff securely.',
        icon: <Chat fontSize="large" className="text-purple-700" />,
    },

    // 4. Client Engagement
    {
        id: 19,
        title: 'Family Portal',
        category: 'Client Engagement',
        description: 'Family members can view real-time visit data and notes.',
        icon: <Group fontSize="large" className="text-purple-700" />,
    },
    {
        id: 20,
        title: 'Client Feedback Forms',
        category: 'Client Engagement',
        description: 'Collect satisfaction feedback after every visit.',
        icon: <Forum fontSize="large" className="text-purple-700" />,
    },
    {
        id: 21,
        title: 'Live Status Updates',
        category: 'Client Engagement',
        description: 'See who’s caring for your loved one in real-time.',
        icon: <LiveHelp fontSize="large" className="text-purple-700" />,
    },
    {
        id: 22,
        title: 'Call Reminders',
        category: 'Client Engagement',
        description: 'Automatically remind clients about upcoming visits.',
        icon: <NotificationsActive fontSize="large" className="text-purple-700" />,
    },
    {
        id: 23,
        title: 'Incident Visibility',
        category: 'Client Engagement',
        description: 'Families can view submitted incident reports.',
        icon: <ReportProblem fontSize="large" className="text-purple-700" />,
    },
    {
        id: 24,
        title: 'Client Preferences',
        category: 'Client Engagement',
        description: 'Store preferences like caregiver gender or visit times.',
        icon: <ManageAccounts fontSize="large" className="text-purple-700" />,
    },

    // 5. Billing & Payroll
    {
        id: 25,
        title: 'Automated Billing',
        category: 'Billing & Payroll',
        description: 'Generate invoices automatically based on service logs.',
        icon: <AttachMoney fontSize="large" className="text-purple-700" />,
    },
    {
        id: 26,
        title: 'Payroll Export',
        category: 'Billing & Payroll',
        description: 'Send payroll data directly to major platforms.',
        icon: <Payments fontSize="large" className="text-purple-700" />,
    },
    {
        id: 27,
        title: 'Pay Rate Management',
        category: 'Billing & Payroll',
        description: 'Set custom pay rates by role, shift, or client.',
        icon: <AttachMoney fontSize="large" className="text-purple-700" />,
    },
    {
        id: 28,
        title: 'Invoice Customization',
        category: 'Billing & Payroll',
        description: 'Customize layout, terms, and branding of invoices.',
        icon: <Payments fontSize="large" className="text-purple-700" />,
    },
    {
        id: 29,
        title: 'Overtime Alerts',
        category: 'Billing & Payroll',
        description: 'Warn when caregivers exceed weekly hour limits.',
        icon: <AlarmOn fontSize="large" className="text-purple-700" />,
    },
    {
        id: 30,
        title: 'Service Logs',
        category: 'Billing & Payroll',
        description: 'Verify billable services using documented logs.',
        icon: <Checklist fontSize="large" className="text-purple-700" />,
    },

    // 6. Reporting & Analytics
    {
        id: 31,
        title: 'Real-Time Dashboards',
        category: 'Reporting & Analytics',
        description: 'Visualize key metrics and operational KPIs live.',
        icon: <BarChart fontSize="large" className="text-purple-700" />,
    },
    {
        id: 32,
        title: 'Caregiver Performance Reports',
        category: 'Reporting & Analytics',
        description: 'Analyze punctuality, visit quality, and compliance.',
        icon: <Timeline fontSize="large" className="text-purple-700" />,
    },
    {
        id: 33,
        title: 'Client Health Trends',
        category: 'Reporting & Analytics',
        description: 'Track vitals, incidents, and care outcomes.',
        icon: <Insights fontSize="large" className="text-purple-700" />,
    },
    {
        id: 34,
        title: 'Payroll Analysis',
        category: 'Reporting & Analytics',
        description: 'Optimize labor costs with time and cost breakdowns.',
        icon: <Payments fontSize="large" className="text-purple-700" />,
    },
    {
        id: 35,
        title: 'Visit Volume Reports',
        category: 'Reporting & Analytics',
        description: 'Evaluate service utilization and coverage gaps.',
        icon: <Assessment fontSize="large" className="text-purple-700" />,
    },
    {
        id: 36,
        title: 'Custom Export Builder',
        category: 'Reporting & Analytics',
        description: 'Generate reports for funders, regulators, or internal teams.',
        icon: <IntegrationInstructions fontSize="large" className="text-purple-700" />,
    },

    // 7. Medication Management
    {
        id: 37,
        title: 'eMAR Integration',
        category: 'Medication Management',
        description: 'Digital medication records and alerts for doses.',
        icon: <Vaccines fontSize="large" className="text-purple-700" />,
    },
    {
        id: 38,
        title: 'Medication Schedules',
        category: 'Medication Management',
        description: 'Build and assign medication plans for clients.',
        icon: <Medication fontSize="large" className="text-purple-700" />,
    },
    {
        id: 39,
        title: 'Dosage Confirmation',
        category: 'Medication Management',
        description: 'Caregivers confirm administered doses in real-time.',
        icon: <Checklist fontSize="large" className="text-purple-700" />,
    },
    {
        id: 40,
        title: 'Pharmacy Sync',
        category: 'Medication Management',
        description: 'Integrate with local pharmacies for refills.',
        icon: <Medication fontSize="large" className="text-purple-700" />,
    },
    {
        id: 41,
        title: 'Allergy Alerts',
        category: 'Medication Management',
        description: 'Warn of medication or allergy conflicts.',
        icon: <ReportProblem fontSize="large" className="text-purple-700" />,
    },
    {
        id: 42,
        title: 'Inventory Tracking',
        category: 'Medication Management',
        description: 'Track medication stock levels per client.',
        icon: <Checklist fontSize="large" className="text-purple-700" />,
    },

    // 8. Communication
    {
        id: 43,
        title: 'Secure Chat',
        category: 'Communication',
        description: 'HIPAA-compliant direct messaging for staff.',
        icon: <Chat fontSize="large" className="text-purple-700" />,
    },
    {
        id: 44,
        title: 'Broadcast Announcements',
        category: 'Communication',
        description: 'Send important updates to all staff instantly.',
        icon: <Campaign fontSize="large" className="text-purple-700" />,
    },
    {
        id: 45,
        title: 'SMS Notifications',
        category: 'Communication',
        description: 'Send alerts via SMS to caregivers and families.',
        icon: <Sms fontSize="large" className="text-purple-700" />,
    },
    {
        id: 46,
        title: 'Voice Messaging',
        category: 'Communication',
        description: 'Record and deliver shift instructions verbally.',
        icon: <RecordVoiceOver fontSize="large" className="text-purple-700" />,
    },
    {
        id: 47,
        title: 'Shift Confirmations',
        category: 'Communication',
        description: 'Prompt caregivers to confirm their assigned shifts.',
        icon: <NotificationsActive fontSize="large" className="text-purple-700" />,
    },
    {
        id: 48,
        title: 'Emergency Alerts',
        category: 'Communication',
        description: 'Flag urgent issues to the right team members.',
        icon: <ReportProblem fontSize="large" className="text-purple-700" />,
    },

    // 9. Training & Onboarding
    {
        id: 49,
        title: 'New Hire Checklists',
        category: 'Training & Onboarding',
        description: 'Guide new staff through setup steps and documentation.',
        icon: <Checklist fontSize="large" className="text-purple-700" />,
    },
    {
        id: 50,
        title: 'Training Modules',
        category: 'Training & Onboarding',
        description: 'Assign and track completion of required courses.',
        icon: <School fontSize="large" className="text-purple-700" />,
    },
    {
        id: 51,
        title: 'Quiz Completion',
        category: 'Training & Onboarding',
        description: 'Test caregiver knowledge with automated scoring.',
        icon: <TipsAndUpdates fontSize="large" className="text-purple-700" />,
    },
    {
        id: 52,
        title: 'Policy Uploads',
        category: 'Training & Onboarding',
        description: 'Distribute critical documents to staff.',
        icon: <AssignmentInd fontSize="large" className="text-purple-700" />,
    },
    {
        id: 53,
        title: 'Orientation Tracking',
        category: 'Training & Onboarding',
        description: 'Track who completed in-person or virtual onboarding.',
        icon: <Badge fontSize="large" className="text-purple-700" />,
    },
    {
        id: 54,
        title: 'Certification Management',
        category: 'Training & Onboarding',
        description: 'Track expiring licenses and send reminders.',
        icon: <NoteAlt fontSize="large" className="text-purple-700" />,
    },

    // 10. Security & Access Control
    {
        id: 55,
        title: 'Two-Factor Login',
        category: 'Security & Access Control',
        description: 'Add extra login protection for users and admins.',
        icon: <Lock fontSize="large" className="text-purple-700" />,
    },
    {
        id: 56,
        title: 'Role-Based Access',
        category: 'Security & Access Control',
        description: 'Limit access based on user roles and departments.',
        icon: <LockOpen fontSize="large" className="text-purple-700" />,
    },
    {
        id: 57,
        title: 'Admin Controls',
        category: 'Security & Access Control',
        description: 'Delegate access and manage security settings.',
        icon: <SupervisorAccount fontSize="large" className="text-purple-700" />,
    },
    {
        id: 58,
        title: 'Access Logs',
        category: 'Security & Access Control',
        description: 'Monitor who accessed what and when.',
        icon: <Timeline fontSize="large" className="text-purple-700" />,
    },
    {
        id: 59,
        title: 'Encrypted Backups',
        category: 'Security & Access Control',
        description: 'Secure and redundant daily data backups.',
        icon: <VerifiedUser fontSize="large" className="text-purple-700" />,
    },
    {
        id: 60,
        title: 'Device Authorization',
        category: 'Security & Access Control',
        description: 'Restrict access to approved devices only.',
        icon: <Key fontSize="large" className="text-purple-700" />,
    },
];

const SolutionFilterGrid = () => {
    const [selectedCategories, setSelectedCategories] = useState(['Scheduling']);

    const handleCategoryChange = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((c) => c !== category)
                : [...prev, category]
        );
    };

    const filteredSolutions =
        selectedCategories.length === 0
            ? allSolutions
            : allSolutions.filter((solution) =>
                selectedCategories.includes(solution.category)
            );

    return (
        <section className="py-20 overflow-x-hidden  bg-gray-50">
            <div className="max-w-7xl px-3 md:px-auto mx-auto ">

                <ScrollInView direction="top" delay={0.1}>
                    <div className="text-center mb-10">
                        <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2">
                            Solutions
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Explore Our Solutions
                        </h2>
                    </div>
                </ScrollInView>

                <ScrollInView direction="top" delay={0.3}>
                    <div className="flex flex-wrap gap-4 mb-10">
                        {categories.map((category) => (
                            <label
                                key={category}
                                className="flex items-center gap-2 text-sm bg-white border border-gray-300 px-4 py-2 rounded shadow-sm hover:bg-gray-100 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="accent-purple-700"
                                    checked={selectedCategories.includes(category)}
                                    onChange={() => handleCategoryChange(category)}/>
                                {category}
                            </label>
                        ))}
                    </div>
                </ScrollInView>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredSolutions.map((solution, index) => (
                        <ScrollInView
                            key={solution.id}
                            direction="bottom"
                            delay={0.2 + index * 0.1}>
                            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition border border-gray-100 h-full flex flex-col">
                                <div className="mb-4">{solution.icon}</div>
                                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                                    {solution.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    {solution.description}
                                </p>
                                <div className="flex-grow"></div>
                                <a href="#" className="text-blue-600 text-[12px] font-normal hover:underline">
                                    Read More →
                                </a>
                            </div>

                        </ScrollInView>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SolutionFilterGrid;
