import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function ExperienceIntro({ isActive, onComplete }) {
  const [stage, setStage] = useState('idle'); // idle -> enter -> active -> exit -> done

  useEffect(() => {
    if (!isActive) {
      setStage('idle');
      return;
    }

    setStage('active');

    // Prevent body scroll during full-screen animation
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Sequence timing:
    // 0.0s - 2.8s: Text reveal and luminous glow
    // 2.9s: Trigger page transition callback
    // 3.4s: Complete exit and cleanup
    const transitionTimer = setTimeout(() => {
      setStage('exit');
    }, 2850);

    const completeTimer = setTimeout(() => {
      if (onComplete) {
        onComplete();
      }
      setStage('idle');
    }, 3400);

    return () => {
      clearTimeout(transitionTimer);
      clearTimeout(completeTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, [isActive, onComplete]);

  if (!isActive) return null;

  // Staggered words for modern reveal animation
  const phraseWords = [
    { text: 'Welcome', highlight: false },
    { text: 'to', highlight: false },
    { text: 'the', highlight: false },
    { text: 'Era', highlight: false },
    { text: 'of', highlight: false },
    { text: 'a', highlight: false },
    { text: 'Whole', highlight: true },
    { text: 'New', highlight: true },
    { text: 'Experience', highlight: true }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.11,
        delayChildren: 0.25
      }
    },
    exit: {
      opacity: 0,
      scale: 1.05,
      filter: 'blur(10px)',
      transition: {
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 35,
      filter: 'blur(8px)',
      scale: 0.94
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      scale: 1,
      transition: {
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          key="experience-intro-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] bg-[#FAF8FF] flex flex-col items-center justify-center overflow-hidden select-none pointer-events-auto"
        >
          {/* Multi-Tone Iridescent Soft Light Gradient Backdrop */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#F5F3FF] via-[#F0F7FF] to-[#E6F4FE] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,_var(--tw-gradient-stops))] from-white via-white/80 to-transparent opacity-90 pointer-events-none" />

          {/* Dynamic Floating Pastel Glow Orbs */}
          {/* Orb 1: Azure Sky (Top-Left) */}
          <motion.div
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              scale: [1, 1.25, 1],
              opacity: [0.35, 0.65, 0.35]
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-[15%] left-[20%] -translate-x-1/2 -translate-y-1/2 w-[420px] sm:w-[580px] h-[420px] sm:h-[580px] bg-gradient-to-tr from-sky-400/35 to-blue-500/25 rounded-full blur-[140px] pointer-events-none"
          />

          {/* Orb 2: Royal Periwinkle / Violet (Top-Right) */}
          <motion.div
            animate={{
              x: [0, -25, 0],
              y: [0, 25, 0],
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.55, 0.3]
            }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.3
            }}
            className="absolute top-[20%] right-[15%] translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[540px] h-[400px] sm:h-[540px] bg-gradient-to-bl from-violet-300/35 to-indigo-300/25 rounded-full blur-[150px] pointer-events-none"
          />

          {/* Orb 3: Crystal Cyan / Mint (Bottom-Center) */}
          <motion.div
            animate={{
              x: [0, 20, 0],
              y: [0, -15, 0],
              scale: [0.95, 1.18, 0.95],
              opacity: [0.25, 0.5, 0.25]
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.6
            }}
            className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[450px] sm:w-[620px] h-[350px] sm:h-[450px] bg-gradient-to-t from-cyan-300/35 via-teal-200/25 to-transparent rounded-full blur-[140px] pointer-events-none"
          />

          {/* Orb 4: Subtle Pearlescent Warm Mist (Center) */}
          <motion.div
            animate={{
              scale: [0.9, 1.15, 0.9],
              opacity: [0.2, 0.45, 0.2]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.9
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[700px] h-[550px] sm:h-[700px] bg-gradient-to-r from-amber-200/20 via-rose-200/20 to-blue-200/25 rounded-full blur-[160px] pointer-events-none"
          />

          {/* Subtle Clean Radial Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-35">
            <motion.div
              animate={{ rotate: 360, scale: [0.96, 1.04, 0.96] }}
              transition={{ rotate: { duration: 25, repeat: Infinity, ease: 'linear' }, scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
              className="w-[520px] sm:w-[780px] h-[520px] sm:h-[780px] rounded-full border border-indigo-300/30 border-dashed"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[360px] sm:w-[540px] h-[360px] sm:h-[540px] rounded-full border border-cyan-400/25"
            />
          </div>

          {/* Main Content Container */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={stage === 'exit' ? 'exit' : 'visible'}
            className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 text-center flex flex-col items-center justify-center my-auto"
          >
            {/* Top Badge: Frosted Glass Capsule */}
            <motion.div
              variants={wordVariants}
              className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/90 border border-indigo-200/70 text-[#004AAD] text-xs sm:text-sm font-extrabold uppercase tracking-widest mb-6 sm:mb-8 shadow-[0_4px_20px_rgba(99,102,241,0.12)] backdrop-blur-md"
            >
              <Sparkles className="h-4 w-4 text-[#004AAD] animate-pulse" />
              <span>BETA Experience Onboarding</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#004AAD] animate-ping" />
            </motion.div>

            {/* The Main Staggered Phrase with High-Contrast Dark Text & Vibrant Gradient */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.25] sm:leading-[1.2] max-w-4xl font-['Plus_Jakarta_Sans',sans-serif]">
              <div className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2 sm:gap-y-3">
                {phraseWords.map((word, index) => (
                  <motion.span
                    key={index}
                    variants={wordVariants}
                    className={`inline-block ${
                      word.highlight
                        ? 'bg-gradient-to-r from-[#004AAD] via-[#0284C7] to-[#7C3AED] bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(0,74,173,0.18)]'
                        : 'text-slate-900 drop-shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                    }`}
                  >
                    {word.text}
                  </motion.span>
                ))}
              </div>
            </h1>

            {/* Luminous Glowing Divider Bar */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-10 h-[2px] w-48 sm:w-64 bg-gradient-to-r from-transparent via-[#004AAD] to-transparent shadow-[0_0_14px_rgba(0,74,173,0.35)]"
            />

            {/* Subtitle / Transition Status in Crisp Slate */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="mt-4 sm:mt-6 text-xs sm:text-sm text-slate-600 tracking-wider uppercase font-semibold flex items-center justify-center space-x-2"
            >
              <span>Entering Unified Login Gateway</span>
              <span className="inline-block animate-pulse text-[#004AAD] font-bold">...</span>
            </motion.p>
          </motion.div>

          {/* Minimalist Bottom Progress Line on Light Track */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200/80 overflow-hidden">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 3.1, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-[#004AAD] via-[#0284C7] via-[#38BDF8] to-[#7C3AED] shadow-[0_0_12px_rgba(0,74,173,0.35)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
