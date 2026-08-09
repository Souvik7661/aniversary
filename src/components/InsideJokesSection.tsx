import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { Smile, Sparkles, Eye, Lock } from 'lucide-react';

export const InsideJokesSection: React.FC = () => {
  const { insideJokes } = relationshipConfig;
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="jokes" className="relative py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#080808] overflow-hidden">
      {/* Background Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[600px] h-[500px] sm:h-[600px] rounded-full bg-[#721226]/10 blur-[150px] sm:blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721226]/20 border border-[#721226]/50 text-xs font-mono text-[#F598F2] uppercase tracking-widest">
            <Smile className="w-3.5 h-3.5" />
            <span>OUR PRIVATE WORLD</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-[#F7F2F4] tracking-tight">
            THE THINGS THAT ONLY WE UNDERSTAND
          </h2>
          <p className="font-serif-luxury text-base sm:text-lg md:text-xl italic text-[#A3969E]">
            Inside jokes, silent looks, and secrets shared between only the two of us. Tap any card to unmask.
          </p>
        </div>

        {/* Floating Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {insideJokes.map((item, idx) => {
            const isFlipped = flippedCards[item.id];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className="animate-float"
                style={{ animationDelay: `${idx * 0.8}s` }}
              >
                <div
                  onClick={() => toggleFlip(item.id)}
                  className={`group relative min-h-[220px] sm:min-h-[240px] p-5 sm:p-6 rounded-2xl bg-[#0D0A0C] border transition-all duration-500 cursor-pointer shadow-xl flex flex-col justify-between overflow-hidden touch-manipulation ${
                    isFlipped
                      ? 'border-[#F598F2] bg-[#721226]/20 shadow-[0_0_30px_rgba(245,152,242,0.3)]'
                      : 'border-[#721226]/30 hover:border-[#F598F2]/50 hover:bg-[#120B10]'
                  }`}
                >
                  {/* Sheen Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  {/* Header Row */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-[#F598F2] uppercase tracking-widest px-2.5 py-1 rounded bg-[#080808]">
                      {item.category}
                    </span>
                    {isFlipped ? (
                      <Eye className="w-4 h-4 text-[#F598F2]" />
                    ) : (
                      <Lock className="w-4 h-4 text-gray-500 group-hover:text-[#F598F2] transition-colors" />
                    )}
                  </div>

                  {/* Title & Revealed Content */}
                  <div className="space-y-3 my-auto py-2">
                    <h3 className="font-serif-luxury text-2xl font-bold text-[#F7F2F4]">
                      {item.title}
                    </h3>

                    <p className="font-sans text-sm text-[#A3969E] leading-relaxed">
                      {isFlipped ? item.revealedText : item.previewText}
                    </p>
                  </div>

                  {/* Bottom Indicator */}
                  <div className="pt-3 border-t border-[#721226]/20 flex items-center justify-between text-xs font-mono">
                    <span className="text-[#E5C07B] flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {isFlipped ? "Secret Unmasked" : "Click to reveal secret"}
                    </span>
                    <span className="text-[#F598F2] font-bold">#0{idx + 1}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
