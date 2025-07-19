import { useState, useRef } from 'react';
import { ExpandMore, ExpandLess } from '@mui/icons-material';
import ScrollInView from './ScrollView';

const FAQSection = ({faqData}) => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleQuestion = (index) => {
        setOpenIndex(index === openIndex ? null : index);
    };

    return (
        <section className="bg-gray-50 py-16 px-6 overflow-hidden " id='questions'>
            <div className="max-w-6xl mx-auto ">
                <ScrollInView direction="bottom" delay={0.1}>
                <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
                    Frequently Asked Questions
                </h2>
                </ScrollInView>
                <div className="space-y-4">
                    {faqData.map((item, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <ScrollInView key={index} direction="bottom" delay={0.1 + index * 0.1}>
                                    <div className="bg-white border border-gray-100 rounded-sm shadow-sm overflow-hidden transition-all duration-300">
                                    <button
                                        onClick={() => toggleQuestion(index)}
                                        className="w-full flex justify-between items-center px-6 py-5 text-left text-gray-900 font-medium hover:bg-gray-100 transition">
                                            {item.question}
                                            <span className="ml-4 text-gray-500 transform transition-transform duration-300">
                                            {isOpen ? <ExpandLess /> : <ExpandMore />}
                                        </span>
                                    </button>
                                    <div
                                        className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[400px] py-4' : 'max-h-0'}`}>
                                        <div className="text-[16px] text-gray-700 whitespace-pre-line">
                                            {item.answer}
                                        </div>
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

export default FAQSection;
