import React, { useState } from 'react';
import { Email } from '@mui/icons-material';
import YouTubeIcon from '@mui/icons-material/YouTube';
import MovieIcon from '@mui/icons-material/Movie';
import ScrollInView from './ScrollView';

const videoList = [
    {
        title: '5 Essential Home Care Tips for Clean, Healthy Spaces',
        url: 'https://www.youtube.com/embed/t7PXTjrV40w',
        duration: '5:00',
    },
    {
        title: 'Preparing Your Home for Safe Home Care',
        url: 'https://www.youtube.com/embed/84wq_xt4EFI',
        duration: '4:20',
    },
    {
        title: 'Caring for Elderly Parents & Yourself',
        url: 'https://www.youtube.com/embed/DlVRIfrz8l4',
        duration: '3:15',
    },
    {
        title: 'What Is In‑Home Elder Care?',
        url: 'https://www.youtube.com/embed/aYbvIDVIvIc',
        duration: '6:05',
    },
    {
        title: 'How to Care for Elderly in Your Own Home',
        url: 'https://www.youtube.com/embed/R1lhupjwlso',
        duration: '7:10',
    },
    {
        title: 'Life‑Saving Home Care Guide Every Family Must Know',
        url: 'https://www.youtube.com/embed/T3BSPeatUzE',
        duration: '8:25',
    },
    {
        title: 'How In‑House Primary Care Works',
        url: 'https://www.youtube.com/embed/oFnZCU8vPp4',
        duration: '9:00',
    },
];

const HelpCenter = () => {
    const [selectedVideo, setSelectedVideo] = useState(videoList[0]);

    return (
        <div className='flex overflow-hidden  justify-center'>
            <div className="flex w-7xl flex-col md:flex-row gap-6 p-6 bg-white h-full">
                {/* Left Panel: Contact Info */}
                <ScrollInView className='w-full md:w-1/4 h-full flex flex-col' direction="left" delay={0.1}>
                    <div className="md:w-full border border-gray-200 rounded-sm p-4 shadow-sm">
                        <div className="flex items-center gap-2 mb-4 text-xl font-semibold">
                            <Email className="text-blue-600" />
                            Help Center
                        </div>
                        <div className="space-y-3 text-[16px] text-gray-700">
                            <div>
                                <strong>Licensing inquiries</strong><br />
                                <a href="mailto:license@clockincare.com" className="text-blue-600">license@clockincare.com</a>
                            </div>
                            <div>
                                <strong>General inquiries</strong><br />
                                <a href="mailto:info@clockincare.com" className="text-blue-600">info@clockincare.com</a>
                            </div>
                            <div>
                                <strong>Support inquiries</strong><br />
                                <a href="mailto:support@clockincare.com" className="text-blue-600">support@clockincare.com</a>
                            </div>
                            <div>
                                <strong>Academic inquiries</strong><br />
                                <a href="mailto:academic@clockincare.com" className="text-blue-600">academic@clockincare.com</a>
                            </div>
                        </div>
                    </div>
                </ScrollInView>

                {/* Right Panel: Webinars */}
                <ScrollInView className='w-full md:w-3/4 h-full flex flex-col' direction="right" delay={0.2}>
                    <div className="md:w-full border border-gray-200 rounded-sm p-4 shadow-sm">
                        <h2 className="text-lg font-semibold mb-4">
                            <MovieIcon className='text-yellow-600' /> Tutorial webinars
                        </h2>

                        <div className="flex flex-col lg:flex-row gap-4">
                            {/* Video Player */}
                            <div className="w-full lg:w-[60%]">
                                <div className="aspect-w-16 aspect-h-9">
                                    <iframe
                                        className="w-full h-60 lg:h-72 rounded-md"
                                        src={selectedVideo.url}
                                        title={selectedVideo.title}
                                        frameBorder="0"
                                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </div>
                            </div>

                            {/* Playlist */}
                            <div className="w-full lg:w-[40%] overflow-x-hidden space-y-2 overflow-y-auto max-h-72">
                                <h3 className="font-medium mb-2">ClockInCare webinar series</h3>
                                {videoList.map((video, idx) => (
                                    <div
                                        key={idx}
                                        onClick={() => setSelectedVideo(video)}
                                        className={`flex items-center gap-3 p-2 cursor-pointer rounded hover:bg-gray-100 ${
                                            selectedVideo.title === video.title ? 'bg-gray-200' : ''
                                        }`}>
                                        <YouTubeIcon className="text-blue-500" style={{ fontSize: 40 }} />
                                        <div className="flex-1">
                                            <p className="text-sm truncate text-wrap">{video.title}</p>
                                            <p className="text-xs text-gray-500">{video.duration}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </ScrollInView>
            </div>
        </div>
    );
};

export default HelpCenter;
