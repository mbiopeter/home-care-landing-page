import React from 'react';
import { Link } from 'react-router-dom';
import ScrollInView from './ScrollView';
import ErrorIcon from '@mui/icons-material/Error';

const data = [
    {
        title: 'Licensing/installation support',
        info: 'Find system requirements, troubleshooting tips, and installation help - all in one place. Need more assistance? Contact us or submit a ticket.',
        route: '/customer-support/licensing'
    },
    {
        title: 'Technical support',
        info: 'ClcokInCare™ end users benefit from an outstanding technical support carried by the most dedicated team of senior professional engineers.',
        route: '/customer-support/tech'
    },
    {
        title: 'Latest software release',
        info: `At ClcokInCare, we're dedicated to providing fully integrated, innovative, and reliable technologies to enhance productivity for our end-users. Active subscribers get access to all new releases.`,
        route: '/customer-support/Software-release'
    },
];

const CustomerSupportComp = () => {
    return (
        <div className='flex w-full justify-center overflow-hidden'>
            <div className='flex flex-col justify-center items-center py-10 px-5 gap-5 max-w-7xl'>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
                    {data.map((item, index) => (
                        <ScrollInView 
                            key={index}
                            direction="top" 
                            delay={0.1 * (index + 1)}>
                            <Link 
                                to={item.route} 
                                className='rounded-sm border-gray-200 p-4 shadow flex flex-col h-full gap-2'>
                                <h2 className='text-[18px] text-gray-700 font-semibold'>
                                    {item.title}
                                </h2>
                                <span className='text-[15px] text-gray-700'>
                                    {item.info}
                                </span>
                                <span className='text-[15px] text-gray-700'>
                                    <ErrorIcon className='text-blue-700' /> Access support center
                                </span>
                            </Link>
                        </ScrollInView>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CustomerSupportComp;
