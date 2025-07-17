import React from 'react';
import ScrollInView from './ScrollView';

const ReleaseDetails = () => {
    return (
        <ScrollInView direction="top" delay={0.1}>
            <div className="bg-white overflow-hidden px-6 py-16 max-w-7xl mx-auto text-gray-800 leading-relaxed">
                <p className="text-sm font-semibold text-gray-500 uppercase mb-2">
                    ClockInCare™ Home Care Software
                </p>
                <h1 className="text-4xl font-bold text-gray-700 mb-6">
                    Marking 38 years of innovation
                </h1>
                <p className="mb-6 text-[16px]">
                    Established in 1986, ClockInCare strives to develop Home Care software solutions meeting the highest standards of the industry. The ClockInCare Home Care Software program is based on 38 years of Research and Development, and delivers tremendous capabilities, intuitive modeling features and comprehensive analytical tools allowing to solve developments challenges more efficiently.
                </p>
                <p className="mb-6 text-[16px]">
                    Our R&amp;D developments team is devoted to providing our end users a technology that continues to push boundaries year after year ensuring better productivity to achieve simple and complex Home Care projects. Each new version offers new features, enhanced capabilities and aligns with our vision to offer to the marketplace productive and truly integrated Home Care software solutions. As a result, our end users continuously uncover innovative new features within the program, streamlining their project workflows and enhancing productivity.
                </p>
                <p className="mb-6 text-[16px]">
                    In addition to the list of new features and functionalities presented in this document, version 38 introduces an all-new ribbon-based user interface. This streamlined design offers a professional and intuitive user experience, empowering you to navigate seamlessly through all features and tools. The ribbon layout presents a structured and accessible arrangement of commands and options, enhancing efficiency and productivity in your workflow. Whether you’re a seasoned user or new to our platform, this intuitive interface ensures a smooth and productive experience.
                </p>
                <p className="mb-6 text-[16px]">
                    ClockInCare is committed to providing integrated, innovative, and reliable technologies aiming to increase productivity and success to small, medium, and large multinational organizations.
                </p>
                <p className="text-gray-600 italic">
                    We look forward to you discovering ClockInCare version 38.
                </p>
            </div>
        </ScrollInView>
    );
};

export default ReleaseDetails;
