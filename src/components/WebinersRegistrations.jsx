import React from 'react';
import ScrollInView from './ScrollView';
import banner from '../assets/blog.jpg';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import { Link } from 'react-router-dom';

const WebinersRegistration = () => {
    return (
        <div className="text-gray-700 w-full font-sans overflow-hidden">
            <section className="bg-[#e8eefc] pt-35 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
                {/* Left Side Content */}
                <div className="flex flex-col justify-center px-10 md:px-20 gap-4">

                    <ScrollInView direction="left" delay={0.3}>
                        <Link to="/webiners" className="text-gray-600 text-[16px] hover:text-blue-700 cursor-pointer mt-4">
                            <ArrowBackIosNewIcon className='p-1' />  Back to homepage
                        </Link>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.2}>
                        <span className="text-[#0B5CFF] text-sm font-medium">Zoom Webinar Team | Jul 15, 8 PM GMT+3</span>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.3}>
                        <h1 className="text-2xl md:text-3xl font-semibold leading-tight text-[#041536]">
                            Supercharge Your Efficiency: Zoom’s top time-saving features for your growing business
                        </h1>
                    </ScrollInView>

                    <ScrollInView direction="bottom" delay={0.4}>
                        <img src={banner} alt="Webinar Visual" className="rounded-md shadow-md" />
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.5}>
                        <p className="text-gray-600 text-sm mt-4">
                            Juggling multiple platforms. Switching between apps. Manually pulling data. These small inefficiencies add up—fast. Discover the game-changing power of Zoom, where Meetings, AI Companion, Scheduler, and more come together seamlessly in one place.
                        </p>
                    </ScrollInView>

                    <ScrollInView direction="left" delay={0.6}>
                        <ul className="list-disc list-inside text-sm text-gray-600">
                            <li>Practical ways to incorporate AI Companion into your day to help your team find more white saving time</li>
                            <li>How to effortlessly schedule meetings or virtual consultations with Zoom Scheduler</li>
                            <li>Must know strategies to simplify everyday workflows with Docs, and so much more</li>
                        </ul>
                    </ScrollInView>

                    <ScrollInView direction="bottom" delay={0.7}>
                        <p className="text-sm text-gray-600 mt-2">
                            Register today to reimagine productivity for your growing business.
                        </p>
                    </ScrollInView>
                </div>

                {/* Right Side - Registration Form */}
                <div className='relative p-5 md:p-0 flex justify-end'>
                    <div className="bg-white md:absolute md:top-1/2 left-0 transform md:-translate-y-1/2 rounded-xl overflow-hidden shadow-md max-w-md w-full px-6 py-8 border border-[#00d084]">
                        <h2 className="text-xl font-bold mb-4 text-[#041536]">Register Now!</h2>
                        <p className="text-sm text-gray-500 mb-4">*Required information</p>
                        <form className="space-y-4 text-sm text-gray-700">
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="First Name*" className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded" />
                                <input type="text" placeholder="Last Name*" className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <input type="email" placeholder="Work Email*" className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded" />
                                <input type="email" placeholder="Confirm Email*" className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <select className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded">
                                    <option>Kenya</option>
                                </select>
                                <input type="text" placeholder="Zip Code*" className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded" />
                            </div>
                            <input type="text" placeholder="Phone* (please include Country/Region code)" className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded w-full" />
                            <div className="grid grid-cols-2 gap-4">
                                <select className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded">
                                    <option>Choose One...</option>
                                </select>
                                <input type="text" placeholder="Company Name*" className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <input type="text" placeholder="Job Title*" className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded" />
                                <select className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded">
                                    <option>Choose One...</option>
                                </select>
                            </div>
                            <textarea
                                placeholder="Additional information related to your business needs"
                                className="border border-gray-300 outline-blue-700 text-gray-700 p-2 rounded w-full"
                                rows={3}/>
                            <p className="text-xs text-gray-500">
                                By submitting the form, I agree to the <a href="#" className="text-blue-600 underline">Privacy Policy</a>.
                            </p>
                            <button type="submit" className="bg-blue-600 border border-blue-700 rounded-full text-white py-2 px-6 hover:bg-white hover:text-blue-700 transition-all duration-300">Submit</button>
                        </form>
                    </div>
                    <div className='w-3/4 hidden md:block h-[120vh] bg-[#041536]'></div>
                </div>
            </section>
        </div>
    );
};

export default WebinersRegistration;
