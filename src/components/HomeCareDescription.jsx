import React from "react";
import ScrollInView from "./ScrollView";
import about from "../assets/about.png";
import LoopScrollMotion from "./LoopScrollMotion";

const HomeCareDescription = () => {
    return (
        <section className="bg-white py-10 px-6 md:px-20 overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left: Text Content */}
                <div>
                <ScrollInView direction="top" delay={0.1}>
                    <p className="text-sm font-semibold uppercase text-purple-600 tracking-widest mb-2">
                    Built for Care Agencies
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-snug">
                    <span className="text-purple-700">Scalable</span>{" "}
                    <span className="text-teal-500 font-bold">+</span>{" "}
                    <span className="text-rose-600">Powerful</span>{" "}
                    <span className="text-teal-500 font-bold">+</span>{" "}
                    <span className="text-indigo-600">Flexible</span>
                    </h2>
                </ScrollInView>

                <ScrollInView direction="bottom" delay={0.4}>
                    <p className="text-gray-700 text-base md:text-lg mb-4 leading-relaxed">
                        ClockInCare delivers a modern, intelligent platform tailored to the unique needs of home care agencies — regardless of size or complexity. Our features scale with your team and adapt to your workflow.
                    </p>
                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                        Backed by hundreds of 5-star{" "}
                    <a href="#" className="text-blue-600 underline hover:text-blue-800 transition">
                        reviews
                    </a>
                        , ClockInCare is trusted by agencies on G2, Capterra, and GetApp. From onboarding to daily operations, we help you reduce admin burden so you can focus on compassionate, high-quality care.
                    </p>
                </ScrollInView>
                </div>

                {/* Right: Image */}
                <div className="flex justify-center items-center">
                    <ScrollInView direction="right" delay={0.6}>
                        <LoopScrollMotion yDistance={20} duration={2}>
                            <img src={about} alt="ClockInCare Software Overview" className="w-full max-w-[500px] md:max-w-[600px] h-auto object-contain"/>
                        </LoopScrollMotion>
                    </ScrollInView>
                </div>
            </div>
        </section>
    );
};

export default HomeCareDescription;
