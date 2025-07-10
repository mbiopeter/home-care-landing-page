import { Star, ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import ScrollInView from './ScrollView';
import { useState, useEffect, useRef } from 'react';
import profile from '../assets/profile.png';

const testimonials = [
    {
        quote: "ClockInCare changed how we manage caregivers. It's efficient, reliable, and easy to use.",
        name: "Grace HomeCare",
        image: profile,
        rating: 5,
    },
    {
        quote: "Super intuitive and our staff love it. Onboarding was a breeze and support is top notch!",
        name: "Kind Touch Services",
        image: profile,
        rating: 5,
    },
    {
        quote: "Support is always responsive. It's been a total game changer for us!",
        name: "TenderLove Agency",
        image: profile,
        rating: 5,
    },
    {
        quote: "We saved hours every week just by switching to ClockInCare. It fits perfectly into our flow.",
        name: "HopeBridge Care",
        image: profile,
        rating: 5,
    },
    {
        quote: "Impressive UI/UX. Everything feels custom-built for agencies like ours.",
        name: "BrightPath Seniors",
        image: profile,
        rating: 5,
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

    const maxIndex = testimonials.length - visibleCount;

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
        }
    };

    const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + visibleCount);
    const prevVisible = testimonials.slice(prevIndex, prevIndex + visibleCount);

    return (
        <section className="relative bg-gray-50 overflow-hidden py-20 px-6">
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

                {/* Navigation Buttons */}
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
                        disabled={currentIndex >= maxIndex}
                        className="bg-white border border-gray-500 shadow-md p-2 rounded-full hover:bg-gray-100 transition disabled:opacity-40"
                        aria-label="Next testimonials">
                        <ArrowForwardIos fontSize="small" />
                    </button>
                </div>

                {/* Testimonials Grid */}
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
                            <div className="bg-white shadow-lg rounded-2xl px-3 md:px-8 pb-10 pt-20 flex flex-col justify-between h-full hover:shadow-xl transition duration-300">
                                <div className="flex justify-center -mt-16 mb-6">
                                    <img src={t.image} alt={t.name} className="w-20 h-20 rounded-full border-4 border-white shadow-md object-cover"/>
                                </div>
                                <p className="text-gray-600 italic text-base text-center mb-6 leading-relaxed">
                                    “{t.quote}”
                                </p>
                                <div className="flex justify-center text-yellow-500 mb-3">
                                    {Array.from({ length: t.rating }).map((_, idx) => (
                                    <Star key={idx} fontSize="small" />
                                    ))}
                                </div>
                                <div className="text-center">
                                    <p className="text-gray-800 font-semibold text-lg">{t.name}</p>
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
