import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain } from 'lucide-react';

const SplashScreen = ({ onComplete }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            if (onComplete) onComplete();
        }, 2500);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
            style={{ background: '#F9FAFB' }}
        >
            {/* Ambient Background Glow */}
            <div className="absolute w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none" style={{ background: 'rgba(8,145,178,0.08)' }} />
            <div className="absolute w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none translate-x-20 translate-y-20" style={{ background: 'rgba(249,115,22,0.06)' }} />

            <div className="relative flex flex-col items-center max-w-md px-6 text-center">
                {/* Pulsing Logo Icon */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{
                        scale: [0.95, 1.05, 0.95],
                        opacity: 1
                    }}
                    transition={{
                        scale: {
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        },
                        opacity: {
                            duration: 0.8,
                            ease: "easeOut"
                        }
                    }}
                    className="relative mb-8"
                >
                    {/* Glow backdrop */}
                    <div className="absolute inset-0 rounded-full blur-2xl transform scale-125" style={{ background: 'rgba(8,145,178,0.15)' }} />

                    <div className="relative flex items-center justify-center w-24 h-24 rounded-3xl bg-white border border-cyan-200 shadow-lg shadow-cyan-100/50">
                        <Brain className="w-12 h-12" style={{ color: '#0891B2' }} />
                    </div>
                </motion.div>

                {/* Animated App Title */}
                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="text-4xl md:text-5xl font-extrabold tracking-widest mb-3 uppercase"
                    style={{ color: '#0F172A' }}
                >
                    Career Advisor
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="text-sm md:text-base font-medium tracking-wide mb-10"
                    style={{ color: '#64748B' }}
                >
                    AI-Powered Professional Guidance
                </motion.p>

                {/* Progress Loader Bar */}
                <div className="w-64 h-1.5 bg-slate-200 rounded-full overflow-hidden relative">
                    <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        onAnimationComplete={onComplete}
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #0891B2, #06B6D4, #F97316)' }}
                    />
                </div>
            </div>
        </motion.div>
    );
};

export default SplashScreen;
