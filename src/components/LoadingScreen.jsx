import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 600);
          return 100;
        }
        // Increment progress by a random amount
        const nextProgress = prev + Math.floor(Math.random() * 12) + 6;
        return nextProgress > 100 ? 100 : nextProgress;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-darkBg text-slate-100"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative flex flex-col items-center max-w-sm w-full px-6 text-center">
        {/* Floating background glowing orb */}
        <div className="absolute w-48 h-48 bg-primary-500/10 rounded-full blur-3xl -top-12"></div>
        <div className="absolute w-48 h-48 bg-accent-500/10 rounded-full blur-3xl -bottom-12"></div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.05, 1], opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-4xl md:text-5xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-emerald-400 to-accent-500 mb-8 font-sans"
        >
          PORTFOLIO
        </motion.div>

        {/* Progress Bar Container */}
        <div className="w-64 h-[3px] bg-slate-800 dark:bg-slate-900 rounded-full overflow-hidden mb-3 relative">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-400 via-emerald-500 to-accent-500 rounded-full"
            style={{ width: `${progress}%` }}
            layout
          />
        </div>

        {/* Loading details */}
        <div className="flex justify-between w-64 text-[10px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
          <span>Loading Experience</span>
          <span>{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
