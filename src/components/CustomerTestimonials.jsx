import { Star, ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import ScrollInView from './ScrollView';
import { useRef } from 'react';
import profile from '../assets/profile.png';

const testimonials = [
    {
        quote: "ClockInCare changed how we manage caregivers. It's efficient, reliable, and easy to use.",
        name: "Grace HomeCare",
        image: profile,
        rating: 5
    },
    {
        quote: "Super intuitive and our staff love it. Onboarding was a breeze and support is top notch!",
        name: "Kind Touch Services",
        image: profile,
        rating: 5
    },
    {
        quote: "Support is always responsive. It's been a total game changer for us!",
        name: "TenderLove Agency",
        image: profile,
        rating: 5
    },
    {
        quote: "We saved hours every week just by switching to ClockInCare. It fits perfectly into our flow.",
        name: "HopeBridge Care",
        image: profile,
        rating: 5
    },
    {
        quote: "Impressive UI/UX. Everything feels custom-built for agencies like ours.",
        name: "BrightPath Seniors",
        image: profile,
        rating: 5
    },
];

const CustomerTestimonials = () => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        const container = scrollRef.current;
        if (container) {
            const containerWidth = container.offsetWidth;
            const scrollAmount = Math.floor(containerWidth * 0.8);
            container.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section className="relative bg-gray-50 py-20 px-6">
            <div className="max-w-7xl mx-auto">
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

                {/* Arrow Buttons */}
                <div className="absolute flex items-center justify-center top-1/2 -translate-y-1/2 left-3 md:left-10 z-10">
                    <button
                        onClick={() => scroll('left')}
                        className="bg-white border border-gray-500 shadow-md p-2 rounded-full hover:bg-gray-100 transition"
                        aria-label="Scroll left">
                        <ArrowBackIos fontSize="small" />
                    </button>
                </div>
                <div className="absolute flex items-center justify-center  top-1/2 -translate-y-1/2 right-3 md:right-10 z-10">
                    <button
                        onClick={() => scroll('right')}
                        className="bg-white border border-gray-500 shadow-md p-2 rounded-full hover:bg-gray-100 transition"
                        aria-label="Scroll right">
                        <ArrowForwardIos fontSize="small" />
                    </button>
                </div>

                {/* Testimonials Grid */}
                <div ref={scrollRef} className="overflow-hidden h-auto touch-pan-x">
                    <div className="flex space-x-10 snap-x snap-mandatory px-2 md:px-6 pb-6 scroll-smooth">
                        {testimonials.map((t, i) => (
                            <ScrollInView key={i} direction="bottom" delay={0.2 + i * 0.2}>
                                <div className="min-w-[320px] md:min-w-[390px] bg-white shadow-lg rounded-2xl px-8 pb-10 pt-20 snap-start flex-shrink-0 flex flex-col justify-between h-full hover:shadow-xl transition duration-300">
                                    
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
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CustomerTestimonials;
