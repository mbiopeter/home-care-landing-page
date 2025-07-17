
import { useRef, useEffect, useState } from 'react';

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
    id:'executive',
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
    id:'manager',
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
    id:'scheduler',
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
    id:'billing',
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
    id:'sales',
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
    id:'clients',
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
        <section className="flex flex-col overflow-hidden">
            <LeftRoleContainer data={executiveData} alignment='left' bg='bg-blue-600' text='text-white' />
            <RightRoleContainer data={mamangerData} alignment='right' bg='bg-white' text='text-gray-700' />
            <LeftRoleContainer data={schedulerData} alignment='left' bg='bg-green-600' text='text-white' />
            <RightRoleContainer data={billingData} alignment='right' bg='bg-blue-600' text='text-white' />
            <LeftRoleContainer data={salesMarketingData} alignment='left' bg='bg-white' text='text-gray-700' />
            <RightRoleContainer data={clientFamilyData} alignment='right' bg='bg-green-600' text='text-white' />
        </section>
    )
}

export default Roles

const LeftRoleContainer = ({ data, alignment, bg, text }) => {
    const leftRef = useRef(null);
    const [leftHeight, setLeftHeight] = useState(0);

    useEffect(() => {
        if (leftRef.current) {
            setLeftHeight(leftRef.current.offsetHeight);
        }
    }, [data]);

    return (
        <div className="w-full overflow-hidden" id={data.id}>
            <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Left - Text Column */}
                <div
                    ref={leftRef}
                    className={`flex flex-col gap-5 overflow-hidden p-6 ${bg}`}>
                    <ScrollInView direction="left" delay={data.delay + 0.2}>
                        <h2 className={`text-2xl lg:text-4xl font-normal ${text} mb-6`}>
                            {data.title}
                        </h2>
                        <span className={`text-[14px] lg:text-[16px] font-normal ${text} mb-6`}>
                            {data.subtitle}
                        </span>
                    </ScrollInView>

                    <ScrollInView direction={alignment} delay={data.delay + 0.2}>
                        <p className={`text-base mb-6 ${text}`}>{data.desc}</p>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={data.delay + 0.2}>
                        {data.items && data.items.map((item, index) => (
                                <ul
                                    key={index}
                                    className="list-disc list-inside space-y-2 text-white text-base mb-6">
                                    <li className={`${text}`}>{item}</li>
                                </ul>
                            ))}
                    </ScrollInView>

                    <ScrollInView direction="bottom" delay={data.delay + 0.2} distance={50}>
                        <button
                            className={`mt-4 cursor-pointer border-2 border-green-950 px-10 py-3 ${
                                bg === 'bg-green-600' ? 'bg-blue-600' : 'bg-green-600'
                            } text-white rounded-sm font-semibold hover:bg-white hover:text-gray-700 transition duration-500`}>
                            Ready To Learn More ?
                        </button>
                    </ScrollInView>
                </div>

                {/* Right - Image Column */}
                <div
                    className="bg-gray-50 w-full lg:w-1/2 flex justify-center items-center"
                    style={{ height: leftHeight }}>
                    <ScrollInView className='w-full' direction={alignment === 'left' ? 'right' : 'left'} delay={data.delay + 0.2}>
                    <img
                        src={data.img}
                        alt="Solutions overview"
                        className="h-full w-full lg:min-w-[50vw] object-cover"
                    />
                    </ScrollInView>
                </div>
            </div>
        </div>
    );
};

const RightRoleContainer = ({ data, alignment, bg, text }) => {
    return (
        <div className="w-full h-auto " id={data.id}>
            <div className={`flex flex-col-reverse lg:grid lg:grid-cols-2 grid-cols-1 h-auto`}>

                {/* Image Column */}
                <div className="flex items-center justify-center bg-gray-50 border-t">
                    <ScrollInView direction={alignment === 'left' ? 'right' : 'left'} delay={data.delay + 0.2}>
                        <img
                            src={data.img}
                            alt="Solutions overview"
                            className="w-full h-full object-contain"/>
                    </ScrollInView>
                </div>

                    {/* Text Column */}
                    <div className={`flex flex-col gap-4 p-6 overflow-hidden h-auto ${bg}`}>
                        <ScrollInView direction="right" delay={data.delay + 0.2}>
                            <h2 className={`text-2xl lg:text-4xl font-normal ${text} mb-6`}>{data.title}</h2>
                            <span className={`text-[14px] lg:text-[16px] font-normal ${text} mb-6`}>{data.subtitle}</span>
                        </ScrollInView>

                        <ScrollInView direction={alignment} delay={data.delay + 0.2}>
                            <p className={`${text} text-base`}>
                                {data.desc}
                            </p>
                        </ScrollInView>

                        {data.items && (
                            <ScrollInView direction="left" delay={data.delay + 0.2}>
                                <ul className="list-disc list-inside space-y-2">
                                    {data.items && data.items.map((item, index) => (
                                        <li key={index} className={`${text} text-base`}>
                                                {item}
                                        </li>
                                    ))}
                                </ul>
                            </ScrollInView>
                        )}

                        <ScrollInView direction="bottom" delay={data.delay + 0.2} distance={50}>
                            <button className="mt-4 px-10 py-3 font-semibold text-white transition duration-500 bg-green-600 border-2 border-green-950 rounded-sm hover:bg-white hover:text-gray-700">
                                Ready To Learn More ?
                            </button>
                        </ScrollInView>
                    </div>
            </div>
        </div>
    );
};