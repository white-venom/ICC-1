import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_STEPS = [
  "Harvesting Giza Cotton...",
  "Spinning Imperial 180s Thread...",
  "Weaving Jacquard Satin...",
  "Forming Cutaway Collars...",
  "Setting Mother-of-Pearl Buttons...",
  "Embroidering Custom Monograms...",
  "Final Inspection & Steaming...",
  "Entering ICC Showroom..."
];

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const totalDuration = 3500; // 3.5s loading time
    const intervalTime = 35;
    const increment = 100 / (totalDuration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsVisible(false);
            if (onFinish) onFinish();
          }, 500);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onFinish]);

  useEffect(() => {
    const stepPart = 100 / LOADING_STEPS.length;
    const currentStep = Math.min(
      Math.floor(progress / stepPart),
      LOADING_STEPS.length - 1
    );
    setStepIndex(currentStep);
  }, [progress]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[999999] bg-[#050505] flex flex-col items-center justify-center px-6"
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Subtle moving particles in loader background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(197,168,128,0.08),rgba(0,0,0,0))]" />
          
          <div className="w-full max-w-md relative z-10 flex flex-col items-center">
            {/* Elegant Brand Logo */}
            <motion.h1 
              className="font-serif text-3xl tracking-[0.25em] text-white mb-1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              ICC
            </motion.h1>
            <motion.span 
              className="text-[0.6rem] tracking-[0.4em] uppercase text-luxury-gold mb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
            >
              Haute Couture
            </motion.span>

            {/* Premium Animated SVG: Thread sketching a luxury shirt */}
            <div className="w-32 h-32 mb-12 relative">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full text-luxury-gold"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Torso & Sleeves outline */}
                <motion.path
                  d="M 20 20 L 32 15 L 38 22 L 50 16 L 62 22 L 68 15 L 80 20 L 76 45 L 70 43 L 70 85 L 30 85 L 30 43 L 24 45 Z"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 3, ease: "easeInOut" }}
                />
                {/* Collar */}
                <motion.path
                  d="M 38 22 L 50 30 L 62 22"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.8, duration: 2, ease: "easeInOut" }}
                />
                {/* Placket */}
                <motion.path
                  d="M 50 30 L 50 85"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.2, duration: 1.5, ease: "easeInOut" }}
                />
                {/* Left pocket */}
                <motion.path
                  d="M 35 40 L 43 40 L 43 48 L 39 52 L 35 48 Z"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.6, duration: 1.5, ease: "easeInOut" }}
                />
              </svg>
              {/* Central glowing indicator */}
              <div className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-luxury-gold/5 blur-xl animate-pulse" />
            </div>

            {/* Stepped process indicator text */}
            <div className="h-6 overflow-hidden mb-4 text-center">
              <motion.p
                key={stepIndex}
                className="text-xs uppercase tracking-[0.15em] text-luxury-lightgold/80"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                {LOADING_STEPS[stepIndex]}
              </motion.p>
            </div>

            {/* Luxury progress bar */}
            <div className="w-64 h-[1px] bg-luxury-charcoal relative overflow-hidden rounded-full">
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-luxury-darkgold via-luxury-gold to-luxury-lightgold"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Percentage indicator */}
            <motion.p 
              className="text-[0.65rem] tracking-[0.3em] text-luxury-gold mt-3 font-medium font-sans"
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              {Math.floor(progress)}% TAILORED
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
