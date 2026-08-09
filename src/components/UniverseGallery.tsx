import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { relationshipConfig, type MemoryItem } from '../config/relationshipConfig';

import { Sparkles, X, MapPin, Calendar, Compass, Heart } from 'lucide-react';

export const UniverseGallery: React.FC = () => {
  const { memories } = relationshipConfig;
  const [activeMemory, setActiveMemory] = useState<MemoryItem | null>(null);
  const [hoveredMemory, setHoveredMemory] = useState<MemoryItem | null>(null);

  // Position stars floating across space layout
  const starPositions = [
    { top: '25%', left: '18%' },
    { top: '35%', left: '72%' },
    { top: '65%', left: '30%' },
    { top: '75%', left: '78%' },
    { top: '48%', left: '50%' },
  ];

  return (
    <section id="universe" className="relative min-h-screen py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#080808] overflow-hidden flex flex-col justify-between">
      {/* Dark Constellation Ambient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#120B10] via-[#0D0A0C] to-[#080808] pointer-events-none" />
      <div className="absolute inset-0 bg-grain" />

      {/* SVG Constellation Connecting Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 stroke-[#F598F2]">
        <line x1="18%" y1="25%" x2="50%" y2="48%" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="72%" y1="35%" x2="50%" y2="48%" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="30%" y1="65%" x2="50%" y2="48%" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="78%" y1="75%" x2="50%" y2="48%" strokeWidth="1" strokeDasharray="4 4" />
      </svg>

      {/* Header */}
      <div className="relative z-10 text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721226]/20 border border-[#721226]/50 text-xs font-mono text-[#F598F2] uppercase tracking-widest">
          <Compass className="w-3.5 h-3.5" />
          <span>INTERACTIVE MEMORY CONSTELLATION</span>
        </div>

        <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-[#F7F2F4] tracking-tight">
          OUR UNIVERSE
        </h2>
        <p className="font-serif-luxury text-base sm:text-lg md:text-xl italic text-[#A3969E]">
          Every photo is a star in the galaxy of our four years together. Tap any memory star to zoom in.
        </p>
      </div>

      {/* Interactive Floating Star Cluster */}
      <div className="relative z-10 w-full max-w-5xl mx-auto h-[440px] sm:h-[500px] md:h-[550px] my-6 sm:my-8 rounded-3xl border border-[#721226]/20 bg-[#0D0A0C]/50 backdrop-blur-sm overflow-hidden">
        {memories.map((mem, idx) => {
          const pos = starPositions[idx % starPositions.length];
          const isHovered = hoveredMemory?.id === mem.id;

          return (
            <div
              key={mem.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group p-2 touch-manipulation"
              style={{ top: pos.top, left: pos.left }}
              onMouseEnter={() => setHoveredMemory(mem)}
              onMouseLeave={() => setHoveredMemory(null)}
              onClick={() => setActiveMemory(mem)}
            >
              {/* Glowing Halo */}
              <div className="relative flex items-center justify-center">
                <div className="absolute w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#F598F2]/30 blur-md group-hover:scale-150 transition-transform duration-500 animate-ping" />
                <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-[#721226] via-[#8B0000] to-[#F598F2] border border-[#F598F2] flex items-center justify-center shadow-[0_0_20px_rgba(245,152,242,0.6)] group-hover:scale-125 transition-transform duration-300">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                </div>
              </div>

              {/* Star Label */}
              <span className="absolute left-1/2 -translate-x-1/2 top-9 sm:top-10 whitespace-nowrap font-mono text-[10px] sm:text-[11px] text-[#F7F2F4]/90 tracking-wider bg-[#080808]/85 backdrop-blur-md px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-[#F598F2]/30 group-hover:border-[#F598F2]">
                {mem.title}
              </span>

              {/* Hover Floating Photo Preview Thumbnail (Desktop) */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.9 }}
                    animate={{ opacity: 1, y: -20, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="pointer-events-none hidden sm:block absolute left-1/2 -translate-x-1/2 bottom-12 w-48 rounded-xl overflow-hidden border border-[#F598F2]/50 bg-[#0D0A0C] shadow-2xl z-30"
                  >
                    <img src={mem.image} alt={mem.title} className="w-full h-28 object-cover" />
                    <div className="p-2.5 text-center">
                      <p className="font-serif-luxury text-sm font-bold text-[#F7F2F4]">{mem.title}</p>
                      <span className="font-mono text-[10px] text-[#E5C07B]">{mem.date}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Memory Card Modal */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-[#080808]/90 backdrop-blur-xl"
            onClick={() => setActiveMemory(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0D0A0C] rounded-3xl border border-[#F598F2]/40 shadow-[0_0_60px_rgba(114,18,38,0.5)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveMemory(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2 sm:p-2.5 rounded-full bg-[#080808]/80 text-white hover:bg-[#721226] transition-colors border border-white/10 touch-manipulation"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Photo Column */}
                <div className="md:col-span-6 h-56 sm:h-72 md:h-full min-h-[240px] sm:min-h-[340px] relative bg-[#080808]">
                  <img
                    src={activeMemory.image}
                    alt={activeMemory.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A0C] via-transparent to-transparent opacity-60 md:hidden" />
                </div>

                {/* Details Column */}
                <div className="md:col-span-6 p-5 sm:p-7 md:p-8 flex flex-col justify-between space-y-4 sm:space-y-6">
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex flex-wrap gap-2 text-xs font-mono">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#721226]/30 border border-[#721226]/60 text-[#F598F2]">
                        <Calendar className="w-3.5 h-3.5" />
                        {activeMemory.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#120B10] border border-white/10 text-[#E5C07B]">
                        <MapPin className="w-3.5 h-3.5" />
                        {activeMemory.location}
                      </span>
                    </div>

                    <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#F7F2F4]">
                      {activeMemory.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm md:text-base text-[#A3969E] leading-relaxed">
                      {activeMemory.story}
                    </p>
                  </div>

                  <div className="pt-3 sm:pt-4 border-t border-[#721226]/30 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-serif-luxury italic text-[#F598F2]">
                      <Heart className="w-3.5 h-3.5 fill-[#F598F2] shrink-0" />
                      <span>{activeMemory.caption}</span>
                    </div>
                    <button
                      onClick={() => setActiveMemory(null)}
                      className="px-3.5 py-1.5 rounded-full bg-[#721226] text-xs font-mono text-white hover:bg-[#8B0000] transition-colors shrink-0"
                    >
                      CLOSE STAR
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
