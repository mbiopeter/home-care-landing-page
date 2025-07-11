import React, { useEffect, useState, useRef } from "react";
import GLightbox from "glightbox";
import 'glightbox/dist/css/glightbox.min.css';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import video from '../assets/video.mp4';
import banner from '../assets/banner.png';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import ScrollInView from "./ScrollView";
import { Link } from "react-router-dom";


const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const updateSize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        updateSize(); // set on mount
        window.addEventListener('resize', updateSize);
        return () => window.removeEventListener('resize', updateSize);
    }, []);

    return isMobile;
};

const BackgroundVideoHero = () => {
        
    useEffect(() => {
        const lightbox = GLightbox({
            selector: '.glightbox',
            touchNavigation: true,
            autoplayVideos: true,
        });
        return () => lightbox.destroy();
    }, []);

    return (
        <div className="relative w-full h-[80vh] lg:h-[100vh]">
            <video className="absolute top-0 left-0 w-full h-full object-cover" src={video} autoPlay loop muted playsInline />
            <div className="absolute lg:pt-5 top-0 z-1 pr-5 pl-5 md:pl-10 lg:pl-20 lg:pr-0 inset-0  bg-[linear-gradient(to_bottom_right,#1B0352E8,#E7FFF656)]  flex justify-between items-center">
                <div className="flex flex-col gap-5 lg:max-w-[70%]">
                    <ScrollInView direction="left">
                        <h1 className="text-white font-bold text-[22px] md:text-[40px] lg:text-[50px]">
                            A powerful, scalable home care platform designed to help providers stay ahead with flexible features that evolve with your agency.
                        </h1>
                    </ScrollInView>
                    
                    <div className="flex flex-row gap-2 md:gap-5">
                        <ScrollInView direction="bottom" delay={0.2}>
                            <Link to='/demo' className="flex text-[12px] md:text-[16px] px-2 flex-row text-nowrap gap-2 py-2 md:py-3 md:px-5 cursor-pointer text-white rounded-full shadow-lg bg-[#031539] items-center">
                                Schedule a demo
                                <ArrowForwardIcon />
                            </Link>
                        </ScrollInView>
                        <ScrollInView direction="bottom" delay={0.4}>
                        <a  href="https://www.youtube.com/watch?v=Y7f98aduVJ8" className={`glightbox z-9999 text-[12px] md:text-[16px] flex flex-row text-nowrap gap-2 px-2 py-2 md:py-3 md:px-5 cursor-pointer text-white rounded-full shadow-lg bg-[#031539] items-center`}>
                            Watch a Video
                            <PlayArrowIcon />
                        </a>
                        </ScrollInView>
                    </div>

                </div>
                <ScrollInView className="h-full flex justify-end items-end" direction="bottom" delay={0.6} distance={200}>
                    <img className="hidden lg:flex w-150 " src={banner} />
                </ScrollInView>
            </div>
            <ScrollableContainer />
        </div>
    );
};

export default BackgroundVideoHero;

const scrollItems = [
    {
      type: "Resource",
      title: "Meet DistrictPulse™ a data analytics tool by Skyward & Amazon Web Services.",
      link: "#",
      linkText: "Learn more"
    },
    {
      type: "Resource",
      title: "Qmlativ - the latest and greatest SIS & ERP for education teams.",
      link: "#",
      linkText: "Learn more about Qmlativ"
    },
    {
      type: "News",
      title: "Leader in Excellence nominations are now open!",
      link: "#",
      linkText: "Nominate your standout"
    },
    {
      type: "Guide",
      title: "2024 Home Care Compliance Checklist: What You Need to Know.",
      link: "#",
      linkText: "Read the checklist"
    },
    {
      type: "Blog",
      title: "Top 5 Technology Trends Impacting Home Care Agencies in 2024.",
      link: "#",
      linkText: "Explore trends"
    },
    {
      type: "Whitepaper",
      title: "Improving Caregiver Retention with Effective Communication Tools.",
      link: "#",
      linkText: "Download whitepaper"
    },
    {
      type: "Case Study",
      title: "How ABC Agency Scaled Their Services by 30% with AxisCare.",
      link: "#",
      linkText: "Read case study"
    },
    {
      type: "Webinar",
      title: "Streamlining Operations with Automated Scheduling – Register Now!",
      link: "#",
      linkText: "Register here"
    },
    {
      type: "Update",
      title: "New Features: Voice Notes, Task Templates, and More!",
      link: "#",
      linkText: "See what’s new"
    },
    {
      type: "Survey",
      title: "Take our Home Care Industry Feedback Survey!",
      link: "#",
      linkText: "Take the survey"
    },
];



const ScrollableContainer = () => {
    const scrollRef = useRef(null);
    const [scrollDir, setScrollDir] = useState('right');

    const scrollByDistance = (distance, direction) => {
        setScrollDir(direction);
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: distance,
                behavior: 'smooth',
            });
        }
    };

    return (
        <div className="absolute w-[90vw] z-20 bg-white rounded-sm shadow -bottom-25 left-[5vw] flex items-center p-4 overflow-x-hidden">
            <ChevronLeftIcon onClick={() => scrollByDistance(-300, 'left')} className="cursor-pointer text-gray-700 hover:text-gray-900 mr-2 w-6 h-6"/>

            <div ref={scrollRef} className="flex  overflow-x-hidden scrollbar-hide w-full">
                {scrollItems.map((item, index) => (
                    <ScrollInView
                    key={index}
                    direction={scrollDir}
                    distance={100}
                    delay={0.05 + index * 0.05}
                    triggerOnce={false}>
                        <div className="flex-shrink-0 w-[82vw] md:w-71 p-4 shadow-lg border border-gray-100 transition hover:shadow-md bg-white h-full">
                            <p className="text-xs text-gray-500 mb-1">{item.type}</p>
                            <h3 className="font-semibold text-gray-800 mb-2">
                                {item.title}
                            </h3>
                            <a href={item.link} className="text-blue-600 text-sm font-medium flex items-center">
                                {item.linkText} <ArrowForwardIcon fontSize="small" className="ml-1" />
                            </a>
                        </div>
                    </ScrollInView>
                ))}
            </div>
    
            <ChevronRightIcon onClick={() => scrollByDistance(300, 'right')} className="cursor-pointer text-gray-700 hover:text-gray-900 ml-2 w-6 h-6"/>
        </div>
    );
};
