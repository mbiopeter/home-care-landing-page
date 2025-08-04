import React, { useState, useMemo  } from 'react';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import SearchIcon from '@mui/icons-material/Search';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LoginIcon from '@mui/icons-material/Login';
import CloseIcon from '@mui/icons-material/Close';
import { Link } from 'react-router-dom';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import homecare1 from '../assets/homecare1.jpg';
import MenuIcon from '@mui/icons-material/Menu';
import CallIcon from '@mui/icons-material/Call';

const menuItems = [
    { title: 'Why Clockincare',route:'/' }, { title: 'Solutions', route:'/solutions/agency' }, { title: 'Featutes', route:'/features' },{title:'Pricing',route:'/pricing'}, { title: 'Resources',route:'/resources' }, { title: 'Company',route:'/company'}
];

const CompanyDesc = () => {
    return (
        <div className="flex flex-col gap-6 p-6 bg-white ">
            <span className="text-2xl font-semibold text-gray-800">About Our Company</span>

            <div className="text-gray-600 text-sm leading-relaxed">
                <h3 className="font-medium text-base text-gray-700 mb-1">Office Address</h3>
                <p>
                    1234 Main Street<br />
                    San Francisco, CA 94105<br />
                    United States
                </p>
            </div>

            {/* Call Button */}
            <a
                href="tel:+18001234567"
                className="hover:no-underline  flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white font-medium py-2.5 px-5 rounded-lg shadow-md transition-all duration-300">
                <CallIcon fontSize="small" />
                <span>Call Us: +1 (800) 123-4567</span>
            </a>

            {/* Request a Demo Button */}
            <Link
                to="/demo#getStarted"
                className="no-underline inline-block text-center bg-gradient-to-r from-blue-700 to-blue-800 text-white font-semibold py-2.5 px-6 rounded-lg shadow-md transition-all duration-300">
                    Schedule a Demo
            </Link>
        </div>
    );
};


