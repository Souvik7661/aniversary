import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { relationshipConfig } from '../config/relationshipConfig';
import { Heart, Sparkles, Gift } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';
import { SecretSurprise } from './SecretSurprise';

export const ForeverSection: React.FC = () => {
  const { herName, yourName } = relationshipConfig;
  const [hasClickedYes, setHasClickedYes] = useState(false);
  const [showSecretModal, setShowSecretModal] = useState(false);

  const handleYesClick = () => {
    setHasClickedYes(true);

    // Audio fanfare synthesized tone
    audioSynth.playTone(783.99); // G5 tone

    // Trigger high-end canvas-confetti celebration
    const duration = 4 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: number = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      // Gold & Burgundy Confetti streams
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#F598F2', '#721226', '#E5C07B', '#8B0000'],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#F598F2', '#721226', '#E5C07B', '#8B0000'],
      });
    }, 250);
  };

  return (
    <section id="forever" className="relative min-h-screen py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#080808] overflow-hidden flex flex-col justify-center items-center text-center">
      {/* Background Ambient Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#721226]/30 via-[#0D0A0C] to-[#080808] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-8 sm:space-y-12">
        <AnimatePresence mode="wait">
          {!hasClickedYes ? (
            <motion.div
              key="question-state"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              transition={{ duration: 1 }}
              className="space-y-8 sm:space-y-10"
            >
              {/* Sequenced Statements */}
              <div className="space-y-4 sm:space-y-6">
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="font-cinzel text-lg sm:text-2xl md:text-4xl text-[#F7F2F4]/80 tracking-widest uppercase"
                >
                  FOUR YEARS DOWN.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.4 }}
                  className="font-cinzel text-2xl sm:text-3xl md:text-5xl text-[#F598F2] font-bold tracking-widest uppercase"
                >
                  FOREVER TO GO.
                </motion.p>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.8 }}
                  className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-bold text-[#F7F2F4] tracking-tight pt-2 sm:pt-4"
                >
                  {herName}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 1.2 }}
                  className="font-serif-luxury text-xl sm:text-3xl md:text-4xl italic text-[#E8A5C8]"
                >
                  Will you keep writing this story with me?
                </motion.p>
              </div>

              {/* Big "YES ❤️" Button */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 1.6 }}
                className="pt-4 sm:pt-6"
              >
                <button
                  onClick={handleYesClick}
                  className="group relative px-8 py-4 sm:px-12 sm:py-5 rounded-full bg-gradient-to-r from-[#721226] via-[#8B0000] to-[#4A0E17] text-[#F7F2F4] font-cinzel font-bold text-lg sm:text-xl tracking-wider border-2 border-[#F598F2] shadow-[0_0_50px_rgba(245,152,242,0.6)] hover:shadow-[0_0_80px_rgba(245,152,242,0.9)] hover:scale-110 active:scale-95 transition-all duration-500 flex items-center gap-3 sm:gap-4 mx-auto touch-manipulation"
                >
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#F598F2] animate-spin" style={{ animationDuration: '6s' }} />
                  <span>YES ❤️</span>
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-[#F598F2] fill-[#F598F2] group-hover:scale-125 transition-transform" />
                </button>
              </motion.div>
            </motion.div>
          ) : (
            /* Celebration State */
            <motion.div
              key="celebration-state"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 sm:space-y-10 py-6 sm:py-8 bg-[#0D0A0C]/90 p-5 sm:p-8 md:p-14 rounded-3xl border border-[#F598F2]/40 shadow-[0_0_80px_rgba(114,18,38,0.7)]"
            >
              {/* Photo Collage Reveal */}
              <div className="flex justify-center -space-x-3 sm:-space-x-4">
                {['/images/memory-01.jpg', '/images/memory-03.jpg', '/images/memory-02.png'].map((img, i) => (
                  <div key={i} className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full border-2 border-[#F598F2] overflow-hidden shadow-2xl">
                    <img src={img} alt="Memory" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>

              <div className="space-y-3 sm:space-y-4">
                <motion.h2
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-[#F598F2] tracking-tight"
                >
                  HAPPY 4TH ANNIVERSARY, MY LOVE.
                </motion.h2>

                <p className="font-cinzel text-base sm:text-xl md:text-2xl text-[#F7F2F4] tracking-widest uppercase">
                  4 years down. Forever to go.
                </p>

                <p className="font-serif-luxury text-xl sm:text-2xl md:text-3xl italic text-[#E5C07B] pt-2 sm:pt-4">
                  — {yourName} ❤️
                </p>
              </div>

              {/* Secret Surprise Button */}
              <div className="pt-4 sm:pt-6 border-t border-[#721226]/30">
                <button
                  onClick={() => setShowSecretModal(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#120B10] border border-[#F598F2]/40 text-xs font-mono text-[#F598F2] hover:bg-[#721226]/40 hover:border-[#F598F2] transition-all shadow-lg group touch-manipulation"
                >
                  <Gift className="w-4 h-4 text-[#F598F2] group-hover:rotate-12 transition-transform" />
                  <span>One more thing... 🎁</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Secret Surprise Modal */}
      <SecretSurprise isOpen={showSecretModal} onClose={() => setShowSecretModal(false)} />
    </section>
  );
};
