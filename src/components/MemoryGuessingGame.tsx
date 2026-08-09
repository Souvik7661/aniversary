import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { HelpCircle, CheckCircle2, XCircle, ArrowRight, ArrowLeft, RefreshCw, Heart } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

export const MemoryGuessingGame: React.FC = () => {
  const { memories } = relationshipConfig;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const currentMem = memories[currentIndex];

  const handleSelectOption = (idx: number) => {
    if (isRevealed) return;
    setSelectedOption(idx);
    setIsRevealed(true);

    if (idx === currentMem.correctOptionIndex) {
      audioSynth.playTone(523.25); // C5 tone on correct
    } else {
      audioSynth.playTone(329.63); // E4 tone on retry
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsRevealed(false);
    setCurrentIndex((prev) => (prev + 1) % memories.length);
  };

  const handlePrev = () => {
    setSelectedOption(null);
    setIsRevealed(false);
    setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  const isCorrect = selectedOption === currentMem.correctOptionIndex;

  return (
    <section id="memories" className="relative py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#0D0A0C] overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[600px] h-[500px] sm:h-[600px] rounded-full bg-[#721226]/15 blur-[150px] sm:blur-[180px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721226]/20 border border-[#721226]/50 text-xs font-mono text-[#F598F2] uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>INTERACTIVE MEMORY GAME</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-[#F7F2F4] tracking-tight">
            DO YOU REMEMBER?
          </h2>
          <p className="text-xs sm:text-sm font-sans text-[#A3969E]">
            Memory {currentIndex + 1} of {memories.length} — Can you guess the moment?
          </p>
        </div>

        {/* Main Memory Card Container */}
        <div className="bg-[#120B10] rounded-3xl border border-[#721226]/40 p-5 sm:p-7 md:p-10 shadow-2xl space-y-6 sm:space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
            {/* Image Container with Blur to Focus Effect */}
            <div className="md:col-span-6 relative rounded-2xl overflow-hidden h-60 sm:h-72 md:h-96 border border-[#721226]/30 shadow-xl bg-[#080808]">
              <motion.img
                src={currentMem.image}
                alt={currentMem.title}
                animate={{
                  filter: isRevealed ? 'blur(0px) brightness(1)' : 'blur(20px) brightness(0.6)',
                  scale: isRevealed ? 1 : 1.08,
                }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full object-cover"
              />

              {/* Overlay Prompt when not revealed */}
              <AnimatePresence>
                {!isRevealed && (
                  <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[#080808]/40 backdrop-blur-xs"
                  >
                    <div className="p-2.5 sm:p-3 rounded-full bg-[#721226]/60 border border-[#F598F2]/40 shadow-lg mb-2">
                      <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#F598F2] animate-pulse" />
                    </div>
                    <span className="font-cinzel text-[11px] sm:text-xs text-[#F7F2F4] tracking-wider uppercase">
                      Select an answer to unmask
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Questions & Options Column */}
            <div className="md:col-span-6 space-y-5 sm:space-y-6">
              <div className="space-y-1.5 sm:space-y-2">
                <span className="font-mono text-[11px] sm:text-xs text-[#E5C07B] tracking-widest uppercase">
                  {currentMem.date} • {currentMem.location}
                </span>
                <h3 className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-[#F7F2F4] font-bold">
                  {currentMem.question}
                </h3>
              </div>

              {/* 3 Answer Options */}
              <div className="space-y-2.5 sm:space-y-3">
                {currentMem.options.map((opt, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentMem.correctOptionIndex;

                  let buttonStyle = 'bg-[#0D0A0C] border-[#721226]/30 text-[#F7F2F4]/90 hover:border-[#F598F2]/50 hover:bg-[#721226]/20';
                  if (isRevealed) {
                    if (isThisCorrect) {
                      buttonStyle = 'bg-[#721226]/80 border-[#F598F2] text-white shadow-[0_0_15px_rgba(245,152,242,0.4)]';
                    } else if (isThisSelected && !isThisCorrect) {
                      buttonStyle = 'bg-red-950/60 border-red-500/50 text-red-200';
                    } else {
                      buttonStyle = 'bg-[#0D0A0C]/50 border-gray-800 text-gray-500 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isRevealed}
                      className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-300 font-sans text-xs sm:text-sm md:text-base flex items-center justify-between group touch-manipulation ${buttonStyle}`}
                    >
                      <span className="flex items-center gap-2.5 sm:gap-3">
                        <span className="font-mono text-xs w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#120B10] flex items-center justify-center border border-white/10 group-hover:border-[#F598F2] shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </span>

                      {isRevealed && isThisCorrect && (
                        <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#F598F2] shrink-0" />
                      )}
                      {isRevealed && isThisSelected && !isThisCorrect && (
                        <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Story Reveal */}
              <AnimatePresence>
                {isRevealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 sm:p-5 rounded-2xl bg-[#080808] border border-[#F598F2]/30 space-y-2.5 sm:space-y-3"
                  >
                    <div className="flex items-center gap-2 font-serif-luxury text-base sm:text-lg font-bold">
                      {isCorrect ? (
                        <>
                          <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-[#F598F2] fill-[#F598F2]" />
                          <span className="text-[#F598F2]">Of course you remember. ❤️</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5C07B]" />
                          <span className="text-[#E5C07B]">Nice try 😂 But I remember it better.</span>
                        </>
                      )}
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-[#A3969E] leading-relaxed">
                      {currentMem.story}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Footer */}
          <div className="flex items-center justify-between pt-4 sm:pt-6 border-t border-[#721226]/20">
            <button
              onClick={handlePrev}
              className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2 rounded-full bg-[#0D0A0C] border border-[#721226]/40 text-[11px] sm:text-xs font-mono text-[#F7F2F4] hover:border-[#F598F2] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F598F2]" />
              <span>PREV</span>
            </button>

            <div className="flex items-center gap-1 sm:gap-1.5">
              {memories.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 rounded-full transition-all ${
                    i === currentIndex ? 'w-5 sm:w-6 bg-[#F598F2]' : 'w-2 bg-gray-700'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-[#721226] to-[#4A0E17] border border-[#F598F2]/40 text-[11px] sm:text-xs font-mono text-[#F7F2F4] hover:border-[#F598F2] transition-all shadow-lg"
            >
              <span>NEXT</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F598F2]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
