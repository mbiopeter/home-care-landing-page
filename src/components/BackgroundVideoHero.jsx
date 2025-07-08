import React, { useEffect, useState } from "react";
import GLightbox from "glightbox";
import 'glightbox/dist/css/glightbox.min.css';

import video from '../assets/video.mp4';
import banner from '../assets/banner.png';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import ScrollInView from "./ScrollView";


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
        <div className="relative w-full h-[80vh] lg:h-[100vh] overflow-hidden">
            <video className="absolute top-0 left-0 w-full h-full object-cover" src={video} autoPlay loop muted playsInline />
            <div className="absolute lg:pt-30 top-0 z-1 pr-5 pl-5 md:pl-10 lg:pl-20 lg:pr-0 inset-0  bg-[linear-gradient(to_bottom_right,#1B0352E8,#E7FFF656)]  flex justify-between items-center">
                <div className="flex flex-col gap-5 lg:max-w-[70%]">
                    <ScrollInView direction="left">
                        <h1 className="text-white font-bold text-[22px] md:text-[40px] lg:text-[50px]">
                            A powerful, scalable home care platform designed to help providers stay ahead with flexible features that evolve with your agency.
                        </h1>
                    </ScrollInView>
                    
                    <div className="flex flex-row gap-2 md:gap-5">
                        <ScrollInView direction="bottom" delay={0.2}>
                            <button className="flex text-[12px] md:text-[16px] px-2 flex-row text-nowrap gap-2 py-2 md:py-3 md:px-5 cursor-pointer text-white rounded-full shadow-lg bg-[#031539] items-center">
                                Schedule a demo
                                <ArrowForwardIcon />
                            </button>
                        </ScrollInView>
                        <ScrollInView direction="bottom" delay={0.4}>
                        <a  href="https://www.youtube.com/watch?v=Y7f98aduVJ8" className={`glightbox z-9999 text-[12px] md:text-[16px] flex flex-row text-nowrap gap-2 px-2 py-2 md:py-3 md:px-5 cursor-pointer text-white rounded-full shadow-lg bg-[#031539] items-center`}>
                            Watch a Video
                            <PlayArrowIcon />
                        </a>
                        </ScrollInView>
                    </div>

                </div>
                <ScrollInView className="h-full" direction="bottom" delay={0.6} distance={200}>
                    <img className="hidden lg:flex w-150 h-full" src={banner} />
                </ScrollInView>
            </div>
        </div>
    );
};

export default BackgroundVideoHero;
