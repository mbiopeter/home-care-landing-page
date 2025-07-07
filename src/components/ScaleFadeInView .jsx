import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const ScaleFadeInView = ({
    children,
    delay = 0,
    duration = 1.5, // Slower fade
    initialScale = 0,
    className = '',
}) => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: initialScale }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: initialScale }}
            transition={{
                opacity: { delay, duration, ease: 'easeOut' },
                scale: { delay, duration: 0.8, ease: 'easeOut' }, // faster than opacity
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default ScaleFadeInView;
