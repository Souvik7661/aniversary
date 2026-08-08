import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Headphones, Heart, Sparkles } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

interface IntroScreenProps {
  onEnter: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onEnter }) => {
  const [step, setStep] = useState<number>(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Step 0: "Before you enter..."
    const timer1 = setTimeout(() => setStep(1), 1800);
    // Step 1: "there's something I made for you."
    const timer2 = setTimeout(() => setStep(2), 3600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleEnterClick = () => {
    setIsExiting(true);
    // Start ambient soundtrack synthesized melody
    audioSynth.start();

    setTimeout(() => {
      onEnter();
    }, 1200);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.15, filter: 'blur(10px)' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] px-6 text-center select-none"
        >
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#721226]/20 via-[#0D0A0C]/80 to-[#080808] pointer-events-none" />

          {/* Animated Ambient Particles */}
          <div className="absolute inset-0 opacity-40 pointer-events-none bg-grain" />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            {/* Step 0 & 1 Text Reveal */}
            <div className="min-h-[140px] flex flex-col items-center justify-center">
              {step >= 0 && (
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2 }}
                  className="font-serif-luxury text-2xl md:text-4xl text-[#F7F2F4]/70 italic font-light tracking-wide mb-3"
                >
                  Before you enter...
                </motion.p>
              )}

              {step >= 1 && (
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.4 }}
                  className="font-serif-luxury text-3xl md:text-5xl lg:text-6xl text-[#F7F2F4] font-medium tracking-tight leading-tight"
                >
                  there's something I made for you.
                </motion.h1>
              )}
            </div>

            {/* Step 2: Glowing Enter Button & Headphone Note */}
            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="mt-10 flex flex-col items-center gap-6"
              >
                <button
                  onClick={handleEnterClick}
                  className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-[#721226] via-[#8B0000] to-[#4A0E17] text-[#F7F2F4] font-sans font-semibold tracking-wider text-sm md:text-base border border-[#F598F2]/40 shadow-[0_0_35px_rgba(114,18,38,0.6)] hover:shadow-[0_0_50px_rgba(245,152,242,0.6)] hover:border-[#F598F2] hover:scale-105 active:scale-95 transition-all duration-500 overflow-hidden flex items-center gap-3"
                >
                  <Sparkles className="w-4 h-4 text-[#F598F2] animate-spin" style={{ animationDuration: '8s' }} />
                  <span>ENTER OUR STORY</span>
                  <Heart className="w-4 h-4 text-[#F598F2] fill-[#F598F2] group-hover:scale-125 transition-transform" />
                  
                  {/* Subtle Inner Glow Sheen */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </button>

                <div className="flex items-center gap-2 text-xs text-[#A3969E]/80 font-mono tracking-widest uppercase">
                  <Headphones className="w-3.5 h-3.5 text-[#F598F2]/70 animate-bounce" />
                  <span>Best experienced with headphones</span>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
