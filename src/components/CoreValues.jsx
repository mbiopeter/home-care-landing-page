import React from 'react';
import ScrollInView from './ScrollView';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';

const values = [
    {
        icon: <VerifiedUserIcon sx={{ fontSize: 60 }} className="text-blue-600" />,
        title: 'Integrity & Trust',
        desc: 'We prioritize transparency and reliability in everything we build and do — your data and care are in good hands.',
    },
    {
        icon: <PeopleAltIcon sx={{ fontSize: 60 }} className="text-blue-600" />,
        title: 'Client-Centered Design',
        desc: 'Every feature in ClockInCare is shaped by the real-world needs of caregivers, clients, and agency administrators.',
    },
    {
        icon: <AutoGraphIcon sx={{ fontSize: 60 }} className="text-blue-600" />,
        title: 'Innovation for Impact',
        desc: 'We build forward-thinking tools that help agencies grow and deliver better care, without the complexity.',
    },
];

const CoreValues = () => {
    return (
        <ScrollInView direction="bottom" distance={50} duration={0.6}>
            <section className="max-w-7xl flex flex-col justify-center mx-auto px-5 py-14" id='values'>
                <span className="text-[18px] font-bold text-blue-700 text-center">Our Core Values</span><br/>
                <span className="text-3xl font-bold text-center mb-10">The ClockInCare Team Thrives on These Guiding Principles</span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {values.map((value, idx) => (
                        <div key={idx} className="text-center bg-white rounded-sm border border-gray-200 p-6 shadow hover:shadow-md transition">
                            <div className="mb-4 flex justify-center">
                                {value.icon}
                            </div>
                            <h3 className="text-[25px] font-semibold mb-2">{value.title}</h3>
                            <p className="text-gray-600 text-[16px]">{value.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </ScrollInView>
    );
};

export default CoreValues;
