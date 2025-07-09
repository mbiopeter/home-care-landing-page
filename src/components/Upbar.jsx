import React, { useState } from 'react';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import SearchIcon from '@mui/icons-material/Search';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LoginIcon from '@mui/icons-material/Login';
import CloseIcon from '@mui/icons-material/Close';
import { Link } from 'react-router-dom';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import homecare1 from '../assets/homecare1.jpg';
import MenuIcon from '@mui/icons-material/Menu';

const menuItems = [
    { title: 'Why Clockincare',route:'/' }, { title: 'Solutions', route:'/solutions' }, { title: 'Products & Services', route:'/products' }, { title: 'Resources',route:'/resources' }, { title: 'Company',route:'/company' }
];


const Upbar = ({visible }) => {
    const [activeMenu, setActiveMenu] = useState(null);
    const [isSearch, setIsSearch] = useState(false);
    const [openMenu, setOpenMenu] = useState(false);

    const renderDropDown = () => {
        return (
            activeMenu === 'Why Clockincare' ? <WhyClockInCare /> :
            activeMenu === 'Solutions' ? <Solutions /> :
            activeMenu === 'Products & Services' ? <Services /> :
            activeMenu === 'Resources' ? <Resources /> :
            activeMenu === 'Company' ? <Company /> :
            null
        )
    }

    return (
        <div className={`fixed top-0 left-0 w-full z-50 bg-white transition-transform duration-300 ease-in-out ${visible ? 'translate-y-0' : '-translate-y-full'}`}>
            <div className="hidden lg:flex justify-between items-center px-6 py-2 text-[13px]">
                {isSearch ? <div className='w-full flex flex-row items-center justify-between'>
                    <div className='w-[95%] border shadow-md border-gray-500 flex flex-row items-center'>
                        <input type="text" placeholder='Search...' className='text-gray-700 outline-none text-[15px] px-4 py-2 bg-white w-[90%] placeholder:text-gray-700' />
                        <button className='text-[15px] border-l border-l-green-700  py-2 text-white font-bold cursor-pointer w-[10%] bg-blue-900'>Search</button>
                    </div>
                    <CloseIcon onClick={() => setIsSearch(false)} sx={{ fontSize: 38 }} className='cursor-pointer text-gray-700' />
                </div>
                    : <>
                        <div className="flex space-x-3 items-center">
                            <button className="bg-gray-700 hover:bg-blue-900 cursor-pointer text-white px-4 py-2 text-[14px]">
                                REQUEST A DEMO
                            </button>
                            <span className="text-gray-700 text-[16px] cursor-pointer hover:underline">SUMMIT</span>
                        </div>
                        <div className="flex text-[16px] font-[300] space-x-6 items-center text-gray-700">
                            <div className="flex items-center space-x-1 cursor-pointer hover:text-blue-700">
                                <HeadsetMicIcon sx={{ fontSize: 22 }} />
                                <span>Customer Support</span>
                            </div>
                            <div className="flex items-center space-x-1 cursor-pointer hover:text-blue-700">
                                <LoginIcon sx={{ fontSize: 22 }} />
                                <span>Customer Login</span>
                            </div>
                            <SearchIcon onClick={() => setIsSearch(true)} sx={{ fontSize: 28 }} className="cursor-pointer hover:text-blue-700" />
                        </div>
                    </>}
            </div>

            {/* Main nav */}
            <div className="hidden sticky top-0 left-0 lg:flex justify-between items-center px-6 h-15 border-t border-gray-400 text-sm  z-10">
                <div className="text-2xl font-bold text-gray-800">
                    Clockincare<span className="text-blue-600">®</span>
                </div>
                <div className="flex text-[16px] h-full space-x-6  text-gray-700">
                    {menuItems.map((item, index) => (
                        <div
                            key={index}
                            className="flex h-full py-3 items-center space-x-[2px] cursor-pointer hover:text-blue-700 relative"
                            onMouseEnter={() => setActiveMenu(item.title)}
                            onMouseLeave={() => setActiveMenu(null)}>
                            <Link to={item.route}>{item.title}</Link>
                            <KeyboardArrowDownIcon sx={{ fontSize: 18 }} />
                        </div>
                    ))}
                </div>
            </div>

            {/* dropdown */}
            <div
                className={`hidden lg:block absolute z-10 left-0 top-full w-full bg-white shadow-md transition-opacity duration-1000 ${activeMenu !== null ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onMouseEnter={() => setActiveMenu(activeMenu)}
                onMouseLeave={() => setActiveMenu(null)}>
                {activeMenu !== null && (
                    <div className='w-full h-auto'>
                        {renderDropDown()}
                    </div>
                )}
            </div>

            {/**Mobile upbar */}
            <MobileUpBar openMenu={openMenu} setOpenMenu={setOpenMenu} />

            {/* Colored border bottom */}
            <div className="hidden  lg:block h-[4px]" style={{ background: 'linear-gradient(to right,rgb(198, 63, 137), #00a6ce)', }}></div>
        </div>
    );
};

export default Upbar;

const WhyClockInCare = () => {
    const whyData = [
        {
            title: "Advancing Care Together",
            desc: "Become a part of North America’s most comprehensive care collaboration network.",
            route: "/care-together"
        },
        {
            title: "Care Transitions",
            desc: "We’re helping eliminate blindspots in healthcare to enable seamless care transitions.",
            route: "/care-transitions"
        },
        {
            title: "Care Outcomes",
            desc: "We’re helping eliminate risks with key insights at the right time.",
            route: "/care-outcomes"
        },
        {
            title: "Financial Health",
            desc: "We’re helping eliminate inaccuracies to improve financial health with real-time data and actionable insights.",
            route: "/financial-health"
        },
        {
            title: "Future Innovation",
            desc: "We’re helping eliminate boundaries to connect people and data in order to help drive innovation for the future of healthcare.",
            route: "/future-innovation"
        },
        {
            title: "Advocacy & Government Affairs",
            desc: "We’re here to advocate for change that removes roadblocks and inspires a better healthcare system.",
            route: "/advocacy-government-affairs"
        }
    ];
    return (
        <div className='w-[80%] max-h-[70vh] py-7 gap-5 px-15  flex flex-col flex-wrap'>
            <span className='text-gray-700'>Why ClockInCare</span>
            {whyData.map((item, index) => (<div className='pt-3 max-w-1/2 flex flex-col gap-1'>
                <Link to={item.route} className='text-[16px] text-blue-400 font-semibold hover:underline transition-all duration-200'>{item.title}</Link>
                <span className='text-[14px] text-gray-600'>{item.desc}</span>
            </div>))}
        </div>
    )
}

const Solutions = () => {
    const solutions = [
        {
            title: "Skilled Nursing",
            desc: [
                { desc: "Integrate clinical, financial, and operational data seamlessly.", route: "/skilled-nursing/data-integration" },
                { desc: "Reduce hospital readmissions through predictive analytics.", route: "/skilled-nursing/readmissions" },
                { desc: "Streamline documentation and reporting for staff efficiency.", route: "/skilled-nursing/documentation" },
                { desc: "Enhance resident safety with proactive care alerts.", route: "/skilled-nursing/safety" },
                { desc: "Support compliance with evolving healthcare regulations.", route: "/skilled-nursing/compliance" },
                { desc: "Facilitate better communication across multidisciplinary teams.", route: "/skilled-nursing/communication" },
                { desc: "Drive measurable improvements in quality care metrics.", route: "/skilled-nursing/quality" }
            ],
            route: "/skilled-nursing"
        },
        {
            title: "Senior Living",
            desc: [
                { desc: "Create a safer, more engaging environment for residents.", route: "/senior-living/safety" },
                { desc: "Improve coordination among caregivers and departments.", route: "/senior-living/coordination" },
                { desc: "Empower staff with mobile tools and real-time insights.", route: "/senior-living/mobile-tools" },
                { desc: "Strengthen family trust through transparent communication.", route: "/senior-living/family-communication" },
                { desc: "Streamline move-in processes and resident assessments.", route: "/senior-living/move-in" },
                { desc: "Maintain high occupancy rates with data-driven marketing.", route: "/senior-living/occupancy" },
                { desc: "Support personalized care plans that adapt to residents’ needs.", route: "/senior-living/care-plans" }
            ],
            route: "/senior-living"
        },
        {
            title: "Providers",
            desc: [
                { desc: "Consolidate patient histories from multiple sources into one view.", route: "/providers/patient-history" },
                { desc: "Equip clinicians with real-time data at the point of care.", route: "/providers/real-time-data" },
                { desc: "Reduce administrative burden through automated workflows.", route: "/providers/automation" },
                { desc: "Enhance coordination across inpatient and outpatient services.", route: "/providers/care-coordination" },
                { desc: "Drive informed decision-making with predictive analytics.", route: "/providers/analytics" },
                { desc: "Strengthen patient engagement with digital communication tools.", route: "/providers/patient-engagement" },
                { desc: "Enable faster billing and claims processing for better revenue cycles.", route: "/providers/revenue-cycle" }
            ],
            route: "/providers"
        },
        {
            title: "Health Plans",
            route: "/health-plans"
        },
        {
            title: "Hospital Associations",
            route: "/hospital-associations"
        },
        {
            title: "Health Information Exchange (HIE)",
            route: "/health-information-exchange"
        },
        {
            title: "Federal Government",
            route: "/federal-government"
        },
        {
            title: "State Government",
            route: "/state-government"
        },
        {
            title: "Life Sciences",
            route: "/life-sciences"
        },
        {
            title: "CCRC",
            route: "/ccrc"
        },
        {
            title: "Pharmacy",
            route: "/pharmacy"
        },
        {
            title: "Group Home",
            route: "/group-home"
        },
        {
            title: "Practice Groups",
            desc: [
                { desc: "Standardize clinical workflows across multiple specialties.", route: "/practice-groups/workflows" },
                { desc: "Manage scheduling and appointments with advanced tools.", route: "/practice-groups/scheduling" },
                { desc: "Support value-based care with integrated quality tracking.", route: "/practice-groups/value-care" },
                { desc: "Facilitate secure sharing of patient data and test results.", route: "/practice-groups/data-sharing" },
                { desc: "Reduce costs through centralized billing and coding systems.", route: "/practice-groups/billing" },
                { desc: "Strengthen patient relationships via tailored communications.", route: "/practice-groups/patient-relations" },
                { desc: "Improve outcomes with performance dashboards and KPIs.", route: "/practice-groups/performance" }
            ],
            route: "/practice-groups"
        },
        {
            title: "Marketplace & Partnership",
            desc: [
                { desc: "Access a curated network of top healthcare technology vendors.", route: "/marketplace-partnership/vendors" },
                { desc: "Easily integrate third-party applications into existing systems.", route: "/marketplace-partnership/integration" },
                { desc: "Foster innovation through collaborative development initiatives.", route: "/marketplace-partnership/innovation" },
                { desc: "Expand service offerings with specialized marketplace solutions.", route: "/marketplace-partnership/solutions" },
                { desc: "Create tailored experiences for patients and care teams.", route: "/marketplace-partnership/experiences" },
                { desc: "Leverage shared data for research and continuous improvement.", route: "/marketplace-partnership/research" },
                { desc: "Build a flexible tech ecosystem that grows with your organization.", route: "/marketplace-partnership/ecosystem" }
            ],
            route: "/marketplace-partnership"
        }
    ];

    const [activeSolution, setActiveSolution] = useState({
        title: "Skilled Nursing",
        desc: [
            { desc: "Integrate clinical, financial, and operational data seamlessly.", route: "/skilled-nursing/data-integration" },
            { desc: "Reduce hospital readmissions through predictive analytics.", route: "/skilled-nursing/readmissions" },
            { desc: "Streamline documentation and reporting for staff efficiency.", route: "/skilled-nursing/documentation" },
            { desc: "Enhance resident safety with proactive care alerts.", route: "/skilled-nursing/safety" },
            { desc: "Support compliance with evolving healthcare regulations.", route: "/skilled-nursing/compliance" },
            { desc: "Facilitate better communication across multidisciplinary teams.", route: "/skilled-nursing/communication" },
            { desc: "Drive measurable improvements in quality care metrics.", route: "/skilled-nursing/quality" }
        ],
        route: "/skilled-nursing"
    })

    return (
        <div className='w-full max-h-[80vh] py-7 gap-5 px-15 flex flex-row'>
            <div className='border-r w-1/4 flex flex-col gap-1 border-r-gray-500'>
                <div className='pb-4'>
                    <span className='gray-700 text-[14px] text-gray-700'>Solutions</span>
                </div>
                {solutions.map((item, index) => (
                    <div
                        onMouseEnter={() => setActiveSolution(item)}
                        key={index} className="flex flex-row items-center gap-2">
                        <Link to={item.route} className="group relative text-[15px] text-gray-700 hover:text-blue-600 hover:tracking-wider cursor-pointer transition-all duration-200">
                            {item.title}
                            {item.desc && (<span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out" />)}
                        </Link>
                        {item.desc && (
                            <ArrowForwardIosIcon className="text-gray-700 group-hover:text-blue-600" sx={{ fontSize: 13, marginTop: '2px' }} />)}
                    </div>
                ))}

            </div>

            <div className='w-1/2'>
                {Array.isArray(activeSolution.desc) && <div className='flex flex-col max-h-[40vh] flex-wrap gap-3'>
                    <div className='pb-4'>
                        <span className='gray-700 text-[14px] text-gray-700'>{activeSolution.title}</span>
                    </div>
                    {activeSolution.desc.map((item, index) => (
                        <div className='max-w-1/2'>
                            <Link to={item.route} className='text-[16px] text-gray-700 hover:underline'>{item.desc}</Link>
                        </div>

                    ))}
                </div>}
            </div>

            <div className='w-1/5 flex flex-col gap-4 justify-end h-full'>
                <div className='w-[80%] flex flex-col gap-3 ml-10'>
                    <span className='text-gray-700 flex justify-end'>ClockInCare Marketplace</span>
                    <div className='w-full overflow-hidden rounded-sm flex justify-end'>
                        <img src={homecare1} className='object-cover ' />
                    </div>
                    <div className='w-full flex justify-end '>
                        <span className='text-[16px] text-gray-700'>Maximize the power of your EHR with integrated third-party solutions. See how integration can drive efficiency.</span>
                    </div>
                    <div className='flex flex-row items-cente gap-2'>
                        <Link to='/more' className='text-[16px] text-blue-500 cursor-pointer hover:underline'>Learn More</Link>
                        <ArrowForwardIosIcon className='mt-1 text-blue-500' sx={{ fontSize: 16 }} />
                    </div>
                </div>
            </div>
        </div>
    )
}

const Services = () => {
    const products = [
        {
            title: "Skilled Nursing",
            desc: [
                { desc: "Integrate clinical, financial, and operational data seamlessly.", route: "/products/skilled-nursing/data-integration" },
                { desc: "Reduce hospital readmissions through predictive analytics.", route: "/products/skilled-nursing/readmissions" },
                { desc: "Streamline documentation and reporting for staff efficiency.", route: "/products/skilled-nursing/documentation" },
                { desc: "Enhance resident safety with proactive care alerts.", route: "/products/skilled-nursing/safety" },
                { desc: "Support compliance with evolving healthcare regulations.", route: "/products/skilled-nursing/compliance" },
                { desc: "Facilitate better communication across multidisciplinary teams.", route: "/products/skilled-nursing/communication" },
                { desc: "Drive measurable improvements in quality care metrics.", route: "/products/skilled-nursing/quality" }
            ],
            route: "/products/skilled-nursing"
        },
        {
            title: "Senior Living",
            desc: [
                { desc: "Create a safer, more engaging environment for residents.", route: "/products/senior-living/safety" },
                { desc: "Improve coordination among caregivers and departments.", route: "/products/senior-living/coordination" },
                { desc: "Empower staff with mobile tools and real-time insights.", route: "/products/senior-living/mobile-tools" },
                { desc: "Strengthen family trust through transparent communication.", route: "/products/senior-living/family-communication" },
                { desc: "Streamline move-in processes and resident assessments.", route: "/products/senior-living/move-in" },
                { desc: "Maintain high occupancy rates with data-driven marketing.", route: "/products/senior-living/occupancy" },
                { desc: "Support personalized care plans that adapt to residents’ needs.", route: "/products/senior-living/care-plans" }
            ],
            route: "/products/senior-living"
        },
        {
            title: "Hospital & Health Systems",
            desc: [
                { desc: "Integrate enterprise-wide data into unified dashboards.", route: "/products/hospitals/data-integration" },
                { desc: "Enable care team collaboration across facilities.", route: "/products/hospitals/teamwork" },
                { desc: "Monitor outcomes with real-time clinical analytics.", route: "/products/hospitals/analytics" },
                { desc: "Improve patient throughput with workflow optimization.", route: "/products/hospitals/throughput" },
                { desc: "Ensure interoperability across EMRs and external systems.", route: "/products/hospitals/interoperability" },
                { desc: "Strengthen security and HIPAA compliance efforts.", route: "/products/hospitals/security" }
            ],
            route: "/products/hospitals"
        },
        {
            title: "ACO & Risk Bearing Providers",
            desc: [
                { desc: "Track shared savings and cost benchmarks.", route: "/products/aco/cost-tracking" },
                { desc: "Align care delivery with quality measures.", route: "/products/aco/quality-measures" },
                { desc: "Coordinate care transitions to reduce duplications.", route: "/products/aco/care-coordination" },
                { desc: "Enable data-driven population health strategies.", route: "/products/aco/population-health" },
                { desc: "Access predictive insights for high-risk patients.", route: "/products/aco/predictive-analytics" }
            ],
            route: "/products/aco"
        },
        {
            title: "Health Plans",
            desc: [
                { desc: "Streamline member management and engagement.", route: "/products/health-plans/member-management" },
                { desc: "Gain insight into network performance and cost drivers.", route: "/products/health-plans/network-performance" },
                { desc: "Enhance utilization review and authorization workflows.", route: "/products/health-plans/utilization-review" },
                { desc: "Enable risk stratification and case management.", route: "/products/health-plans/risk-stratification" },
                { desc: "Improve value-based care alignment with providers.", route: "/products/health-plans/value-care" }
            ],
            route: "/products/health-plans"
        },
        {
            title: "Government",
            desc: [
                { desc: "Support public health data integration and reporting.", route: "/products/government/data-integration" },
                { desc: "Improve transparency and program accountability.", route: "/products/government/oversight" },
                { desc: "Ensure compliance with state and federal mandates.", route: "/products/government/compliance" },
                { desc: "Enable coordination across agencies and stakeholders.", route: "/products/government/coordination" },
                { desc: "Support Medicaid and Medicare population programs.", route: "/products/government/medicaid-programs" }
            ],
            route: "/products/government"
        },
        {
            title: "CCRC",
            desc: [
                { desc: "Unify records across independent, assisted, and skilled care.", route: "/products/ccrc/unified-records" },
                { desc: "Track transitions in level of care with continuity.", route: "/products/ccrc/transitions" },
                { desc: "Optimize operational efficiency and occupancy rates.", route: "/products/ccrc/efficiency" },
                { desc: "Customize care plans based on resident goals.", route: "/products/ccrc/care-plans" },
                { desc: "Improve resident satisfaction through engagement tools.", route: "/products/ccrc/engagement" }
            ],
            route: "/products/ccrc"
        },
        {
            title: "Pharmacy",
            desc: [
                { desc: "Ensure accurate, timely medication dispensing and tracking.", route: "/products/pharmacy/dispensing" },
                { desc: "Integrate with EHRs to reduce prescription errors.", route: "/products/pharmacy/integration" },
                { desc: "Automate refill requests and medication reconciliation.", route: "/products/pharmacy/refills" },
                { desc: "Support formulary compliance and utilization management.", route: "/products/pharmacy/formulary" },
                { desc: "Enhance adherence tracking and patient outreach.", route: "/products/pharmacy/adherence" }
            ],
            route: "/products/pharmacy"
        },
        {
            title: "Group Home",
            desc: [
                { desc: "Track individualized service plans and documentation.", route: "/products/group-home/isp" },
                { desc: "Support staff scheduling and training compliance.", route: "/products/group-home/scheduling" },
                { desc: "Enhance resident safety and incident reporting.", route: "/products/group-home/safety" },
                { desc: "Enable collaboration with families and case managers.", route: "/products/group-home/communication" },
                { desc: "Simplify audits with centralized data access.", route: "/products/group-home/audits" }
            ],
            route: "/products/group-home"
        },
        {
            title: "Practice Groups",
            desc: [
                { desc: "Standardize clinical workflows across specialties.", route: "/products/practice-groups/workflows" },
                { desc: "Manage scheduling and appointments efficiently.", route: "/products/practice-groups/scheduling" },
                { desc: "Support value-based care with performance tracking.", route: "/products/practice-groups/performance" },
                { desc: "Enable secure sharing of patient data.", route: "/products/practice-groups/data-sharing" },
                { desc: "Streamline billing and coding operations.", route: "/products/practice-groups/billing" },
                { desc: "Improve patient relationships with tailored outreach.", route: "/products/practice-groups/patient-engagement" }
            ],
            route: "/products/practice-groups"
        }
    ];


    const [activeProduct, setActiveProduct] = useState({
        title: "EHR Software",
        desc: [
            { desc: "Manage patient records with customizable workflows.", route: "/products/ehr/workflows" },
            { desc: "Improve documentation with voice and template tools.", route: "/products/ehr/documentation" },
            { desc: "Support regulatory compliance with built-in alerts.", route: "/products/ehr/compliance" },
            { desc: "Enable real-time collaboration between providers.", route: "/products/ehr/collaboration" },
            { desc: "Boost efficiency with automated task management.", route: "/products/ehr/automation" },
            { desc: "Securely store and access clinical data anytime.", route: "/products/ehr/security" }
        ],
        route: "/products/ehr"
    });

    return (
        <div className='w-full max-h-[80vh] py-7 gap-5 px-15 flex flex-row'>
            <div className='border-r w-1/4 flex flex-col gap-1 border-r-gray-500'>
                <div className='pb-4'>
                    <span className='gray-700 text-[14px] text-gray-700'>Products & Services</span>
                </div>
                {products.map((item, index) => (
                    <div
                        onMouseEnter={() => setActiveProduct(item)}
                        key={index}
                        className="flex flex-row items-center gap-2">
                        <Link
                            to={item.route}
                            className="group relative text-[15px] text-gray-700 hover:text-blue-600 hover:tracking-wider cursor-pointer transition-all duration-200">
                            {item.title}
                            {item.desc && (
                                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out" />
                            )}
                        </Link>
                        {item.desc && (
                            <ArrowForwardIosIcon className="text-gray-700 group-hover:text-blue-600" sx={{ fontSize: 13, marginTop: '2px' }} />
                        )}
                    </div>
                ))}
            </div>

            <div className='w-[65%]'>
                {Array.isArray(activeProduct.desc) && (
                    <div className='flex flex-col max-h-[40vh] flex-wrap gap-3'>
                        <div className='pb-4'>
                            <span className='gray-700 text-[14px] text-gray-700'>{activeProduct.title}</span>
                        </div>
                        {activeProduct.desc.map((item, index) => (
                            <div key={index} className='max-w-1/2'>
                                <Link to={item.route} className='text-[16px] text-gray-700 hover:underline'>{item.desc}</Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const Resources = () => {
    const resources = [
        {
            title: "Blog",
            route: "/resources/blog"
        },
        {
            title: "Resource Center",
            desc: [
                { desc: "Training", route: "/resources/resource-center/training" },
                { desc: "Events and Webinars", route: "/resources/resource-center/events" },
                { desc: "Customer Stories", route: "/resources/resource-center/customer-stories" },
                { desc: "Pulse Customer Community", route: "/resources/resource-center/community" },
                { desc: "Technical Specifications", route: "/resources/resource-center/technical-specs" },
                { desc: "Canadian Billing Enhancements", route: "/resources/resource-center/canadian-billing" }
            ],
            route: "/resources/resource-center"
        },
        {
            title: "Pulse Customer Community",
            route: "/resources/pulse-community"
        },
        {
            title: "Training",
            route: "/resources/training"
        },
        {
            title: "Events and Webinars",
            route: "/resources/events"
        },
        {
            title: "Customer Stories",
            route: "/resources/customer-stories"
        },
        {
            title: "Technical Specifications",
            route: "/resources/technical-specs"
        },
        {
            title: "Canadian Billing Enhancements",
            route: "/resources/canadian-billing"
        },
        {
            title: "Brands",
            route: "/resources/brands"
        }
    ];

    const [activeResource, setActiveResource] = useState({
        title: "Resource Center",
        desc: [
            { desc: "Training", route: "/resources/resource-center/training" },
            { desc: "Events and Webinars", route: "/resources/resource-center/events" },
            { desc: "Customer Stories", route: "/resources/resource-center/customer-stories" },
            { desc: "Pulse Customer Community", route: "/resources/resource-center/community" },
            { desc: "Technical Specifications", route: "/resources/resource-center/technical-specs" },
            { desc: "Canadian Billing Enhancements", route: "/resources/resource-center/canadian-billing" }
        ],
        route: "/resources/resource-center"
    });

    return (
        <div className='w-full max-h-[80vh] py-7 gap-5 px-15 flex flex-row'>
            {/* Left Menu */}
            <div className='border-r w-1/4 flex flex-col gap-1 border-r-gray-500'>
                <div className='pb-4'>
                    <span className='gray-700 text-[14px] text-gray-700'>Categories</span>
                </div>
                {resources.map((item, index) => (
                    <div
                        onMouseEnter={() => item.desc && setActiveResource(item)}
                        key={index}
                        className="flex flex-row items-center gap-2">
                        <Link
                            to={item.route}
                            className="group relative text-[15px] text-gray-700 hover:text-blue-600 hover:tracking-wider cursor-pointer transition-all duration-200">
                            {item.title}
                            {item.desc && (
                                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out" />
                            )}
                        </Link>
                        {item.desc && (
                            <ArrowForwardIosIcon className="text-gray-700 group-hover:text-blue-600" sx={{ fontSize: 13, marginTop: '2px' }} />
                        )}
                    </div>
                ))}
            </div>

            {/* Center Submenu */}
            <div className='w-1/2'>
                {Array.isArray(activeResource.desc) && (
                    <div className='flex flex-col max-h-[40vh] flex-wrap gap-3'>
                        <div className='pb-4'>
                            <span className='gray-700 text-[14px] text-gray-700'>{activeResource.title}</span>
                        </div>
                        {activeResource.desc.map((item, index) => (
                            <div key={index} className='max-w-1/2'>
                                <Link to={item.route} className='text-[16px] text-gray-700 hover:underline'>
                                    {item.desc}
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Right Section */}
            <div className='w-1/5 flex flex-col gap-4 justify-end h-full'>
                <div className='w-[80%] flex flex-col gap-3 ml-10'>
                    <span className='text-gray-700 flex justify-end'>Explore Knowledge Hub</span>
                    <div className='w-full overflow-hidden rounded-sm flex justify-end'>
                        <img src={homecare1} alt="Resources" className='object-cover' />
                    </div>
                    <div className='w-full flex justify-end'>
                        <span className='text-[16px] text-gray-700'>
                            Discover tools, stories, and insights to help you get more from your solutions.
                        </span>
                    </div>
                    <div className='flex flex-row items-center gap-2'>
                        <Link to='/resources/learn-more' className='text-[16px] text-blue-500 cursor-pointer hover:underline'>Learn More</Link>
                        <ArrowForwardIosIcon className='mt-1 text-blue-500' sx={{ fontSize: 16 }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

const Company = () => {
    const companySections = [
        {
            title: "About Us",
            desc: [
                { desc: "Who We Are", route: "/company/about/who-we-are" },
                { desc: "Our Mission & Values", route: "/company/about/mission-values" },
                { desc: "Leadership Team", route: "/company/about/leadership" },
                { desc: "History & Milestones", route: "/company/about/history" },
                { desc: "Social Impact", route: "/company/about/social-impact" }
            ],
            route: "/company/about"
        },
        {
            title: "Life at PointClickCare",
            route: "/company/life-at-pcc"
        },
        {
            title: "Careers Portal",
            route: "/company/careers"
        },
        {
            title: "Contact Us",
            route: "/company/contact"
        },
        {
            title: "Newsroom",
            route: "/company/newsroom"
        },
        {
            title: "Partner Exchange",
            route: "/company/partners"
        },
        {
            title: "Academic Alliance",
            route: "/company/academic-alliance"
        },
        {
            title: "Certifications",
            route: "/company/certifications"
        },
        {
            title: "Costs",
            route: "/company/costs"
        },
        {
            title: "PointClickCare Shop",
            route: "/company/shop"
        }
    ];

    const [activeCompanySection, setActiveCompanySection] = useState({
        title: "About Us",
        desc: [
            { desc: "Who We Are", route: "/company/about/who-we-are" },
            { desc: "Our Mission & Values", route: "/company/about/mission-values" },
            { desc: "Leadership Team", route: "/company/about/leadership" },
            { desc: "History & Milestones", route: "/company/about/history" },
            { desc: "Social Impact", route: "/company/about/social-impact" }
        ],
        route: "/company/about"
    });

    return (
        <div className='w-full max-h-[80vh] py-7 gap-5 px-15 flex flex-row'>
            {/* Left Navigation */}
            <div className='border-r w-1/4 flex flex-col gap-1 border-r-gray-500'>
                <div className='pb-4'>
                    <span className='text-[14px] text-gray-700'>Company</span>
                </div>
                {companySections.map((item, index) => (
                    <div
                        onMouseEnter={() => item.desc && setActiveCompanySection(item)}
                        key={index}
                        className="flex flex-row items-center gap-2">
                        <Link
                            to={item.route}
                            className="group relative text-[15px] text-gray-700 hover:text-blue-600 hover:tracking-wider cursor-pointer transition-all duration-200">
                            {item.title}
                            {item.desc && (
                                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-blue-400 group-hover:w-full transition-all duration-300 ease-in-out" />
                            )}
                        </Link>
                        {item.desc && (
                            <ArrowForwardIosIcon className="text-gray-700 group-hover:text-blue-600" sx={{ fontSize: 13, marginTop: '2px' }} />
                        )}
                    </div>
                ))}
            </div>

            {/* Center Detail Section */}
            <div className='w-1/2'>
                {Array.isArray(activeCompanySection.desc) && (
                    <div className='flex flex-col max-h-[40vh] flex-wrap gap-3'>
                        <div className='pb-4'>
                            <span className='text-[14px] text-gray-700'>{activeCompanySection.title}</span>
                        </div>
                        {activeCompanySection.desc.map((item, index) => (
                            <div key={index} className='max-w-1/2'>
                                <Link to={item.route} className='text-[16px] text-gray-700 hover:underline'>
                                    {item.desc}
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const upbarData = {
    'Why Clockincare': [
        {
            title: "Advancing Care Together",
            desc: "Become a part of North America’s most comprehensive care collaboration network.",
            route: "/care-together"
        },
        {
            title: "Care Transitions",
            desc: "We’re helping eliminate blindspots in healthcare to enable seamless care transitions.",
            route: "/care-transitions"
        },
        {
            title: "Care Outcomes",
            desc: "We’re helping eliminate risks with key insights at the right time.",
            route: "/care-outcomes"
        },
        {
            title: "Financial Health",
            desc: "We’re helping eliminate inaccuracies to improve financial health with real-time data and actionable insights.",
            route: "/financial-health"
        },
        {
            title: "Future Innovation",
            desc: "We’re helping eliminate boundaries to connect people and data in order to help drive innovation for the future of healthcare.",
            route: "/future-innovation"
        },
        {
            title: "Advocacy & Government Affairs",
            desc: "We’re here to advocate for change that removes roadblocks and inspires a better healthcare system.",
            route: "/advocacy-government-affairs"
        }
    ],
    'Solutions': [
        {
            title: "Skilled Nursing",
            desc: [
                { desc: "Integrate clinical, financial, and operational data seamlessly.", route: "/skilled-nursing/data-integration" },
                { desc: "Reduce hospital readmissions through predictive analytics.", route: "/skilled-nursing/readmissions" },
                { desc: "Streamline documentation and reporting for staff efficiency.", route: "/skilled-nursing/documentation" },
                { desc: "Enhance resident safety with proactive care alerts.", route: "/skilled-nursing/safety" },
                { desc: "Support compliance with evolving healthcare regulations.", route: "/skilled-nursing/compliance" },
                { desc: "Facilitate better communication across multidisciplinary teams.", route: "/skilled-nursing/communication" },
                { desc: "Drive measurable improvements in quality care metrics.", route: "/skilled-nursing/quality" }
            ],
            route: "/skilled-nursing"
        },
        {
            title: "Senior Living",
            desc: [
                { desc: "Create a safer, more engaging environment for residents.", route: "/senior-living/safety" },
                { desc: "Improve coordination among caregivers and departments.", route: "/senior-living/coordination" },
                { desc: "Empower staff with mobile tools and real-time insights.", route: "/senior-living/mobile-tools" },
                { desc: "Strengthen family trust through transparent communication.", route: "/senior-living/family-communication" },
                { desc: "Streamline move-in processes and resident assessments.", route: "/senior-living/move-in" },
                { desc: "Maintain high occupancy rates with data-driven marketing.", route: "/senior-living/occupancy" },
                { desc: "Support personalized care plans that adapt to residents’ needs.", route: "/senior-living/care-plans" }
            ],
            route: "/senior-living"
        },
        {
            title: "Providers",
            desc: [
                { desc: "Consolidate patient histories from multiple sources into one view.", route: "/providers/patient-history" },
                { desc: "Equip clinicians with real-time data at the point of care.", route: "/providers/real-time-data" },
                { desc: "Reduce administrative burden through automated workflows.", route: "/providers/automation" },
                { desc: "Enhance coordination across inpatient and outpatient services.", route: "/providers/care-coordination" },
                { desc: "Drive informed decision-making with predictive analytics.", route: "/providers/analytics" },
                { desc: "Strengthen patient engagement with digital communication tools.", route: "/providers/patient-engagement" },
                { desc: "Enable faster billing and claims processing for better revenue cycles.", route: "/providers/revenue-cycle" }
            ],
            route: "/providers"
        },
        {
            title: "Health Plans",
            route: "/health-plans"
        },
        {
            title: "Hospital Associations",
            route: "/hospital-associations"
        },
        {
            title: "Health Information Exchange (HIE)",
            route: "/health-information-exchange"
        },
        {
            title: "Federal Government",
            route: "/federal-government"
        },
        {
            title: "State Government",
            route: "/state-government"
        },
        {
            title: "Life Sciences",
            route: "/life-sciences"
        },
        {
            title: "CCRC",
            route: "/ccrc"
        },
        {
            title: "Pharmacy",
            route: "/pharmacy"
        },
        {
            title: "Group Home",
            route: "/group-home"
        },
        {
            title: "Practice Groups",
            desc: [
                { desc: "Standardize clinical workflows across multiple specialties.", route: "/practice-groups/workflows" },
                { desc: "Manage scheduling and appointments with advanced tools.", route: "/practice-groups/scheduling" },
                { desc: "Support value-based care with integrated quality tracking.", route: "/practice-groups/value-care" },
                { desc: "Facilitate secure sharing of patient data and test results.", route: "/practice-groups/data-sharing" },
                { desc: "Reduce costs through centralized billing and coding systems.", route: "/practice-groups/billing" },
                { desc: "Strengthen patient relationships via tailored communications.", route: "/practice-groups/patient-relations" },
                { desc: "Improve outcomes with performance dashboards and KPIs.", route: "/practice-groups/performance" }
            ],
            route: "/practice-groups"
        },
        {
            title: "Marketplace & Partnership",
            desc: [
                { desc: "Access a curated network of top healthcare technology vendors.", route: "/marketplace-partnership/vendors" },
                { desc: "Easily integrate third-party applications into existing systems.", route: "/marketplace-partnership/integration" },
                { desc: "Foster innovation through collaborative development initiatives.", route: "/marketplace-partnership/innovation" },
                { desc: "Expand service offerings with specialized marketplace solutions.", route: "/marketplace-partnership/solutions" },
                { desc: "Create tailored experiences for patients and care teams.", route: "/marketplace-partnership/experiences" },
                { desc: "Leverage shared data for research and continuous improvement.", route: "/marketplace-partnership/research" },
                { desc: "Build a flexible tech ecosystem that grows with your organization.", route: "/marketplace-partnership/ecosystem" }
            ],
            route: "/marketplace-partnership"
        }
    ],
    'Products & Services': [
        {
            title: "Skilled Nursing",
            desc: [
                { desc: "Integrate clinical, financial, and operational data seamlessly.", route: "/products/skilled-nursing/data-integration" },
                { desc: "Reduce hospital readmissions through predictive analytics.", route: "/products/skilled-nursing/readmissions" },
                { desc: "Streamline documentation and reporting for staff efficiency.", route: "/products/skilled-nursing/documentation" },
                { desc: "Enhance resident safety with proactive care alerts.", route: "/products/skilled-nursing/safety" },
                { desc: "Support compliance with evolving healthcare regulations.", route: "/products/skilled-nursing/compliance" },
                { desc: "Facilitate better communication across multidisciplinary teams.", route: "/products/skilled-nursing/communication" },
                { desc: "Drive measurable improvements in quality care metrics.", route: "/products/skilled-nursing/quality" }
            ],
            route: "/products/skilled-nursing"
        },
        {
            title: "Senior Living",
            desc: [
                { desc: "Create a safer, more engaging environment for residents.", route: "/products/senior-living/safety" },
                { desc: "Improve coordination among caregivers and departments.", route: "/products/senior-living/coordination" },
                { desc: "Empower staff with mobile tools and real-time insights.", route: "/products/senior-living/mobile-tools" },
                { desc: "Strengthen family trust through transparent communication.", route: "/products/senior-living/family-communication" },
                { desc: "Streamline move-in processes and resident assessments.", route: "/products/senior-living/move-in" },
                { desc: "Maintain high occupancy rates with data-driven marketing.", route: "/products/senior-living/occupancy" },
                { desc: "Support personalized care plans that adapt to residents’ needs.", route: "/products/senior-living/care-plans" }
            ],
            route: "/products/senior-living"
        },
        {
            title: "Hospital & Health Systems",
            desc: [
                { desc: "Integrate enterprise-wide data into unified dashboards.", route: "/products/hospitals/data-integration" },
                { desc: "Enable care team collaboration across facilities.", route: "/products/hospitals/teamwork" },
                { desc: "Monitor outcomes with real-time clinical analytics.", route: "/products/hospitals/analytics" },
                { desc: "Improve patient throughput with workflow optimization.", route: "/products/hospitals/throughput" },
                { desc: "Ensure interoperability across EMRs and external systems.", route: "/products/hospitals/interoperability" },
                { desc: "Strengthen security and HIPAA compliance efforts.", route: "/products/hospitals/security" }
            ],
            route: "/products/hospitals"
        },
        {
            title: "ACO & Risk Bearing Providers",
            desc: [
                { desc: "Track shared savings and cost benchmarks.", route: "/products/aco/cost-tracking" },
                { desc: "Align care delivery with quality measures.", route: "/products/aco/quality-measures" },
                { desc: "Coordinate care transitions to reduce duplications.", route: "/products/aco/care-coordination" },
                { desc: "Enable data-driven population health strategies.", route: "/products/aco/population-health" },
                { desc: "Access predictive insights for high-risk patients.", route: "/products/aco/predictive-analytics" }
            ],
            route: "/products/aco"
        },
        {
            title: "Health Plans",
            desc: [
                { desc: "Streamline member management and engagement.", route: "/products/health-plans/member-management" },
                { desc: "Gain insight into network performance and cost drivers.", route: "/products/health-plans/network-performance" },
                { desc: "Enhance utilization review and authorization workflows.", route: "/products/health-plans/utilization-review" },
                { desc: "Enable risk stratification and case management.", route: "/products/health-plans/risk-stratification" },
                { desc: "Improve value-based care alignment with providers.", route: "/products/health-plans/value-care" }
            ],
            route: "/products/health-plans"
        },
        {
            title: "Government",
            desc: [
                { desc: "Support public health data integration and reporting.", route: "/products/government/data-integration" },
                { desc: "Improve transparency and program accountability.", route: "/products/government/oversight" },
                { desc: "Ensure compliance with state and federal mandates.", route: "/products/government/compliance" },
                { desc: "Enable coordination across agencies and stakeholders.", route: "/products/government/coordination" },
                { desc: "Support Medicaid and Medicare population programs.", route: "/products/government/medicaid-programs" }
            ],
            route: "/products/government"
        },
        {
            title: "CCRC",
            desc: [
                { desc: "Unify records across independent, assisted, and skilled care.", route: "/products/ccrc/unified-records" },
                { desc: "Track transitions in level of care with continuity.", route: "/products/ccrc/transitions" },
                { desc: "Optimize operational efficiency and occupancy rates.", route: "/products/ccrc/efficiency" },
                { desc: "Customize care plans based on resident goals.", route: "/products/ccrc/care-plans" },
                { desc: "Improve resident satisfaction through engagement tools.", route: "/products/ccrc/engagement" }
            ],
            route: "/products/ccrc"
        },
        {
            title: "Pharmacy",
            desc: [
                { desc: "Ensure accurate, timely medication dispensing and tracking.", route: "/products/pharmacy/dispensing" },
                { desc: "Integrate with EHRs to reduce prescription errors.", route: "/products/pharmacy/integration" },
                { desc: "Automate refill requests and medication reconciliation.", route: "/products/pharmacy/refills" },
                { desc: "Support formulary compliance and utilization management.", route: "/products/pharmacy/formulary" },
                { desc: "Enhance adherence tracking and patient outreach.", route: "/products/pharmacy/adherence" }
            ],
            route: "/products/pharmacy"
        },
        {
            title: "Group Home",
            desc: [
                { desc: "Track individualized service plans and documentation.", route: "/products/group-home/isp" },
                { desc: "Support staff scheduling and training compliance.", route: "/products/group-home/scheduling" },
                { desc: "Enhance resident safety and incident reporting.", route: "/products/group-home/safety" },
                { desc: "Enable collaboration with families and case managers.", route: "/products/group-home/communication" },
                { desc: "Simplify audits with centralized data access.", route: "/products/group-home/audits" }
            ],
            route: "/products/group-home"
        },
        {
            title: "Practice Groups",
            desc: [
                { desc: "Standardize clinical workflows across specialties.", route: "/products/practice-groups/workflows" },
                { desc: "Manage scheduling and appointments efficiently.", route: "/products/practice-groups/scheduling" },
                { desc: "Support value-based care with performance tracking.", route: "/products/practice-groups/performance" },
                { desc: "Enable secure sharing of patient data.", route: "/products/practice-groups/data-sharing" },
                { desc: "Streamline billing and coding operations.", route: "/products/practice-groups/billing" },
                { desc: "Improve patient relationships with tailored outreach.", route: "/products/practice-groups/patient-engagement" }
            ],
            route: "/products/practice-groups"
        }
    ],
    'Resources': [
        {
            title: "Blog",
            route: "/resources/blog"
        },
        {
            title: "Resource Center",
            desc: [
                { desc: "Training", route: "/resources/resource-center/training" },
                { desc: "Events and Webinars", route: "/resources/resource-center/events" },
                { desc: "Customer Stories", route: "/resources/resource-center/customer-stories" },
                { desc: "Pulse Customer Community", route: "/resources/resource-center/community" },
                { desc: "Technical Specifications", route: "/resources/resource-center/technical-specs" },
                { desc: "Canadian Billing Enhancements", route: "/resources/resource-center/canadian-billing" }
            ],
            route: "/resources/resource-center"
        },
        {
            title: "Pulse Customer Community",
            route: "/resources/pulse-community"
        },
        {
            title: "Training",
            route: "/resources/training"
        },
        {
            title: "Events and Webinars",
            route: "/resources/events"
        },
        {
            title: "Customer Stories",
            route: "/resources/customer-stories"
        },
        {
            title: "Technical Specifications",
            route: "/resources/technical-specs"
        },
        {
            title: "Canadian Billing Enhancements",
            route: "/resources/canadian-billing"
        },
        {
            title: "Brands",
            route: "/resources/brands"
        }
    ],
    'Company': [
        {
            title: "About Us",
            desc: [
                { desc: "Who We Are", route: "/company/about/who-we-are" },
                { desc: "Our Mission & Values", route: "/company/about/mission-values" },
                { desc: "Leadership Team", route: "/company/about/leadership" },
                { desc: "History & Milestones", route: "/company/about/history" },
                { desc: "Social Impact", route: "/company/about/social-impact" }
            ],
            route: "/company/about"
        },
        {
            title: "Life at PointClickCare",
            route: "/company/life-at-pcc"
        },
        {
            title: "Careers Portal",
            route: "/company/careers"
        },
        {
            title: "Contact Us",
            route: "/company/contact"
        },
        {
            title: "Newsroom",
            route: "/company/newsroom"
        },
        {
            title: "Partner Exchange",
            route: "/company/partners"
        },
        {
            title: "Academic Alliance",
            route: "/company/academic-alliance"
        },
        {
            title: "Certifications",
            route: "/company/certifications"
        },
        {
            title: "Costs",
            route: "/company/costs"
        },
        {
            title: "PointClickCare Shop",
            route: "/company/shop"
        }
    ]
};

const MobileUpBar = ({openMenu, setOpenMenu}) => {
    const [expanded, setExpanded] = useState({
        'Why Clockincare': false,
        'Solutions': false,
        'Products & Services': false,
        'Resources': false,
        'Company': false,
    });
    const [expandedSubMenu, setExpandedSubMenu] = useState({
        'Skilled Nursing': false,
        'Senior Living': false,
        'Providers': false,
        'Practice Groups': false,
        'Marketplace & Partnership': false,
        'Hospital & Health Systems': false,
        'ACO & Risk Bearing Providers': false,
        'Health Plans': false,
        'Government': false,
        'CCRC': false,
        'Pharmacy': false,
        'CCRC': false,
        'Group Home': false,
        'Practice Groups': false,
        'Resource Center': false,
        'About Us': false,
    });
    const [expandedData, setExpandedData] = useState([]);
    const [expandedSubMenuData, setExpandedSubMenuData] = useState([]);

    const toggleExpand = (key) => {
        setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
        setExpandedData(upbarData[key]);
    };
    const toggleExpandSubMenu = (submenu, submenuItems) => {
        setExpandedSubMenu(prev => ({ ...prev, [submenu]: !prev[submenu] }));
        setExpandedSubMenuData(submenuItems);
    };

    return (
        <div className={`lg:hidden w-[100vw] absolute z-10 flex flex-col `}>
            <div className='shadow-lg bg-white sticky z-2 left-0 top-0 py-3 px-4 border-b border-gray-200 flex flex-col'>
                <div className='flex flex-row justify-between'>
                    <Link onClick={() => setOpenMenu(false)} to={'/'} className='text-[20px] font-bold text-graty-700'>ClockInCare</Link>
                    <div className='flex flex-row gap-2 items-center'>
                        <LoginIcon sx={{ fontSize: 26 }} className='text-gray-700 cursor-pointer' />
                        <span className='text-gray-700 text-[18px] cursor-pointer'>Login</span>
                        {openMenu ? <CloseIcon onClick={() => setOpenMenu(false)} sx={{ fontSize: 28 }} className='text-gray-700 ml-2 cursor-pointer' />:
                        <MenuIcon onClick={() => setOpenMenu(true)} sx={{ fontSize: 28 }} className='text-gray-700 ml-2 cursor-pointer' />}
                    </div>
                </div>
                <div className={` border shadow-md border-gray-300 flex flex-row items-center ${openMenu ? 'w-full h-11 mt-4': 'w-0 opacity-0 h-0 mt-0'} trasition-all duration-500 `}>
                    <input type="text" placeholder='Search...' className='text-gray-700 w-[80%] outline-none text-[15px] px-4 py-2 bg-white placeholder:text-gray-700' />
                    <button className='text-[15px] w-[20%] h-11  border-l border-l-green-700  py-2 text-white font-bold cursor-pointer bg-blue-900'>Search</button>
                </div>
            </div>

            <div className={`py-3 bg-white overflow-x-hidden px-4  flex flex-col ${openMenu ? 'w-full h-[85vh]': 'w-0 opacity-0 h-0'} trasition-all duration-500`}>
                {menuItems.map((item, index) => (
                    <div className='flex flex-col'>
                        <div key={index} className='py-2 border-b flex flex-row items-center justify-between border-gray-200'>
                            <Link to={item.route} onClick={() => setOpenMenu(false)}  className='text-[16px] text-gray-700 text-nowrap'>{item.title}</Link>
                            <div onClick={() => toggleExpand(item.title)} className={`${expanded[item.title] ? 'bg-blue-900 text-white' : 'text-gray-400 bg-gray-100'} w-8 border border-gray-200 flex pb-[2px] items-center justify-center cursor-pointer text-[28px] h-8  rounded-sm`}>
                                {expanded[item.title] ? '-' : '+'}
                            </div>
                        </div>
                        {expanded[item.title] && expandedData.map((submenu, idx) => (
                            <div className='flex flex-col'>
                                <div key={index * idx} className='py-2 ml-4 border-b flex flex-row items-center justify-between border-gray-200'>
                                    <Link onClick={() => setOpenMenu(false)} to={submenu.route} className='text-[16px] text-gray-700  text-nowrap'>{submenu.title}</Link>
                                    {submenu.desc && item.title !== 'Why Clockincare' && <div onClick={() => toggleExpandSubMenu(submenu.title, submenu.desc)} className={`text-gray-400 bg-gray-100 w-8 border border-gray-200 flex pb-[2px] items-center justify-center cursor-pointer text-[28px] h-8  rounded-sm`}>
                                    {expandedSubMenu[submenu.title] ? '-' : '+'}
                                    </div>}
                                </div>
                                {expandedSubMenu[submenu.title] && expandedSubMenuData.map((submenuItem, subIdx) => (<div key={index * idx * subIdx} className='py-2 ml-8 border-b border-gray-200'>
                                    <Link onClick={() => setOpenMenu(false)} to={submenuItem.route} className='text-[16px] text-gray-700'>{submenuItem.desc}</Link>
                                </div>))}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

