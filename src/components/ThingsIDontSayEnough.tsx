import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { Heart, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';

export const ThingsIDontSayEnough: React.FC = () => {
  const { thankYouCards } = relationshipConfig;
  const [currentIndex, setCurrentIndex] = useState(0);

  const card = thankYouCards[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % thankYouCards.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + thankYouCards.length) % thankYouCards.length);
  };

  return (
    <section id="gratitude" className="relative min-h-screen py-28 px-6 md:px-12 lg:px-20 bg-[#080808] overflow-hidden flex flex-col justify-between">
      {/* Dark Wine Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#721226]/20 blur-[200px] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#721226]/20 border border-[#721226]/50 text-xs font-mono text-[#F598F2] uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FROM THE HEART</span>
        </div>

        <h2 className="font-serif-luxury text-4xl md:text-6xl font-bold text-[#F7F2F4] tracking-tight">
          THINGS I DON'T SAY ENOUGH
        </h2>
      </div>

      {/* Full-screen Emotional Card Display */}
      <div className="relative z-10 my-auto w-full max-w-4xl mx-auto min-h-[380px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -30 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-[#0D0A0C] border border-[#F598F2]/30 rounded-3xl p-8 md:p-14 text-center space-y-6 shadow-[0_0_50px_rgba(114,18,38,0.5)] relative overflow-hidden"
          >
            {/* Background Quote Icon */}
            <Quote className="absolute top-6 left-6 w-20 h-20 text-[#721226]/20 pointer-events-none" />

            <div className="inline-flex items-center justify-center p-3 rounded-full bg-[#721226]/30 border border-[#F598F2]/30 text-[#F598F2] mb-2">
              <Heart className="w-6 h-6 fill-[#F598F2]" />
            </div>

            <span className="block font-mono text-xs text-[#E5C07B] uppercase tracking-widest">
              Card {currentIndex + 1} of {thankYouCards.length}
            </span>

            <h3 className="font-cinzel text-3xl md:text-5xl font-bold text-[#F7F2F4] tracking-wider uppercase">
              {card.title}
            </h3>

            <p className="font-serif-luxury text-2xl md:text-4xl text-[#F598F2] font-semibold italic">
              "{card.subtitle}"
            </p>

            <p className="font-sans text-base md:text-lg text-[#A3969E] max-w-2xl mx-auto leading-relaxed pt-2">
              {card.text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="relative z-10 flex items-center justify-between max-w-4xl mx-auto w-full pt-8">
        <button
          onClick={handlePrev}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D0A0C] border border-[#721226]/40 text-xs font-mono text-[#F7F2F4] hover:border-[#F598F2] transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-[#F598F2]" />
          <span>PREVIOUS</span>
        </button>

        <div className="flex items-center gap-2">
          {thankYouCards.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-[#F598F2]' : 'w-2.5 bg-gray-800'
              }`}
              aria-label={`Go to gratitude card ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#721226] to-[#4A0E17] border border-[#F598F2]/40 text-xs font-mono text-[#F7F2F4] hover:border-[#F598F2] transition-all shadow-lg"
        >
          <span>NEXT CARD</span>
          <ChevronRight className="w-4 h-4 text-[#F598F2]" />
        </button>
      </div>
    </section>
  );
};
