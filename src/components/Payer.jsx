import { useRef, useEffect, useState } from 'react';
import { CheckCircle } from '@mui/icons-material';
import billing from '../assets/billing.jpg';
import sales from '../assets/sales.jpg';
import family from '../assets/family.jpg';
import ScrollInView from './ScrollView';

const medicaidData = {
    title: 'For Medicaid Payers',
    id:'medicaid',
    subtitle: 'Get Paid Faster and More Accurately',
    desc: 'Medicaid billing doesn’t have to be complicated. AxisCare’s home care billing software gives you the ability to easily bill Medicaid. Simply batch your visits and send them to your payers for reimbursement with the click of a button.',
    items: [
        'Electronic Visit Verification',
        'Authorization Tracking',
        'Utilization Reporting',
        'Faster Payments',
        'Medicaid Onboarding',
        'Remittance Tracking'
    ],
    img: billing,
    delay: 0.8
};

const vaData = {
    title: 'Full-Service Medicaid Billing',
    id:'veteran',
    subtitle: 'Full‑Service VA Billing & Advanced Funding',
    desc: 'If you’re looking for a simple, reliable solution for processing Medicaid claims, our team of experts can create and submit claims to the required portals, streamlining your billing process. From submissions to appeals, we will simplify a complicated system and take care of all the details to process clean Medicaid claims.',
    img: family,
    delay: 1.0
};

const privatePayData = {
    title: 'Veterans Affairs',
    id:'private',
    subtitle: 'Full-Service VA Billing for Home Care Agencies',
    desc: 'Let our team complete all your VA Billing needs, from setting up your clients’ billing tabs correctly to submissions and appeals. We take care of all the details to submit clean claims that will be paid every time.',
    items: [
        'Clearinghouse Integrations',
        'Advanced Payments',
        'Claim Reconciliation',
    ],
    img: sales,
    delay: 1.2
};

const ltciData = {
    title: 'Private Pay',
    id:'lctci',
    subtitle: 'Effortless Billing for You and Your Clients',
    desc: 'Invoice, process payments, and allow your clients to manage and access their payment information with ease.',
    items: [
        'Invoicing',
        'One-Click Payment Processing',
        'Rapid Funding',
        'Client + Family Payment Portal'
    ],
    img: billing,
    delay: 1.4
};


const Payers = () => {
    return (
        <section className="flex flex-col overflow-hidden">
            <LeftPayerContainer data={medicaidData} alignment="left" bg="bg-blue-600" text="text-white" />
            <RightPayerContainer data={vaData} alignment="right" bg="bg-white" text="text-gray-700" />
            <LeftPayerContainer data={privatePayData} alignment="left" bg="bg-green-600" text="text-white"/>
            <RightPayerContainer data={ltciData} alignment="right" bg="bg-white" text="text-gray-700"/>
        </section>
    );
};
export default Payers;


const ListItem = ({ item, textClass }) => (
    <div className={`flex items-start gap-2 ${textClass}`}>
        <CheckCircle className="text-green-300 mt-1" />
        <p className="text-base">{item}</p>
    </div>
);

const LeftPayerContainer = ({ data, alignment, bg, text }) => {
    const leftRef = useRef(null);
    const [leftHeight, setLeftHeight] = useState(0);

    useEffect(() => {
        if (leftRef.current) {
            setLeftHeight(leftRef.current.offsetHeight);
        }
    }, [data]);

    return (
        <div className="w-full h-auto" id={data.id}>
            <div className="flex flex-col lg:grid lg:grid-cols-2 grid-cols-1 h-auto">

                {/* Text Column - on the left */}
                <div ref={leftRef} className={`flex flex-col gap-4 p-6 overflow-hidden h-auto ${bg}`}>
                    <ScrollInView direction="left" delay={data.delay + 0.2}>
                        <h2 className={`text-2xl lg:text-4xl font-normal ${text} mb-4`}>
                            {data.title}
                        </h2>
                        <span className={`text-[14px] lg:text-[16px] font-normal ${text} mb-4`}>
                            {data.subtitle}
                        </span>
                        <p className={`${text} text-base mb-4`}>
                            {data.desc}
                        </p>
                    </ScrollInView>

                    {data.items && (
                        <ScrollInView direction="left" delay={data.delay + 0.3}>
                            <div className="space-y-3">
                                {data.items.map((item, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <CheckCircle className={`text-green-300`} />
                                        <p className={`${text} text-base`}>{item}</p>
                                    </div>
                                ))}
                            </div>
                        </ScrollInView>
                    )}

                    <ScrollInView direction="bottom" delay={data.delay + 0.4} distance={50}>
                        <button className={`mt-6 border-2 border-green-950 px-10 py-3 ${bg === 'bg-green-600' ? 'bg-blue-600' : 'bg-green-600'} text-white rounded-sm font-semibold hover:bg-white hover:text-gray-700 transition duration-500`}>
                            Ready To Learn More ?
                        </button>
                    </ScrollInView>
                </div>

                {/* Image Column - on the right */}
                <div className="flex items-center bg-blue-600 justify-center" style={{ height: leftHeight }}>
                    <ScrollInView direction="right" delay={data.delay + 0.2}>
                        <img src={data.img} alt="Payer solution visual" className="w-full lg:w-[50vw] h-full object-cover" />
                    </ScrollInView>
                </div>
            </div>
        </div>
    );
};


const RightPayerContainer = ({ data, alignment, bg, text }) => {
    return (
        <div className="w-full h-auto" id={data.id}>
            <div className="flex flex-col-reverse lg:grid lg:grid-cols-2">
                <div className="flex items-center justify-center bg-gray-50 border-t">
                    <ScrollInView direction="left" delay={data.delay + 0.2}>
                        <img src={data.img} alt="Payer overview" className="w-full h-full object-contain" />
                    </ScrollInView>
                </div>

                <div className={`flex flex-col gap-4 p-6 overflow-hidden ${bg}`}>
                    <ScrollInView direction="right" delay={data.delay + 0.2}>
                        <h2 className={`text-2xl lg:text-4xl font-normal ${text} mb-6`}>{data.title}</h2>
                        <span className={`text-[14px] lg:text-[16px] font-normal ${text} mb-6`}>{data.subtitle}</span>
                        <p className={`${text} text-base mb-4`}>{data.desc}</p>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={data.delay + 0.3}>
                        <div className="space-y-3">
                            {data.items && data.items.map((item, idx) => (
                                <ListItem key={idx} item={item} textClass={text} />
                            ))}
                        </div>
                    </ScrollInView>

                    <ScrollInView direction="bottom" distance={50} delay={data.delay + 0.4}>
                        <button className="mt-6 px-10 py-3 font-semibold text-white transition duration-500 bg-green-600 border-2 border-green-950 rounded-sm hover:bg-white hover:text-gray-700">
                            Ready To Learn More ?
                        </button>
                    </ScrollInView>
                </div>
            </div>
        </div>
    );
};
