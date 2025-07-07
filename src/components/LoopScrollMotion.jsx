import React from 'react';
import { motion } from 'framer-motion';

const LoopScrollMotion = ({
    children,
    xDistance = 0,      
    yDistance = 0,         
    duration = 2,     
    className = '',
}) => {
    return (
        <motion.div
            animate={{
                x: [0, xDistance, 0],
                y: [0, yDistance, 0],
            }}
            transition={{
                duration,
                repeat: Infinity,
                ease: 'linear',
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default LoopScrollMotion;
