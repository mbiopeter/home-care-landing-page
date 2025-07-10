import { useState } from 'react';
import ScrollInView from './ScrollView';
import {
    Schedule,
    Today,
    NotificationsActive,
    Shield,
    VerifiedUser,
    Assessment,
    PhoneIphone,
    Checklist,
    Person,
    ThumbUp,
    Chat,
    Group,
    Receipt,
    Notifications,
    LocalAtm,
    Dashboard,
    ShowChart,
    FileDownload,
    Inventory,
    AddAlert,
    ShoppingCart,
    Campaign,
    Note,
    Lock,
    ListAlt,
    MenuBook,
    Badge,
    AdminPanelSettings,
    PhonelinkLock,
    Visibility,
} from '@mui/icons-material';

const categories = [
    'Scheduling & Time Management',
    'Regulatory Compliance',
    'Workforce Tools',
    'Customer Engagement',
    'Billing & Invoicing',
    'Analytics & Reporting',
    'Inventory & Resource Management',
    'Internal Communication',
    'Training & Onboarding',
    'Access & Security Control',
];

const allProducts = [
    // 1. Scheduling & Time Management
    {
        id: 1,
        title: 'Automated Scheduling',
        category: 'Scheduling & Time Management',
        description: 'Assign tasks or shifts based on team availability and workload.',
        icon: <Schedule fontSize="large" className="text-purple-700" />,
    },
    {
        id: 2,
        title: 'Recurring Appointments',
        category: 'Scheduling & Time Management',
        description: 'Set up repeatable schedules to eliminate manual rescheduling.',
        icon: <Today fontSize="large" className="text-purple-700" />,
    },
    {
        id: 3,
        title: 'Real-Time Shift Alerts',
        category: 'Scheduling & Time Management',
        description: 'Notify staff instantly of shift changes or new assignments.',
        icon: <NotificationsActive fontSize="large" className="text-purple-700" />,
    },

    // 2. Regulatory Compliance
    {
        id: 4,
        title: 'Digital Time & Location Verification',
        category: 'Regulatory Compliance',
        description: 'Ensure task logs are validated with timestamps and GPS.',
        icon: <Shield fontSize="large" className="text-purple-700" />,
    },
    {
        id: 5,
        title: 'Secure Data Storage',
        category: 'Regulatory Compliance',
        description: 'Encrypted and compliant storage of sensitive information.',
        icon: <VerifiedUser fontSize="large" className="text-purple-700" />,
    },
    {
        id: 6,
        title: 'Comprehensive Audit Trails',
        category: 'Regulatory Compliance',
        description: 'Track changes, access, and activities across the platform.',
        icon: <Assessment fontSize="large" className="text-purple-700" />,
    },

    // 3. Workforce Tools
    {
        id: 7,
        title: 'Mobile Clock In/Out',
        category: 'Workforce Tools',
        description: 'Enable staff to clock in and out using their smartphones.',
        icon: <PhoneIphone fontSize="large" className="text-purple-700" />,
    },
    {
        id: 8,
        title: 'Task Checklists',
        category: 'Workforce Tools',
        description: 'Standardize daily operations with interactive task lists.',
        icon: <Checklist fontSize="large" className="text-purple-700" />,
    },
    {
        id: 9,
        title: 'Employee Profiles',
        category: 'Workforce Tools',
        description: 'Maintain detailed records of staff roles, credentials, and history.',
        icon: <Person fontSize="large" className="text-purple-700" />,
    },

    // 4. Customer Engagement
    {
        id: 10,
        title: 'Satisfaction Surveys',
        category: 'Customer Engagement',
        description: 'Collect client feedback automatically after service delivery.',
        icon: <ThumbUp fontSize="large" className="text-purple-700" />,
    },
    {
        id: 11,
        title: 'Real-Time Messaging',
        category: 'Customer Engagement',
        description: 'Allow clients to message coordinators directly via the platform.',
        icon: <Chat fontSize="large" className="text-purple-700" />,
    },
    {
        id: 12,
        title: 'Family Portal Access',
        category: 'Customer Engagement',
        description: 'Give family members visibility into visit logs and updates.',
        icon: <Group fontSize="large" className="text-purple-700" />,
    },

    // 5. Billing & Invoicing
    {
        id: 13,
        title: 'Automated Invoice Generation',
        category: 'Billing & Invoicing',
        description: 'Generate invoices based on completed visits and rates.',
        icon: <Receipt fontSize="large" className="text-purple-700" />,
    },
    {
        id: 14,
        title: 'Payment Reminders',
        category: 'Billing & Invoicing',
        description: 'Send automated reminders for upcoming or overdue payments.',
        icon: <Notifications fontSize="large" className="text-purple-700" />,
    },
    {
        id: 15,
        title: 'Insurance Billing Integration',
        category: 'Billing & Invoicing',
        description: 'Seamlessly submit claims to supported insurance providers.',
        icon: <LocalAtm fontSize="large" className="text-purple-700" />,
    },

    // 6. Analytics & Reporting
    {
        id: 16,
        title: 'Customizable Dashboards',
        category: 'Analytics & Reporting',
        description: 'Visualize KPIs across departments in real time.',
        icon: <Dashboard fontSize="large" className="text-purple-700" />,
    },
    {
        id: 17,
        title: 'Visit Metrics & Trends',
        category: 'Analytics & Reporting',
        description: 'Analyze frequency, duration, and performance of field visits.',
        icon: <ShowChart fontSize="large" className="text-purple-700" />,
    },
    {
        id: 18,
        title: 'Exportable Reports',
        category: 'Analytics & Reporting',
        description: 'Download detailed operational data for compliance or review.',
        icon: <FileDownload fontSize="large" className="text-purple-700" />,
    },

    // 7. Inventory & Resource Management
    {
        id: 19,
        title: 'Supply Tracking',
        category: 'Inventory & Resource Management',
        description: 'Monitor usage and stock levels of critical supplies.',
        icon: <Inventory fontSize="large" className="text-purple-700" />,
    },
    {
        id: 20,
        title: 'Restock Alerts',
        category: 'Inventory & Resource Management',
        description: 'Get notified when supplies fall below threshold.',
        icon: <AddAlert fontSize="large" className="text-purple-700" />,
    },
    {
        id: 21,
        title: 'Equipment Checkout',
        category: 'Inventory & Resource Management',
        description: 'Log assignment and return of mobile medical equipment.',
        icon: <ShoppingCart fontSize="large" className="text-purple-700" />,
    },

    // 8. Internal Communication
    {
        id: 22,
        title: 'Team Announcements',
        category: 'Internal Communication',
        description: 'Broadcast important messages to all staff.',
        icon: <Campaign fontSize="large" className="text-purple-700" />,
    },
    {
        id: 23,
        title: 'Shift Notes & Logs',
        category: 'Internal Communication',
        description: 'Document handoffs and shift-specific insights.',
        icon: <Note fontSize="large" className="text-purple-700" />,
    },
    {
        id: 24,
        title: 'Secure Messaging',
        category: 'Internal Communication',
        description: 'HIPAA-compliant chats between staff members.',
        icon: <Lock fontSize="large" className="text-purple-700" />,
    },

    // 9. Training & Onboarding
    {
        id: 25,
        title: 'New Hire Checklists',
        category: 'Training & Onboarding',
        description: 'Ensure all onboarding steps are completed in order.',
        icon: <ListAlt fontSize="large" className="text-purple-700" />,
    },
    {
        id: 26,
        title: 'Learning Modules',
        category: 'Training & Onboarding',
        description: 'Distribute training materials with progress tracking.',
        icon: <MenuBook fontSize="large" className="text-purple-700" />,
    },
    {
        id: 27,
        title: 'Credential Tracking',
        category: 'Training & Onboarding',
        description: 'Monitor licenses, certifications, and expirations.',
        icon: <Badge fontSize="large" className="text-purple-700" />,
    },

    // 10. Access & Security Control
    {
        id: 28,
        title: 'Role-Based Permissions',
        category: 'Access & Security Control',
        description: 'Restrict access to features based on user roles.',
        icon: <AdminPanelSettings fontSize="large" className="text-purple-700" />,
    },
    {
        id: 29,
        title: 'Multi-Factor Authentication',
        category: 'Access & Security Control',
        description: 'Add a second layer of login security.',
        icon: <PhonelinkLock fontSize="large" className="text-purple-700" />,
    },
    {
        id: 30,
        title: 'Access Logs & Monitoring',
        category: 'Access & Security Control',
        description: 'Track who accessed what and when.',
        icon: <Visibility fontSize="large" className="text-purple-700" />,
    },
];


const ProductFilterGrid = () => {
    const [selectedCategories, setSelectedCategories] = useState(['Scheduling & Time Management']);

    const handleCategoryChange = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((c) => c !== category)
                : [...prev, category]
        );
    };

    const filteredProducts =
        selectedCategories.length === 0
            ? allProducts
            : allProducts.filter((product) =>
                selectedCategories.includes(product.category)
            );

    return (
        <section className="py-20 overflow-x-hidden  bg-gray-50">
            <div className="max-w-6xl px-3 md:px-auto mx-auto ">

                <ScrollInView direction="top" delay={0.1}>
                    <div className="text-center mb-10">
                        <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2">
                            Products & Services
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Explore Our Products & Services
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
                    {filteredProducts.map((product, index) => (
                        <ScrollInView
                            key={product.id}
                            direction="bottom"
                            delay={0.2 + index * 0.1}>
                            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition border border-gray-100 h-full flex flex-col">
                                <div className="mb-4">{product.icon}</div>
                                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                                    {product.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    {product.description}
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

export default ProductFilterGrid;
