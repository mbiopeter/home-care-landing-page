import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const ScrollInView = ({
    children,
    direction = 'left', // 'left', 'right', 'top', 'bottom'
    delay = 0,
    duration = 0.9,
    distance = 100,
    className = '',
}) => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const getInitialPosition = () => {
        switch (direction) {
            case 'right':
                return { x: distance, y: 0 };
            case 'top':
                return { x: 0, y: -distance };
            case 'bottom':
                return { x: 0, y: distance };
            case 'left':
            default:
                return { x: -distance, y: 0 };
        }
    };

    return (
        <motion.div
            ref={ref}
            initial={{ ...getInitialPosition(), opacity: 0 }}
            animate={inView ? { x: 0, y: 0, opacity: 1 } : { opacity: 0 }}
            transition={{ delay, duration, ease: 'easeOut' }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default ScrollInView;
