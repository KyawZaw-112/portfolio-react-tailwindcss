import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const LoadingPage = () => {
    const [visible, setVisible] = useState(true);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.9, ease: 'easeInOut' }}
                    onAnimationComplete={() => setVisible(false)}
                    className="fixed inset-0 z-50 bg-[#0a0a0b] flex items-center justify-center gap-4 px-6 pointer-events-none"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="font-neue text-xl sm:text-2xl md:text-3xl tracking-widest text-zinc-100 font-thin"
                    >
                        Kyaw Zaw Win
                    </motion.h1>
                    <motion.span
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.4, delay: 0.15, ease: 'easeOut' }}
                        className="h-px w-8 bg-zinc-700 origin-left"
                    />
                    <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' }}
                        className="font-share text-xs sm:text-sm tracking-widest uppercase text-zinc-400"
                    >
                        Portfolio
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LoadingPage;
