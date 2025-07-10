
import React from 'react';
import sheduling from '../assets/caregiverSchedule.jpg';
import executive from '../assets/executive.jpg';
import manager from '../assets/manager.jpg';
import billing from '../assets/billing.jpg';
import sales from '../assets/sales.jpg';
import family from '../assets/family.jpg';
import clients from '../assets/clients.jpg';
import ScrollInView from './ScrollView';

const executiveData = {
    title:'For Executives',
    subtitle:'Designed Specifically for Enterprise Agencies',
    desc:'ClockInCare’s home care software solution is designed specifically for agency executives looking for a robust home care operating system that can be configured to your evolving needs and allow you to streamline operations and scale your business while keeping you and your team focused on what matters most – providing even better care.',
    items:[
        'Gain full control of operations',
        'Make data-driven decisions with custom reporting and analytics',
        'Stay HIPAA + EVV compliant',
        'Keep your data secure',
        'The ClockInCare operations platform is flexible to fit your unique needs and scalable',
        'Grow revenue',
        'Increase operational efficiency'
    ],
    img:executive,
    delay:1.0,
}
const mamangerData = {
    title: 'For Office Managers',
    subtitle: 'One Easy-to-Use Platform',
    desc: `ClockInCare’s all-encompassing home care software solution enables you to easily recruit and retain caregivers, manage your operations, and streamline your agency’s back-office and point-of-care operations within one site.`,
    items: [
        'Gain full control of operations',
        'Make data-driven decisions with custom reporting and analytics',
        'Stay HIPAA + EVV compliant',
        'Keep your data secure',
        'The ClockInCare operations platform is flexible to fit your unique needs and scalable',
        'Grow revenue',
        'Increase operational efficiency'
    ],
    img: manager, 
    delay: 1.0,
};

const schedulerData = {
    title: 'For Schedulers',
    subtitle: 'Schedule Faster & With Fewer Errors',
    desc: `With fewer clicks and a streamlined interface, you’ll be able to schedule your staff efficiently and accurately with ClockInCare’s caregiver scheduling software allowing you to focus on other tasks and responsibilities.`,
    items: [
        'Streamline the entire scheduling process',
        'Reduce tardiness and no-shows',
        'Match clients with best-fit caregivers',
        'Access real-time scheduling data and reports',
    ],
    img: sheduling,
    delay: 0.6,
};

const billingData = {
    title: 'For Billing',
    subtitle: 'Remain Cash Flow Healthy',
    desc: `From Private Pay to third-party billing, ClockInCare’s home health billing software ensures hassle-free billing for you and your clients.`,
    items: [
        'Send EVV-compliant visit data to Medicaid, VA, LTCi, and third-party payers',
        'Invoice private pay clients in-house',
        'Use one-click payment processing with rapid funding (ClockInCare Bill & Collect)',
        'Simplify VA billing with ClockInCare’s Full-Service VA Billing'
    ],
    img: billing,
    delay: 1.0
};

const salesMarketingData = {
    title: 'For Sales & Marketing',
    subtitle: 'Generate New Business & Manage Your Marketing Efforts With Ease',
    desc: `Convert leads faster and track the success of your campaigns, giving you the power to scale and grow your client base.`,
    items: [
        'Use our built-in CRM to manage contacts and convert leads faster',
        'Easily track relationships and connections in your community to manage your marketing efforts and ROI',
        'Perform assessments and sign company contracts within your ClockInCare site',
        'Measure the success of your marketing campaigns with in-depth custom reporting'
    ],
    img: sales, 
    delay: 1.2
};

const clientFamilyData = {
    title: 'For Clients + Families',
    subtitle: 'Transparency for Your Clients & Their Loved Ones',
    desc: `ClockInCare’s Client + Family Portal allows for transparency between the caregiver, agency, and the client’s family. Through the portal, clients can:`,
    items: [
        'View their care schedule',
        'Access and view their Care Plan',
        'Review visit notes',
        'View and pay invoices (Auto Pay, add/edit billing info)',
        'Contact the office directly'
    ],
    img: family,
    delay: 1.4
};

const Roles = () => {
    return (
        <section className="py-16 px-6 flex flex-col gap-20 bg-white overflow-hidden">
            <RoleContainer data={executiveData} alignment='left' />
            <RoleContainer data={mamangerData} alignment='right' />
            <RoleContainer data={schedulerData} alignment='left' />
            <RoleContainer data={billingData} alignment='right' />
            <RoleContainer data={salesMarketingData} alignment='left' />
            <RoleContainer data={clientFamilyData} alignment='right' />
        </section>
    )
}

export default Roles


const RoleContainer = ({data, alignment}) => {
    return(
        <div className={`max-w-6xl mx-auto `}>
            <div className={`w-full flex flex-col gap-10 ${alignment === 'left' ? 'lg:flex-row': 'lg:flex-row-reverse'} justify-between items-center `}>
                <div className="text-left w-[100%] lg:w-[50%]">
                    <ScrollInView direction="top" delay={data.delay + 0.2}>
                        <h2 className="text-2xl md:text-2xl font-bold mb-2 text-gray-900">
                            {data.title}
                        </h2>
                        <p className="text-gray-700 text-[16px] font-[700] text-lg leading-relaxed mb-4">{data.subtitle}</p>
                    </ScrollInView>
                    <ScrollInView direction={alignment} delay={data.delay + 0.2}>
                        <p className="text-gray-700 text-[16px] text-lg leading-relaxed mb-4">{data.desc}</p>
                    </ScrollInView>
                    <ScrollInView direction="bottom" delay={data.delay + 0.2}>
                        <ul className="list-disc list-inside space-y-2 text-gray-700 text-base mb-6">
                            {data.items.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))}
                        </ul>
                    </ScrollInView>
                </div>

                <ScrollInView direction={alignment === 'left' ? 'right':'left'} delay={data.delay + 0.2}>
                    <div className="flex w-full lg:w-[100%] justify-center">
                        <img 
                            src={data.img} 
                            alt="Solutions overview" 
                            className="h-70 rounded-xl shadow-lg object-cover"/>
                    </div>
                </ScrollInView>
            </div>  
        </div>
    )
}