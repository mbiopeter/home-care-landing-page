import React from "react";
import ScrollInView from "./ScrollView";
import about from '../assets/about.png'
import LoopScrollMotion from "./LoopScrollMotion";

const HomeCareDescription = () => {
    return (
        <div className="bg-white px-6 md:px-20 flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
                <ScrollInView>
                    <h2 className="text-2xl  md:text-3xl font-semibold text-gray-800 mb-6">
                        <span className="text-purple-800">SCALABLE</span>{" "}
                        <span className="text-teal-500 font-bold">+</span>{" "}
                        <span className="text-rose-700">POWERFUL</span>{" "}
                        <span className="text-teal-500 font-bold">+</span>{" "}
                        <span className="text-indigo-600">FLEXIBLE</span>
                    </h2>
                </ScrollInView>
                <ScrollInView delay={0.5}>
                    <p className="text-gray-700 mb-4">
                        ClockInCare delivers a powerful and adaptable platform built specifically to support the unique demands of non-medical home care agencies—no matter their size or complexity.
                    </p>
                    <p className="text-gray-700">
                    With hundreds of 5-star{" "}
                    <a href="#"
                        className="text-blue-600 underline hover:text-blue-800">
                        reviews
                    </a>{" "}
                        ClockInCare is trusted by users on G2, Capterra, and GetApp for making operations simpler and smarter. We help you streamline every part of your agency, so you and your team can stay focused on providing compassionate, high-quality care.
                    </p>
                </ScrollInView>
            </div>

            {/* Image Section */}
            <div className="w-full md:w-1/2 flex h-[50vh] md:h-[60vh] overflow-hidden items-center justify-center">
                <ScrollInView direction="bottom" delay={0.7}>
                    <LoopScrollMotion n yDistance={30} duration={2}>
                        <img src={about} className="h-[500px] md:h-[700px]"/>
                    </LoopScrollMotion>
                </ScrollInView>
            </div>
        </div>
    );
};

export default HomeCareDescription;