const upbarData = {
    'Why Clockincare': [
        {
            title: "Customizable Software",
            route: "/#customizableSoftware"
        },
        {
            title: "Why ClockInCare ?",
            desc: [
                { desc: "Efficient and Accurate Scheduling", route: "/#efficientAccurate" },
                { desc: "Fostering Caregiver and Client Relationships", route: "/#fosteringCaregiver" },
                { desc: "Increased Caregiver Job Satisfaction", route: "/#increasedCaregiver" },
                { desc: "A More Efficient and Compliant Care Process", route: "/#compliantCareProcess" },
            ],
            route: "/#whyClockInCare"
        },
        {
            title: "Gain Control",
            route: "/#gainCongtrol"
        },
        {
            title: "Our Approach",
            route: "/#ourApproach"
        },
        {
            title: "Platform Benefits",
            route: "/#platformBenefits"
        },
        {
            title: "Testimonials",
            route: "/#testimonials"
        },
        {
            title: "Agencies Trustees",
            route: "/#agenciesTrustees"
        },
        {
            title: "Blogs",
            route: "/#blogs"
        },
    ],
    'Solutions': [
        {
            title: "By Agency Size",
            desc: [
                { desc: "Enterprise Agencies (1,000+ Clients)", route: "/solutions/agency#enterpriseAgency" },
                { desc: "Medium to Large Agencies (30-1,000 Clients)", route: "/solutions/agency#largeAgency" },
                { desc: "Small Agencies (Up to 30 Clients)", route: "/solutions/agency#smallAgency" },

            ],
            route: "/solutions/agency"
        },
        {
            title: "By Role",
            desc: [
                { desc: "Executives", route: "/solutions/role#executive" },
                { desc: "Office Managers", route: "/solutions/role#manager" },
                { desc: "Schedulers", route: "/solutions/role#scheduler" },
                { desc: "Billing", route: "/solutions/role#billing" },
                { desc: "Sales & Marketing", route: "/solutions/role#sales" },
                { desc: "Clients + Families", route: "/solutions/role#clients" },
            ],
            route: "/solutions/role"
        },
        {
            title: "By Payer Source",
            desc: [
                { desc: "Medicaid", route: "/solutions/payer#medicaid" },
                { desc: "LTCi", route: "/solutions/payer#lctci" },
                { desc: "Veteran Affairs", route: "/solutions/payer#veteran" },
                { desc: "Private Pay", route: "/solutions/payer#private" },
            ],
            route: "/solutions/payer"
        },
    ],
    'Featutes': [
        {
            title: "Operations",
            desc: [
                { desc: "Admin Mobile App", route: "/admin-app" },
                { desc: "Billing", route: "/billing" },
                { desc: "Payment Processing", route: "/payment" },
                { desc: "Scheduling", route: "/scheduling" },

            ],
            route: "/features"
        },
        {
            title: "Caregiver & Client Tools",
            desc: [
                { desc: "Caregiver Mobile App", route: "/caregiver-app" },
                { desc: "Caregiver Satisfaction Survey", route: "/caregiver-survey" },
                { desc: "Client + Family Portals", route: "/client-family" },
                { desc: "Electronic Visit Verification", route: "/evv" },
                { desc: "Hospitalizations", route: "/hospitalization" },
                { desc: " Medication Reminders", route: "/medical" },
            ],
            route: "/features"
        },
        {
            title: "Analytics & Customization",
            desc: [
                { desc: "Business Intelligence", route: "/business-intelligence" },
                { desc: "Custom Forms", route: "/custom-forms" },
                { desc: "Custom Reporting", route: "/custom-reporting" },
                { desc: "Marketing", route: "/marketing" },
                { desc: "Visit Insights", route: "/visits" },
                { desc: "Two-Way Chat", route: "/chart" },
            ],
            route: "/features"
        },
    ],
    'Pricing':[
        {
            title: "Our Plans",
            desc: [
                { desc: "software plan", route: "/pricing#software" },
                { desc: "Agencies Size", route: "/pricing#agency" },
                { desc: "Our Features", route: "/pricing#features" },
                { desc: "Testimonials", route: "/pricing#testimonials" },
                { desc: "Frequently Asked Questions", route: "/pricing#questions" },
                { desc: "Get Started", route: "/pricing#getStarted" },
            ],
            route: "/pricing"
        }
    ],
    'Resources': [
        {
            title: "Blog",
            route: "/resources/blog"
        },
        {
            title: "Resource Center",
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
    'Company':  [
        {
            title: "About Us",
            desc: [
                { desc: "Our Mission", route: "/company#mission" },
                { desc: "Our History", route: "/company#history" },
                { desc: "Our Evolution", route: "/company#evolution" },
                { desc: "Our Future", route: "/company#future" },
                { desc: "Our Leaders", route: "/company#leaders" },
            ],
            route: "/company"
        },
        {
            title: "Careers",
            desc: [
                { desc: "What Is ClockInCare?", route: "/careers#whatIsClockInCare" },
                { desc: "Core Values", route: "/careers#values" },
                { desc: "ClockInCare Benefits", route: "/careers#benefits" },
                { desc: "Customer Testimonials", route: "/careers#testimonials" },
                { desc: "Career Portal", route: "/careers#portal" },
            ],
            route: "/careers"
        },
        {
            title: "Contact Us",
            desc:[
                {desc:<CompanyDesc />,route:'#'}
            ],
            route: "/contact"
        },
    ]
};

const getAllRoutes = () => {
    let allRoutes = [];

    Object.entries(upbarData).forEach(([section, items]) => {
        items.forEach(item => {
            allRoutes.push({ label: item.title, route: item.route });

            if (item.desc) {
                item.desc.forEach(sub => {
                    if (typeof sub.desc === 'string') {
                        allRoutes.push({ label: sub.desc, route: sub.route });
                    }
                });
            }
        });
    });

    const extraRoutes = [
        { label: "Admin App", route: "/admin-app" },
        { label: "Billing", route: "/billing" },
        { label: "Business Intelligence", route: "/business-intelligence" },
        { label: "Caregiver App", route: "/caregiver-app" },
        { label: "Caregiver Survey", route: "/caregiver-survey" },
        { label: "Chart", route: "/chart" },
        { label: "Client & Family", route: "/client-family" },
        { label: "Custom Forms", route: "/custom-forms" },
        { label: "Custom Reporting", route: "/custom-reporting" },
        { label: "EVV", route: "/evv" },
        { label: "Hospitalization", route: "/hospitalization" },
        { label: "Marketing", route: "/marketing" },
        { label: "Medical", route: "/medical" },
        { label: "Payment", route: "/payment" },
        { label: "Scheduling", route: "/scheduling" },
        { label: "Visits", route: "/visits" },
        { label: "Scheduling Details", route: "/scheduling-details" },
        { label: "Caregiver Details", route: "/caregiver-details" },
        { label: "Caregiver Satisfaction", route: "/caregiver-satifaction" },
        { label: "Caregiver Compliance", route: "/caregiver-compliance" },
        { label: "Our Approach Details", route: "/our-approach" },
        { label: "Blogs", route: "/blogs" },
        { label: "Webinars", route: "/webiners" },
        { label: "Webinar Registration", route: "/webiners/registration" },
        { label: "Customer Support", route: "/customer-support" },
        { label: "Licensing", route: "/customer-support/licensing" },
        { label: "Tech Support", route: "/customer-support/tech" },
        { label: "Software Release", route: "/customer-support/Software-release" },
    ];

    return [...allRoutes, ...extraRoutes];
};
const Upbar = ({ visible }) => {
    const [activeMenu, setActiveMenu] = useState(null);
    const [isSearch, setIsSearch] = useState(false);
    const [openMenu, setOpenMenu] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);

    const renderDropDown = () => {
        switch (activeMenu) {
            case 'Why Clockincare':
                return <WhyClockInCare />;
            case 'Solutions':
                return <Solutions />;
            case 'Featutes':
                return <Features />;
            case 'Products & Services':
                return <Services />;
            case 'Pricing':
                return <Pricing />;
            case 'Company':
                return <Company />;
            default:
                return null;
        }
    };

    const handleSearchChange = (e) => {
        const val = e.target.value;
        setSearchTerm(val);

        const allRoutes = getAllRoutes();
        const filtered = allRoutes.filter(item =>
            item.label.toLowerCase().includes(val.toLowerCase())
        );
        setSearchResults(val ? filtered : []);
    };

    return (
        <div className={`fixed top-0 left-0 w-full z-50 bg-white transition-transform duration-300 ease-in-out ${visible ? 'translate-y-0' : '-translate-y-full'}`}>
            <div className="hidden lg:flex justify-between items-center px-6 py-2 text-[13px]">
                {isSearch ? (
                    <div className='w-full flex flex-col'>
                        <div className='flex items-center w-full border shadow-md border-gray-500'>
                            <input
                                type="text"
                                placeholder='Search...'
                                className='text-gray-700 outline-none text-[15px] px-4 py-2 bg-white w-[90%] placeholder:text-gray-700'
                                value={searchTerm}
                                onChange={handleSearchChange}/>
                            <button className='text-[15px] border-l border-l-green-700 py-2 text-white font-bold w-[10%] bg-blue-900'>
                                Search
                            </button>
                            <CloseIcon onClick={() => {
                                setIsSearch(false);
                                setSearchTerm('');
                                setSearchResults([]);
                            }} sx={{ fontSize: 38 }} className='cursor-pointer text-gray-700 ml-2' />
                        </div>

                        {searchResults.length > 0 && (
                            <div className='mt-2 max-h-60 overflow-y-auto border border-gray-200 shadow-md bg-white rounded'>
                                {searchResults.map((result, idx) => (
                                    <Link
                                        key={idx}
                                        to={result.route}
                                        onClick={() => {
                                            setIsSearch(false);
                                            setSearchTerm('');
                                            setSearchResults([]);
                                        }}
                                        className='block px-4 py-2 hover:bg-gray-100 text-gray-700 text-[15px]'>
                                        {result.label}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        <div className="flex space-x-3 items-center">
                            <Link to='/demo#getStarted' className="bg-gray-700 hover:bg-blue-900 text-white px-4 py-2 text-[14px]">
                                REQUEST A DEMO
                            </Link>
                            <Link to="/webiners" className="text-gray-700 text-[16px] hover:underline">WEBINARS</Link>
                        </div>
                        <div className="flex text-[16px] font-[300] space-x-6 items-center text-gray-700">
                            <Link to="/customer-support" className="flex items-center space-x-1 hover:text-blue-700">
                                <HeadsetMicIcon sx={{ fontSize: 22 }} />
                                <span>Customer Support</span>
                            </Link>
                            <div className="flex items-center space-x-1 hover:text-blue-700 cursor-pointer">
                                <LoginIcon sx={{ fontSize: 22 }} />
                                <span>Customer Login</span>
                            </div>
                            <SearchIcon onClick={() => setIsSearch(true)} sx={{ fontSize: 28 }} className="cursor-pointer hover:text-blue-700" />
                        </div>
                    </>
                )}
            </div>

            {/* Main Navigation */}
            <div className="hidden sticky top-0 left-0 lg:flex justify-between items-center px-6 h-15 border-t border-gray-400 text-sm z-10">
                <Link to='/' className="text-2xl font-bold text-gray-800">
                    ClockInCare<span className="text-blue-600">®</span>
                </Link>
                <div className="flex text-[16px] h-full space-x-6 text-gray-700">
                    {menuItems.map((item, index) => (
                        <div
                            key={index}
                            className="flex h-full py-3 items-center space-x-[2px] cursor-pointer hover:text-blue-700 relative"
                            onMouseEnter={() => setActiveMenu(item.title)}
                            onMouseLeave={() => setActiveMenu(null)}>
                            <Link to={item.route}>{item.title}</Link>
                            {item.title !== 'Resources'  && (
                                <KeyboardArrowDownIcon sx={{ fontSize: 18 }} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Dropdown Content */}
            <div
                className={`hidden lg:block absolute z-10 left-0 top-full w-full bg-white shadow-md transition-opacity duration-1000 ${activeMenu ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onMouseEnter={() => setActiveMenu(activeMenu)}
                onMouseLeave={() => setActiveMenu(null)}
            >
                {activeMenu && <div className='w-full h-auto'>{renderDropDown()}</div>}
            </div>

            {/* Mobile Menu */}
            <MobileUpBar openMenu={openMenu} setOpenMenu={setOpenMenu} />

            {/* Decorative Bottom Border */}
            <div className="hidden lg:block h-[4px]" style={{ background: 'linear-gradient(to right,rgb(198, 63, 137), #00a6ce)' }}></div>
        </div>
    );
};

export default Upbar;

const WhyClockInCare = () => {
    const solutions = [
        {
            title: "Customizable Software",
            route: "/#customizableSoftware"
        },
        {
            title: "Why ClockInCare ?",
            desc: [
                { desc: "Efficient and Accurate Scheduling", route: "/#efficientAccurate" },
                { desc: "Fostering Caregiver and Client Relationships", route: "/#fosteringCaregiver" },
                { desc: "Increased Caregiver Job Satisfaction", route: "/#increasedCaregiver" },
                { desc: "A More Efficient and Compliant Care Process", route: "/#compliantCareProcess" },
            ],
            route: "/#whyClockInCare"
        },
        {
            title: "Gain Control",
            route: "/#gainCongtrol"
        },
        {
            title: "Our Approach",
            route: "/#ourApproach"
        },
        {
            title: "Platform Benefits",
            route: "/#platformBenefits"
        },
        {
            title: "Testimonials",
            route: "/#testimonials"
        },
        {
            title: "Agencies Trustees",
            route: "/#agenciesTrustees"
        },
        {
            title: "Blogs",
            route: "/#blogs"
        },
    ];

    const [activeSolution, setActiveSolution] = useState(        {
            title: "Why ClockInCare ?",
            desc: [
                { desc: "Efficient and Accurate Scheduling", route: "/#efficientAccurate" },
                { desc: "Fostering Caregiver and Client Relationships", route: "/#fosteringCaregiver" },
                { desc: "Increased Caregiver Job Satisfaction", route: "/#increasedCaregiver" },
                { desc: "A More Efficient and Compliant Care Process", route: "/#compliantCareProcess" },
            ],
            route: "/#whyClockInCare"
        },)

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
                </div>
            </div>
        </div>
    )
}

const Solutions = () => {
    const solutions = [
        {
            title: "By Agency Size",
            desc: [
                { desc: "Enterprise Agencies (1,000+ Clients)", route: "/solutions/agency#enterpriseAgency" },
                { desc: "Medium to Large Agencies (30-1,000 Clients)", route: "/solutions/agency#largeAgency" },
                { desc: "Small Agencies (Up to 30 Clients)", route: "/solutions/agency#smallAgency" },

            ],
            route: "/solutions/agency"
        },
        {
            title: "By Role",
            desc: [
                { desc: "Executives", route: "/solutions/role#executive" },
                { desc: "Office Managers", route: "/solutions/role#manager" },
                { desc: "Schedulers", route: "/solutions/role#scheduler" },
                { desc: "Billing", route: "/solutions/role#billing" },
                { desc: "Sales & Marketing", route: "/solutions/role#sales" },
                { desc: "Clients + Families", route: "/solutions/role#clients" },
            ],
            route: "/solutions/role"
        },
        {
            title: "By Payer Source",
            desc: [
                { desc: "Medicaid", route: "/solutions/payer#medicaid" },
                { desc: "LTCi", route: "/solutions/payer#lctci" },
                { desc: "Veteran Affairs", route: "/solutions/payer#veteran" },
                { desc: "Private Pay", route: "/solutions/payer#private" },
            ],
            route: "/solutions/payer"
        },
    ];

    const [activeSolution, setActiveSolution] = useState({
        title: "By Agency Size",
        desc: [
            { desc: "Enterprise Agencies (1,000+ Clients)", route: "/solutions/agency#enterpriseAgency" },
            { desc: "Medium to Large Agencies (30-1,000 Clients)", route: "/solutions/agency#largeAgency" },
            { desc: "Small Agencies (Up to 30 Clients)", route: "/solutions/agency#smallAgency" },
        ],
        route: "/solutions/agency"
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
                </div>
            </div>
        </div>
    )
}

const Features = () => {
    const features = [
        {
            title: "Operations",
            desc: [
                { desc: "Admin Mobile App", route: "/admin-app" },
                { desc: "Billing", route: "/billing" },
                { desc: "Payment Processing", route: "/payment" },
                { desc: "Scheduling", route: "/scheduling" },

            ],
            route: "/features"
        },
        {
            title: "Caregiver & Client Tools",
            desc: [
                { desc: "Caregiver Mobile App", route: "/caregiver-app" },
                { desc: "Caregiver Satisfaction Survey", route: "/caregiver-survey" },
                { desc: "Client + Family Portals", route: "/client-family" },
                { desc: "Electronic Visit Verification", route: "/evv" },
                { desc: "Hospitalizations", route: "/hospitalization" },
                { desc: " Medication Reminders", route: "/medical" },
            ],
            route: "/features"
        },
        {
            title: "Analytics & Customization",
            desc: [
                { desc: "Business Intelligence", route: "/business-intelligence" },
                { desc: "Custom Forms", route: "/custom-forms" },
                { desc: "Custom Reporting", route: "/custom-reporting" },
                { desc: "Marketing", route: "/marketing" },
                { desc: "Visit Insights", route: "/visits" },
                { desc: "Two-Way Chat", route: "/chart" },
            ],
            route: "/features"
        },
    ];

    const [activeFeatures, setActiveFeatures] = useState({
        title: "Operations",
        desc: [
            { desc: "Admin Mobile App", route: "/admin-app" },
            { desc: "Billing", route: "/billing" },
            { desc: "Payment Processing", route: "/payment" },
            { desc: "Scheduling", route: "/scheduling" },

        ],
        route: "/features"
    })

    return (
        <div className='w-full max-h-[80vh] py-7 gap-5 px-15 flex flex-row'>
            <div className='border-r w-1/4 flex flex-col gap-1 border-r-gray-500'>
                <div className='pb-4'>
                    <span className='gray-700 text-[14px] text-gray-700'>Features</span>
                </div>
                {features.map((item, index) => (
                    <div
                        onMouseEnter={() => setActiveFeatures(item)}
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
                {Array.isArray(activeFeatures.desc) && <div className='flex flex-col max-h-[40vh] flex-wrap gap-3'>
                    <div className='pb-4'>
                        <span className='gray-700 text-[14px] text-gray-700'>{activeFeatures.title}</span>
                    </div>
                    {activeFeatures.desc.map((item, index) => (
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
                        <span className='text-[16px] text-gray-700'>Maximize the power of your EHR with integrated third-party Featuress. See how integration can drive efficiency.</span>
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

const Pricing = () => {
    const pricingSections = [
        {
            title: "Our Plans",
            desc: [
                { desc: "software plan", route: "/pricing#software" },
                { desc: "Agencies Size", route: "/pricing#agency" },
                { desc: "Our Features", route: "/pricing#features" },
                { desc: "Testimonials", route: "/pricing#testimonials" },
                { desc: "Frequently Asked Questions", route: "/pricing#questions" },
                { desc: "Get Started", route: "/pricing#getStarted" },
            ],
            route: "/pricing"
        }
    ];

    const [activePricingSection, setActivePricingSection] = useState({
        title: "Our Plans",
            desc: [
                { desc: "software plan", route: "/pricing#software" },
                { desc: "Agencies Size", route: "/pricing#agency" },
                { desc: "Our Features", route: "/pricing#features" },
                { desc: "Testimonials", route: "/pricing#testimonials" },
                { desc: "Frequently Asked Questions", route: "/pricing#questions" },
                { desc: "Get Started", route: "/pricing#getStarted" },
            ],
        route: "/pricing"
    });

    return (
        <div className='w-full max-h-[80vh] py-7 gap-5 px-15 flex flex-row'>
            {/* Left Navigation */}
            <div className='border-r w-1/4 flex flex-col gap-1 border-r-gray-500'>
                {pricingSections.map((item, index) => (
                    <div
                        onMouseEnter={() => item.desc && setActivePricingSection(item)}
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
                {Array.isArray(activePricingSection.desc) && (
                    <div className='flex flex-col max-h-[40vh] flex-wrap gap-3'>
                        <div className='pb-4'>
                            <span className='text-[14px] text-gray-700'>{activePricingSection.title}</span>
                        </div>
                        {activePricingSection.desc.map((item, index) => (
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

const Company = () => {
    const companySections = [
        {
            title: "About Us",
            desc: [
                { desc: "Our Mission", route: "/company#mission" },
                { desc: "Our History", route: "/company#history" },
                { desc: "Our Evolution", route: "/company#evolution" },
                { desc: "Our Future", route: "/company#future" },
                { desc: "Our Leaders", route: "/company#leaders" },
            ],
            route: "/company"
        },
        {
            title: "Careers",
            desc: [
                { desc: "What Is ClockInCare?", route: "/careers#whatIsClockInCare" },
                { desc: "Core Values", route: "/careers#values" },
                { desc: "ClockInCare Benefits", route: "/careers#benefits" },
                { desc: "Customer Testimonials", route: "/careers#testimonials" },
                { desc: "Career Portal", route: "/careers#portal" },
            ],
            route: "/careers"
        },
        {
            title: "Contact Us",
            desc:[
                {desc:<CompanyDesc />,route:'#'}
            ],
            route: "/contact"
        },
    ];

    const [activeCompanySection, setActiveCompanySection] = useState({
        title: "About Us",
            desc: [
                { desc: "Our Mission", route: "/company#mission" },
                { desc: "Our History", route: "/company#history" },
                { desc: "Our Evolution", route: "/company#evolution" },
                { desc: "Our Future", route: "/company#future" },
                { desc: "Our Leaders", route: "/company#leaders" },
                { desc: "Career Portal", route: "/company#portal" },
            ],
        route: "/company"
    });

    return (
        <div className='w-full py-7 gap-5 px-15 flex flex-row'>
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
            <div className='max-w-1/2'>
                {Array.isArray(activeCompanySection.desc) && (
                    <div className='flex flex-col max-h-auto flex-wrap gap-3'>
                        <div className='pb-4'>
                            <span className='text-[14px] text-gray-700'>{activeCompanySection.title}</span>
                        </div>
                        {activeCompanySection.title === 'Contact Us' && activeCompanySection.desc.map((item, index) => (
                            <CompanyDesc />
                        ))}
                        {activeCompanySection.title !== 'Contact Us' && activeCompanySection.desc.map((item, index) => (
                            <div key={index} className='max-w-1/2'>
                                <Link to={item.route} className='text-[16px] text-gray-700 hover:underline text-nowrap'>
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


const MobileUpBar = ({ openMenu, setOpenMenu }) => {
    const [expanded, setExpanded] = useState({});
    const [expandedSubMenu, setExpandedSubMenu] = useState({});
    const [searchQuery, setSearchQuery] = useState("");

    const toggleExpand = (key) => {
        setExpanded((prev) => ({
            ...Object.fromEntries(Object.keys(prev).map((k) => [k, false])),
            [key]: !prev[key],
        }));
    };

    const toggleExpandSubMenu = (submenuKey) => {
        setExpandedSubMenu((prev) => ({
            ...Object.fromEntries(Object.keys(prev).map((k) => [k, false])),
            [submenuKey]: !prev[submenuKey],
        }));
    };

    const handleSearch = (e) => {
        setSearchQuery(e.target.value.toLowerCase());
    };

    const filteredData = useMemo(() => {
        if (!searchQuery.trim()) return upbarData;

        const matches = {};
        Object.entries(upbarData).forEach(([section, items]) => {
            const filteredItems = items
                .map((item) => {
                    const matchesSub = item.desc?.filter((d) =>
                        typeof d.desc === "string" && d.desc.toLowerCase().includes(searchQuery)
                    );
                    const isItemMatch = item.title.toLowerCase().includes(searchQuery);

                    if (isItemMatch || matchesSub?.length) {
                        return {
                            ...item,
                            desc: matchesSub?.length ? matchesSub : item.desc,
                        };
                    }

                    return null;
                })
                .filter(Boolean);

            if (filteredItems.length > 0) {
                matches[section] = filteredItems;
            }
        });

        return matches;
    }, [searchQuery]);

    return (
        <div className={`lg:hidden fixed top-0 left-0 w-full z-50 bg-white flex flex-col`}>
            {/* Header */}
            <div className="shadow-lg sticky top-0 py-3 px-4 border-b border-gray-200 flex flex-col">
                <div className="flex flex-row justify-between items-center">
                    <Link onClick={() => setOpenMenu(false)} to="/" className="text-[20px] font-bold text-gray-700">
                        ClockInCare
                    </Link>
                    <div className="flex flex-row gap-2 items-center">
                        <LoginIcon sx={{ fontSize: 26 }} className="text-gray-700 cursor-pointer" />
                        <span className="text-gray-700 text-[18px] cursor-pointer">Login</span>
                        {openMenu ? (
                            <CloseIcon onClick={() => setOpenMenu(false)} sx={{ fontSize: 28 }} className="text-gray-700 ml-2 cursor-pointer" />
                        ) : (
                            <MenuIcon onClick={() => setOpenMenu(true)} sx={{ fontSize: 28 }} className="text-gray-700 ml-2 cursor-pointer" />
                        )}
                    </div>
                </div>

                {/* Search */}
                <div className={`border shadow-md border-gray-300 flex items-center ${openMenu ? "w-full h-11 mt-4" : "w-0 opacity-0 h-0 mt-0"} transition-all duration-500`}>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={handleSearch}
                        placeholder="Search..."
                        className="text-gray-700 w-[80%] outline-none text-[15px] px-4 py-2 bg-white placeholder:text-gray-700"
                    />
                    <button className="text-[15px] w-[20%] h-11 border-l border-l-green-700 py-2 text-white font-bold cursor-pointer bg-blue-900">
                        Search
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`py-0 bg-white overflow-x-hidden px-4 flex flex-col transition-all duration-500 ${openMenu ? "w-full h-[85vh] overflow-y-auto" : "w-0 opacity-0 h-0"}`}>
                {Object.entries(filteredData).map(([menuTitle, submenuItems]) => (
                    <div key={menuTitle} className="flex flex-col">
                        <div className="py-2 border-b flex items-center justify-between border-gray-200">
                            <span className="text-[16px] text-gray-700">{menuTitle}</span>
                            <div
                                onClick={() => toggleExpand(menuTitle)}
                                className={`${expanded[menuTitle] ? "bg-blue-900 text-white" : "text-gray-400 bg-gray-100"} w-8 h-8 border border-gray-200 flex items-center justify-center cursor-pointer rounded-sm text-[20px]`}
                            >
                                {expanded[menuTitle] ? "-" : "+"}
                            </div>
                        </div>

                        {expanded[menuTitle] &&
                            submenuItems.map((submenu, idx) => (
                                <div key={submenu.title + idx} className="flex flex-col">
                                    <div className="py-2 ml-4 border-b flex items-center justify-between border-gray-200">
                                        <Link onClick={() => setOpenMenu(false)} to={submenu.route} className="text-[16px] text-gray-700">
                                            {submenu.title}
                                        </Link>
                                        {submenu.desc && (
                                            <div
                                                onClick={() => toggleExpandSubMenu(submenu.title)}
                                                className="text-gray-400 bg-gray-100 w-8 h-8 border border-gray-200 flex items-center justify-center cursor-pointer rounded-sm text-[20px]"
                                            >
                                                {expandedSubMenu[submenu.title] ? "-" : "+"}
                                            </div>
                                        )}
                                    </div>

                                    {submenu.desc &&
                                        expandedSubMenu[submenu.title] &&
                                        submenu.desc.map((descItem, subIdx) => (
                                            <div key={descItem.route + subIdx} className="py-2 ml-8 border-b border-gray-200">
                                                <Link onClick={() => setOpenMenu(false)} to={descItem.route} className="text-[15px] text-gray-700">
                                                    {descItem.desc}
                                                </Link>
                                            </div>
                                        ))}
                                </div>
                            ))}
                    </div>
                ))}
            </div>
        </div>
    );
};
