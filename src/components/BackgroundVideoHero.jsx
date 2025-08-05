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
import CallIcon from '@mui/icons-material/Call';

const SupportFloatingButton = () => {
    return (
        <div className="flex md:hidden w-full justify-end">
            <button className="flex justify-center">
                <a
                    href="tel:+18001234567"
                    className="text-[10px] flex items-center bg-green-600 hover:bg-white hover:text-black text-white font-semibold p-2 shadow-lg transition duration-300">
                    Call Us: <CallIcon style={{fontSize:15}} />
                    <span className="inline text-[10px]">+1 (800) 123-4567</span>
                </a>
            </button>
        </div>
    );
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
        <div className="relative w-full h-[80vh] lg:h-[100vh] ">
            <video className="absolute top-0 left-0 w-full h-full object-cover" src={video} autoPlay loop muted playsInline />
            <div className="absolute lg:pt-5 top-0 z-1 pr-5 pl-5 md:pl-10 lg:pl-20 lg:pr-0 inset-0  bg-[linear-gradient(to_bottom_right,#1B0352E8,#E7FFF656)] flex justify-between items-center">
                <div className="flex w-full flex-col gap-5 lg:max-w-[70%]">

                    <ScrollInView className="absolute right-1 top-16" direction="right">
                        <SupportFloatingButton />
                    </ScrollInView>
                    
                    <ScrollInView direction="left">
                        <h1 className="text-white font-bold text-[22px] md:text-[40px] lg:text-[50px]">
                            A powerful, scalable home care platform Designed to help care sheduling providers stay ahead with flexible features that evolve with your agency.
                        </h1>
                    </ScrollInView>
                    
                    <div className="flex flex-row gap-2 md:gap-5">
                        <ScrollInView direction="bottom" delay={0.2}>
                            <Link to='/demo#getStarted' className="flex text-[12px] md:text-[16px] px-2 flex-row text-nowrap gap-2 py-2 md:py-3 md:px-5 cursor-pointer text-white rounded-full shadow-lg bg-[#031539] items-center">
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
        link: "/resources",
        linkText: "Learn more"
    },
    {
        type: "News",
        title: "Leader in Excellence nominations are now open!",
        link: "/blogs",
        linkText: "Nominate your standout"
    },
    {
        type: "Blog",
        title: "Top 5 Technology Trends Impacting Home Care Agencies in 2024.",
        link: "/blogs",
        linkText: "Explore trends"
    },
    
    {
        type: "Update",
        title: "New Features: Voice Notes, Task Templates, and More!",
        link: "/blogs",
        linkText: "See what’s new"
    },
    {
        type: "Blog",
        title: "Top 5 Technology Trends Impacting Home Care Agencies in 2024.",
        link: "/blogs",
        linkText: "Explore trends"
    },
    
    {
        type: "Update",
        title: "New Features: Voice Notes, Task Templates, and More!",
        link: "/blogs",
        linkText: "See what’s new"
    },
    {
        type: "Blog",
        title: "Top 5 Technology Trends Impacting Home Care Agencies in 2024.",
        link: "/blogs",
        linkText: "Explore trends"
    },
    
    {
        type: "Update",
        title: "New Features: Voice Notes, Task Templates, and More!",
        link: "/blogs",
        linkText: "See what’s new"
    },
];




const ScrollableContainer = () => {
    const scrollRef = useRef(null);
    const [scrollDir, setScrollDir] = useState('right');

    const getScrollDistance = () => {
        if (!scrollRef.current) return 0;
        const containerWidth = scrollRef.current.clientWidth;
        return containerWidth / getItemsPerView();
    };

    const getItemsPerView = () => {
        const width = window.innerWidth;
        if (width >= 1024) return 4;
        if (width >= 768) return 2;
        return 1;                   
    };

    const scrollByDistance = (distance, direction) => {
        setScrollDir(direction);
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: distance,
                behavior: 'smooth',
            });
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            const distance = getScrollDistance();
            if (scrollRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
                const maxScrollLeft = scrollWidth - clientWidth;

                if (scrollLeft + distance >= maxScrollLeft) {
                    setScrollDir('left');
                    scrollByDistance(-distance, 'left');
                } else if (scrollLeft <= 0 && scrollDir === 'left') {
                    setScrollDir('right');
                    scrollByDistance(distance, 'right');
                } else {
                    const dir = scrollDir === 'right' ? distance : -distance;
                    scrollByDistance(dir, scrollDir);
                }
            }
        }, 5000);

        return () => clearInterval(interval);
    }, [scrollDir]);

    return (
        <div className="absolute w-[90vw] z-20 bg-white rounded-sm shadow -bottom-25 left-[5vw] flex items-center p-4 overflow-x-hidden">
            <ChevronLeftIcon
                onClick={() => scrollByDistance(-getScrollDistance(), 'left')}
                className="cursor-pointer text-gray-700 hover:text-gray-900 mr-2 w-6 h-6"
            />

            <div
                ref={scrollRef}
                className="flex overflow-x-auto md:overflow-hidden scrollbar-hide w-full scroll-smooth touch-auto"
            >
                {scrollItems.map((item, index) => (
                    <ScrollInView
                        key={index}
                        direction={scrollDir}
                        distance={100}
                        delay={0.05 + index * 0.05}
                        triggerOnce={false}
                    >
                        <div className="flex-shrink-0 w-[82vw] md:w-[45vw] lg:w-[22vw] p-4 shadow-lg border border-gray-100 transition hover:shadow-md bg-white h-full">
                            <p className="text-xs text-gray-500 mb-1">{item.type}</p>
                            <h3 className="font-semibold text-gray-800 mb-2">
                                {item.title}
                            </h3>
                            <Link to={item.link} className="text-blue-600 text-sm font-medium flex items-center">
                                {item.linkText} <ArrowForwardIcon fontSize="small" className="ml-1" />
                            </Link>
                        </div>
                    </ScrollInView>
                ))}
            </div>

            <ChevronRightIcon
                onClick={() => scrollByDistance(getScrollDistance(), 'right')}
                className="cursor-pointer text-gray-700 hover:text-gray-900 ml-2 w-6 h-6"
            />
        </div>
    );
};
