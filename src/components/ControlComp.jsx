
import React from 'react';
import scheduling from '../assets/caregiverSchedule.jpg';
import billing from '../assets/billing.jpg';
import customForms from '../assets/customForms.jpg';
import payrollBilling from '../assets/payrollBilling.jpg';
import evvMedicaid from '../assets/evvMedicaid.jpg';
import businessReporting from '../assets/businessReporting.jpg';
import multiLocation from '../assets/multiLocation.jpg';
import complianceSecurity from '../assets/complianceSecurity.jpg';
import onboardingSupport from '../assets/onboardingSupport.jpg';

import ScrollInView from './ScrollView';

const schedulingData = {
    subtitle: 'One-Click Simplicity',
    desc: 'AxisCare’s home care software has been voted for its Ease of Use four years in a row by users. Day-to-day tasks are made easier and more efficient, requiring fewer clicks for your caregivers and office staff.',
    img: scheduling,
    delay: 1.0,
};

const billingData = {
    subtitle: 'Bill & Collect with Ease',
    desc: 'Bill your clients, schedule, and process payments without leaving your AxisCare site using our home care software. AxisCare Bill & Collect is the industry’s quickest way to streamline the acceptance and management of payments for home care agencies.',
    features: [
        'Reduced Fees',
        'Payment Security',
        'Real-Time Reporting',
        'Easy Reconciliation',
        'Next Day Funding',
        '24/7 Customer Support',
    ],
    img: billing,
    delay: 1.0,
};

const formsData = {
    subtitle: 'Customized Forms',
    desc: 'Gone are the days of paperwork and filing. AxisCare’s Custom Forms allows you to go digital by easily building customized intake forms, assessments, or care plans with auto-populating fields from your client’s profile. Your documents are kept secure and organized while saving you countless hours of documentation.',
    img: customForms,
    delay: 1.0,
};

const payrollBillingData = {
    subtitle: 'Payroll + Billing',
    desc: 'AxisCare Home Care Software is the most flexible and robust home health billing and payroll platform in the industry, allowing you to create custom rates and rules for each unique billing/payroll situation. Easily bill third-party payers such as Veterans Affairs, Long Term Care Insurance, and Medicaid all within your AxisCare site.',
    img: payrollBilling, 
    delay: 1.0,
};

const evvMedicaidData = {
    subtitle: 'Electronic Visit Verification + Medicaid Billing',
    desc: 'AxisCare’s GPS Mobile App allows caregivers to electronically clock in and out, automatically capturing the visit’s date, time, location, services rendered, and other necessary visit information to remain compliant. AxisCare’s EVV software allows you to easily send the required visit information to payers, helping you get paid faster.',
    img: evvMedicaid,
    delay: 1.0,
};

const reportingData = {
    subtitle: 'Make Data-Driven Decisions with Robust Reporting',
    desc: 'Collect, visualize, and analyze your data to gather relevant and actionable insights with AxisCare Business Intelligence, helping you make data-driven business decisions. Easily gain access to important metrics at both an organization and location-specific level such as:',
    features: [
        'Gross Revenue and Profit',
        'Hours Billed',
        'Active Clients',
        'Referral Source Statistics',
        'Converted Leads',
        'Caregiver Turnover Ratio'
    ],
    img: businessReporting,
    delay: 1.0,
};

const multiLocationData = {
    subtitle: 'Manage Your Business From One Secure Login',
    desc: 'Manage multiple locations/branches within one system, streamlining your processes and giving you full visibility into each location’s performance. Single sign-on capabilities allow you to log into each location’s site with one secure login.',
    img: multiLocation,
    delay: 1.0,
};

const complianceData = {
    subtitle: 'Maintain Compliance and Manage Data Securely',
    desc: 'The security of your data is our top priority. All data is encrypted according to industry regulations, and features such as multi-factor authentication and strict password requirements give you confidence that your data is safe and secure.',
    img: complianceSecurity,
    delay: 1.0,
};

const onboardingSupportData = {
    subtitle: 'Onboarding + Support for Multiple Locations',
    desc: 'When choosing AxisCare to be your strategic partner, your dedicated team of onboarding specialists will work closely with you to ensure your data is migrated quickly, accurately, and securely into your customizable home care software so you can start using the system as soon as possible. With one-on-one training for you and your staff, we ensure you’re comfortable before going live.',
    img: onboardingSupport,
    delay: 1.0,
};

