import { CheckCircleOutline } from '@mui/icons-material';
import enterprice from '../assets/solution1.png';
import medium from '../assets/solution2.png';
import small from '../assets/solution3.png';
import ScrollInView from './ScrollView';

const data = {
    title:'Enterprise Agencies',
    id:'enterpriseAgency',
    count:"1,000+ Clients",
    desc:'Discover how ClockInCare can unleash the full potential of your enterprise home care agency. Our customizable solutions and one-click simplicity make managing your extensive client base seamless. We prioritize flexibility to ensure you can adapt and thrive in an ever-changing industry.',
    solutions:[
        {title:'Customizable Reporting:', desc:' Access key metrics across regions to make data-driven decisions.'},
        {title:'Streamline Payments:', desc:' Speed up billing and reduce inaccuracies across pay types.'},
        {title:'Multi-Location Management:', desc:' Securely manage branches with single sign-on visibility.'},
        {title:'Onboarding & Support:', desc:' Get expert migration help to go live smoothly and fast.'},
        {title:'Data Security:', desc:' End-to-end protection with encryption and backup protocols.'},
        {title:'Full-Service VA Billing:', desc:' We handle setup, submissions, and appeals for clean claims.'},
    ],
    img:enterprice
}

const mediumData = {
    title: 'Medium to Large Agencies',
    id:'largeAgency',
    count: '30–1,000 Clients',
    desc: 'Optimize your agency’s performance with tools built for growing home care businesses. ClockInCare combines ease of use with flexible features to improve care coordination and keep your operations running smoothly.',
    solutions: [
        { title: 'Effortless Compliance:', desc: 'Stay audit-ready with detailed documentation, custom forms, and reporting tools.' },
        { title: 'Billing Made Simple:', desc: 'Bill Medicaid, VA, LTCi, and more with faster, compliant claims processing.' },
        { title: 'Robust Reporting:', desc: 'Access 70+ built-in reports or create custom ones to track KPIs and performance.' },
        { title: 'Growth & Scalability:', desc: 'Use scalable tools designed to grow with your agency, not against it.' },
        { title: 'Easy Data Migration:', desc: 'Seamless onboarding and secure data transfer with expert support.' },
        { title: 'Built-In Marketing:', desc: 'Track community relationships and measure marketing ROI with ease.' },
    ],
    img: medium
};

const smallData = {
    title: 'Small Agencies',
    id:'smallAgency',
    count: 'Up to 30 Clients',
    desc: 'Simplify operations and deliver exceptional care with intuitive tools made for small home care agencies. AxisCare lets you focus on relationships while we handle the rest.',
    solutions: [
        { title: 'Scheduling Made Easy:', desc: 'Use drag-and-drop tools to create accurate schedules quickly and easily.' },
        { title: 'Effortless Compliance:', desc: 'Stay compliant with EVV and HIPAA using built-in regulatory tools.' },
        { title: 'Fast Payroll & Billing:', desc: 'Process payments and payroll in seconds right from the system.' },
        { title: 'Easy Applicant Tracking:', desc: 'Manage applicants efficiently with our Hireology integration.' },
        { title: 'One-Click Simplicity:', desc: 'Designed for ease of use by both admins and caregivers.' },
        { title: 'Dedicated Support:', desc: 'Access detailed training, guides, and a friendly support team.' },
    ],
    img: small
};

const SolutionFilterGrid = () => {
    return (
        <section className="py-16 flex items-center w-full  flex-col gap-20 overflow-hidden">
            <Agency data={data} alignment='left'  text='text-gray-700' />
            <Agency data={mediumData} alignment='right' text='text-white'/>
            <Agency data={smallData} alignment='left' text='text-gray-700' />
        </section>
    );
};

export default SolutionFilterGrid;


const Agency = ({data, alignment, text}) => {
    return(
        <div id={data.id} className={`overflow-hidden px-5 lg:px-30 ${alignment === 'right' && 'bg-[linear-gradient(to_bottom_right,#140536FF,#5519C4FF)]'} mx-auto `}>
            <div className='max-w-7xl'>
                <ScrollInView direction="top" className='pt-10' delay={0.1}>
                    <div className="text-center lg:mx-40">
                        <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2">
                            {data.count}
                        </p>
                        <h2 className={`text-3xl md:text-4xl ${text} font-bold `}>
                            {data.title}
                        </h2>
                        <p className={` ${text} text-[16px] text-lg leading-relaxed mb-4`}>{data.desc}</p>
                    </div>
                </ScrollInView>
                <div className={`flex flex-col pb-10 gap-10 ${alignment === 'left' ? 'lg:flex-row': 'lg:flex-row-reverse'} justify-between items-center `}>
                    <div className="text-left">

                        <ScrollInView direction={alignment} delay={0.6}>
                            <ul className={`list-disc list-inside space-y-2  ${text} text-base mb-6`}>
                                {data.solutions.map((item, index) => (
                                    <li key={index}><strong>{item.title}</strong>{item.desc}</li>
                                ))}
                                
                            </ul>
                        </ScrollInView>

                        <ScrollInView direction="bottom" delay={0.8}>
                            <button className="mt-4 px-6 py-3 bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-600 transition">
                                Explore More
                            </button>
                        </ScrollInView>
                    </div>

                    <ScrollInView direction={alignment === 'left' ? 'right':'left'} delay={0.6}>
                        <div className="flex w-[90vw] lg:w-[40vw] justify-center">
                            <img 
                                src={data.img} 
                                alt="Solutions overview" 
                                className="h-100 w-full rounded-xl shadow-lg object-cover"/>
                        </div>
                    </ScrollInView>
                </div>  
            </div>
        </div>
    )
}
