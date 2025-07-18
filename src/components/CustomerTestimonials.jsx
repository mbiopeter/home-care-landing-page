import { Star, ArrowBackIos, ArrowForwardIos, Business, Home, LocalHospital, Groups, VolunteerActivism } from '@mui/icons-material';
import ScrollInView from './ScrollView';
import { useState, useEffect, useRef } from 'react';

const testimonials = [
    {
        quote: "ClockInCare completely transformed how we manage caregivers. It's efficient, reliable, and incredibly user-friendly.",
        name: "Operations Director",
        agency: "Grace HomeCare",
        rating: 5,
        icon: <Business style={{ fontSize: 50 }} className="text-blue-600" />
    },
    {
        quote: "Super intuitive platform our staff loves it. Onboarding was effortless and support has been exceptional.",
        name: "HR Manager",
        agency: "Kind Touch Services",
        rating: 5,
        icon: <Home style={{ fontSize: 50 }} className="text-green-600" />
    },
    {
        quote: "Their team is always responsive. This software has truly been a game changer for us.",
        name: "Support Lead",
        agency: "TenderLove Agency",
        rating: 5,
        icon: <LocalHospital style={{ fontSize: 50 }} className="text-red-600" />
    },
    {
        quote: "We save hours every week just by using ClockInCare. It fits seamlessly into our workflow.",
        name: "Finance Coordinator",
        agency: "HopeBridge Care",
        rating: 5,
        icon: <Groups style={{ fontSize: 50 }} className="text-purple-600" />
    },
    {
        quote: "Impressive design and user experience. Everything feels purpose-built for agencies like ours.",
        name: "Executive Director",
        agency: "BrightPath Seniors",
        rating: 5,
        icon: <VolunteerActivism style={{ fontSize: 50 }} className="text-yellow-600" />
    },
];

const getVisibleCount = () => {
    if (typeof window === 'undefined') return 1;
    const width = window.innerWidth;
    if (width < 640) return 1;
    if (width < 1024) return 2;
    return 3;
};

const CustomerTestimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleCount, setVisibleCount] = useState(getVisibleCount());
    const [prevIndex, setPrevIndex] = useState(0);
    const [animationDirection, setAnimationDirection] = useState('bottom');
    const direction = useRef('right');

    const maxIndex = testimonials.length - visibleCount;

    useEffect(() => {
        const handleResize = () => {
            const count = getVisibleCount();
            setVisibleCount(count);
            setCurrentIndex(0);
            setPrevIndex(0);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handlePrev = () => {
        if (currentIndex > 0) {
            setAnimationDirection('left');
            direction.current = 'left';
            setPrevIndex(currentIndex);
            setCurrentIndex((prev) => Math.max(0, prev - 1));
        }
    };

    const handleNext = () => {
        if (currentIndex < maxIndex) {
            setAnimationDirection('right');
            direction.current = 'right';
            setPrevIndex(currentIndex);
            setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
        } else {
            // Loop back to start
            setAnimationDirection('right');
            direction.current = 'right';
            setPrevIndex(currentIndex);
            setCurrentIndex(0);
        }
    };

    //Auto-scroll every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 5000);

        return () => clearInterval(interval);
    }, [currentIndex, visibleCount]);

    const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + visibleCount);
    const prevVisible = testimonials.slice(prevIndex, prevIndex + visibleCount);

    return (
        <section className="relative bg-gray-50 overflow-hidden py-20 px-6" id='testimonials'>
            <div className="max-w-6xl mx-auto">
                <ScrollInView direction="top" delay={0.1}>
                    <div className="text-center mb-12">
                        <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold mb-2">
                            Testimonials
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Hear From Our Customers
                        </h2>
                    </div>
                </ScrollInView>

                {/* Navigation */}
                <div className="absolute top-1/2 -translate-y-1/2 left-3 md:left-10 z-10">
                    <button
                        onClick={handlePrev}
                        disabled={currentIndex === 0}
                        className="bg-white border border-gray-500 shadow-md p-2 rounded-full hover:bg-gray-100 transition disabled:opacity-40"
                        aria-label="Previous testimonials">
                        <ArrowBackIos fontSize="small" />
                    </button>
                </div>
                <div className="absolute top-1/2 -translate-y-1/2 right-3 md:right-10 z-10">
                    <button
                        onClick={handleNext}
                        className="bg-white border border-gray-500 shadow-md p-2 rounded-full hover:bg-gray-100 transition"
                        aria-label="Next testimonials">
                        <ArrowForwardIos fontSize="small" />
                    </button>
                </div>

                {/* Testimonials */}
                <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-2 md:px-6 pb-6">
                    {visibleTestimonials.map((t, i) => {
                        const isNew = !prevVisible.includes(t);
                        return (
                            <ScrollInView
                                key={`${currentIndex}-${i}`}
                                distance={200}
                                direction={animationDirection}
                                delay={isNew ? 0.1 + i * 0.1 : 0}
                                triggerOnce={!isNew}>
                                <div className="bg-white shadow-lg rounded-2xl px-5 md:px-8 pb-10 pt-14 flex flex-col justify-between h-full hover:shadow-xl transition duration-300">
                                    <div className="flex justify-center mb-6">
                                        {t.icon}
                                    </div>
                                    <p className="text-gray-700 text-base text-center mb-6 leading-relaxed">
                                        {t.quote}
                                    </p>
                                    <div className="text-center mb-2">
                                        <p className="text-xl font-bold text-gray-900">{t.agency}</p>
                                        <p className="text-sm text-gray-500">{t.name}</p>
                                    </div>
                                </div>
                            </ScrollInView>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default CustomerTestimonials;
