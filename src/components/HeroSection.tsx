import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { ChevronDown, Heart, Sparkles } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { hero } = relationshipConfig;
  const [activeBgIndex, setActiveBgIndex] = useState(0);

  // Background visual mode options for luxury feel
  const bgModes = [
    { id: 0, label: '01 / NIGHT GLOW', color: '#721226' },
    { id: 1, label: '02 / WARM GOLD', color: '#E5C07B' },
    { id: 2, label: '03 / DEEP ROSES', color: '#F598F2' },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-12 px-6 md:px-12 lg:px-20 overflow-hidden bg-[#080808]"
    >
      {/* Background Dynamic Radial Lights */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-[150px] transition-all duration-1000 opacity-25"
          style={{
            background:
              activeBgIndex === 0
                ? 'radial-gradient(circle, #721226 0%, #4A0E17 60%, transparent 100%)'
                : activeBgIndex === 1
                ? 'radial-gradient(circle, #E5C07B 0%, #721226 60%, transparent 100%)'
                : 'radial-gradient(circle, #F598F2 0%, #8B0000 60%, transparent 100%)',
          }}
        />
        <div className="absolute inset-0 bg-grain" />
        <div className="absolute inset-0 vignette-overlay" />
      </div>

      {/* Top Controls Bar: Visual Switcher & Status Dot */}
      <div className="relative z-10 w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-8 border-b border-[#721226]/20">
        {/* Background Visual Switcher */}
        <div className="flex items-center gap-4 text-xs font-mono tracking-wider">
          {bgModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActiveBgIndex(mode.id)}
              className={`transition-all duration-300 ${
                activeBgIndex === mode.id
                  ? 'text-[#F598F2] opacity-100 font-bold underline underline-offset-4 decoration-[#721226]'
                  : 'text-gray-400 opacity-60 hover:opacity-100'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        {/* Pulsing Status Dot */}
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ backgroundColor: bgModes[activeBgIndex].color }}
            />
            <span
              className="relative inline-flex rounded-full h-3 w-3"
              style={{ backgroundColor: bgModes[activeBgIndex].color }}
            />
          </span>
          <span className="text-xs font-mono text-[#F7F2F4]/80 tracking-widest uppercase">
            Forever & Always Connected
          </span>
        </div>
      </div>

      {/* Main Hero Grid Content */}
      <div className="relative z-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8 pb-12">
        {/* Left Column: Dramatic Typography */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="flex items-center gap-3"
          >
            <Sparkles className="w-4 h-4 text-[#F598F2]" />
            <span className="text-xs font-mono tracking-[0.3em] uppercase text-[#F598F2] font-semibold">
              {hero.subtitle}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="font-serif-luxury text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#F7F2F4] leading-[0.95]"
          >
            OUR STORY
          </motion.h1>

          {/* Dramatic Statement Lines */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="space-y-2 pt-2 border-l-2 border-[#721226]/80 pl-6"
          >
            {hero.mainTextLines.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 + idx * 0.15 }}
                className={`font-cinzel tracking-wider uppercase ${
                  idx === 3
                    ? 'text-2xl md:text-4xl text-[#F598F2] font-bold py-1'
                    : 'text-xl md:text-3xl text-[#F7F2F4]/80'
                }`}
              >
                {line}
              </motion.p>
            ))}
          </motion.div>

          {/* Romantic Quote */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="font-serif-luxury text-xl md:text-2xl italic text-[#E8A5C8]/90 max-w-xl pt-4"
          >
            "{hero.quote}"
          </motion.p>
        </div>

        {/* Right Column: Circular Organic Masked Couple Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.4 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative group w-72 h-72 md:w-96 md:h-96">
            {/* Outer Glowing Rings */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#721226] via-[#F598F2]/30 to-[#E5C07B]/20 blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-700 animate-pulse-glow" />
            
            {/* Thin Decorative Border Ring */}
            <div className="absolute -inset-2 rounded-full border border-[#F598F2]/30 p-2" />

            {/* Main Circular Masked Photo Container */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#721226]/80 shadow-[0_0_50px_rgba(0,0,0,0.9)] bg-[#0D0A0C]">
              <img
                src={hero.heroImage}
                alt="Souvik & Shona Anniversary"
                className="w-full h-full object-cover object-center filter brightness-95 contrast-105 group-hover:scale-105 transition-transform duration-1000 ease-out"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent opacity-60" />
            </div>

            {/* Floating Heart Badge */}
            <div className="absolute -bottom-2 -right-2 bg-[#0D0A0C]/90 backdrop-blur-md border border-[#F598F2]/40 rounded-full px-4 py-2 flex items-center gap-2 shadow-2xl">
              <Heart className="w-4 h-4 text-[#F598F2] fill-[#F598F2]" />
              <span className="font-mono text-xs font-bold text-[#F7F2F4]">4 YEARS</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Prompt */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="relative z-10 flex flex-col items-center justify-center pt-6 border-t border-[#721226]/20"
      >
        <a
          href="#beginning"
          className="flex flex-col items-center gap-2 text-xs font-mono tracking-widest text-[#F598F2]/70 hover:text-[#F598F2] transition-colors group"
        >
          <span>{hero.scrollPrompt}</span>
          <ChevronDown className="w-4 h-4 text-[#F598F2] group-hover:translate-y-1 transition-transform animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};