const ControlComp = () => {
    return (
        <section className="flex flex-col overflow-hidden">
            <LeftToolContainer data={schedulingData} alignment='left' bg='bg-blue-600' text='text-white' />
            <RightToolContainer data={billingData} alignment='right' bg='bg-white' text='text-gray-700' />
            <LeftToolContainer data={formsData} alignment='left' bg='bg-green-600' text='text-white' />
            <RightToolContainer data={payrollBillingData} alignment='right' bg='bg-blue-600' text='text-white' />
            <LeftToolContainer data={evvMedicaidData} alignment='left' bg='bg-blue-600' text='text-white' />
            <RightToolContainer data={reportingData} alignment='right' bg='bg-white' text='text-gray-700' />
            <LeftToolContainer data={multiLocationData} alignment='left' bg='bg-green-600' text='text-white' />
            <RightToolContainer data={complianceData} alignment='right' bg='bg-blue-600' text='text-white' />
            <LeftToolContainer data={onboardingSupportData} alignment='left' bg='bg-blue-600' text='text-white' />
        </section>
    );
};

export default ControlComp


const LeftToolContainer = ({ data, alignment, bg, text }) => {
    return (
        <div className="w-full overflow-hidden">
            <div className={`grid grid-cols-1 lg:grid-cols-2`}>
                {/* Text Column */}
                <div className={` h-auto flex flex-col gap-5 overflow-hidden p-6  ${bg}`}>
                    <ScrollInView  direction="left" delay={data.delay + 0.2}>
                        <span className={`text-2xl lg:text-4xl font-normal ${text} mb-6`}>{data.subtitle}</span>
                    </ScrollInView>
                    <ScrollInView  direction="left" delay={data.delay + 0.3}>
                        <hr className={`w-30 border-none h-1 bg-blue-900 rounded-full  ${bg === 'bg-green-600'? 'bg-blue-600':'bg-green-600'}`} />
                    </ScrollInView>
                    <ScrollInView direction={alignment} delay={data.delay + 0.2}>
                        <p className={`text-base mb-6 ${text}`}>{data.desc}</p>
                    </ScrollInView>
                    <ScrollInView direction='left' delay={data.delay + 0.2}>
                        {data.features  && data.features.map((item, index) => (<ul className="list-disc list-inside space-y-2 text-white text-base mb-6">
                            <li className={`${text}`} key={index}>{item}</li>
                        </ul>))}
                    </ScrollInView>            
                    <ScrollInView direction="bottom" delay={data.delay + 0.2} distance={50}>
                        <button className={`mt-4 cursor-pointer border-2 border-green-950 px-10 py-3 ${bg === 'bg-green-600'? 'bg-blue-600':'bg-green-600'} text-white rounded-sm font-semibold hover:bg-white hover:text-gray-700 transition duration-500 `}>
                            Ready To Learn More ?
                        </button>
                    </ScrollInView>
                </div>

                {/* Image Column */}
                <div className="bg-gray-50 flex justify-center items-center ">
                    <ScrollInView direction={alignment === 'left' ? 'right' : 'left'} delay={data.delay + 0.2}>
                        <img 
                            src={data.img} 
                            alt="Solutions overview" 
                            className="min-h-full object-contain"/>
                    </ScrollInView>
                </div>
            </div>
        </div>
    );
};

const RightToolContainer = ({ data, alignment, bg, text }) => {
    return (
        <div className="w-full h-auto ">
            <div className={`flex flex-col-reverse lg:grid lg:grid-cols-2 grid-cols-1 h-auto`}>

                {/* Image Column */}
                <div className="flex items-center justify-center bg-gray-50 border-t">
                    <ScrollInView direction={alignment === 'left' ? 'right' : 'left'} delay={data.delay + 0.2}>
                        <img
                            src={data.img}
                            alt="Solutions overview"
                            className="w-full h-auto object-contain"/>
                    </ScrollInView>
                </div>

                    {/* Text Column */}
                    <div className={`flex flex-col gap-4 p-6 overflow-hidden h-auto ${bg}`}>
                        <ScrollInView direction="right" delay={data.delay + 0.2}>
                            <span className={`text-2xl lg:text-4xl font-normal ${text}`}>
                                {data.subtitle}
                            </span>
                        </ScrollInView>
                        <ScrollInView  direction="right" delay={data.delay + 0.3}>
                            <hr className={`w-30 border-none h-1 bg-blue-900 rounded-full  ${bg === 'bg-green-600'? 'bg-blue-600':'bg-green-600'}`} />
                        </ScrollInView>
                        <ScrollInView direction={alignment} delay={data.delay + 0.2}>
                            <p className={`${text} text-base`}>
                                {data.desc}
                            </p>
                        </ScrollInView>

                        {data.features && (
                            <ScrollInView direction="left" delay={data.delay + 0.2}>
                                <ul className="list-disc list-inside space-y-2">
                                    {data.features.map((item, index) => (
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
