import React from 'react';
import { motion } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { Sparkles, Heart } from 'lucide-react';

export const TimelineSection: React.FC = () => {
  const { timeline } = relationshipConfig;

  return (
    <section id="timeline" className="relative py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#080808] overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[#721226]/10 blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 sm:space-y-20">
        {/* Section Header */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721226]/20 border border-[#721226]/50 text-xs font-mono text-[#F598F2] uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>CHRONOLOGY OF LOVE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-[#F7F2F4] tracking-tight"
          >
            FOUR CHAPTERS OF US
          </motion.h2>
        </div>

        {/* Vertical Timeline Axis Container */}
        <div className="relative">
          {/* Central Line (Desktop centered, Mobile left-aligned) */}
          <div className="absolute left-4 sm:left-6 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#721226] to-transparent opacity-80" />

          {/* Chapters List */}
          <div className="space-y-12 sm:space-y-20 md:space-y-28">
            {timeline.map((ch, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={ch.id}
                  className={`relative flex flex-col md:flex-row items-center gap-6 sm:gap-8 ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Node Indicator */}
                  <div className="absolute left-4 sm:left-6 md:left-1/2 top-6 sm:top-8 -translate-x-1/2 z-20 flex items-center justify-center">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0D0A0C] border-2 border-[#F598F2] flex items-center justify-center shadow-[0_0_20px_rgba(245,152,242,0.4)]">
                      <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F598F2] fill-[#F598F2]" />
                    </div>
                  </div>

                  {/* Content Box (Half width on desktop) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full md:w-[calc(50%-3rem)] pl-10 sm:pl-16 md:pl-0 space-y-4"
                  >
                    <div className="bg-[#0D0A0C] p-5 sm:p-7 md:p-8 rounded-2xl border border-[#721226]/40 shadow-2xl space-y-3 sm:space-y-4 hover:border-[#F598F2]/40 transition-colors">
                      <div className="flex items-center justify-between border-b border-[#721226]/20 pb-3">
                        <span className="font-mono text-xs text-[#F598F2] uppercase tracking-widest font-bold">
                          {ch.number}
                        </span>
                        <span className="font-mono text-xs text-[#E5C07B] uppercase tracking-wider">
                          {ch.date}
                        </span>
                      </div>

                      <h3 className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-[#F7F2F4] font-bold">
                        {ch.title}
                      </h3>

                      <p className="font-mono text-xs text-[#E8A5C8] uppercase tracking-wide italic">
                        {ch.subtitle}
                      </p>

                      <p className="font-sans text-sm md:text-base text-[#A3969E] leading-relaxed">
                        {ch.story}
                      </p>

                      <div className="pt-2 border-t border-[#721226]/20 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F598F2] shrink-0" />
                        <p className="font-serif-luxury italic text-xs md:text-sm text-[#F7F2F4]/80">
                          "{ch.caption}"
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Photo Box (Half width on desktop) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                    className="w-full md:w-[calc(50%-3rem)] pl-10 sm:pl-16 md:pl-0"
                  >
                    <div className="relative group rounded-2xl overflow-hidden border border-[#721226]/40 shadow-2xl h-60 sm:h-72 md:h-80 bg-[#120B10]">
                      <img
                        src={ch.image}
                        alt={ch.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-transparent opacity-80" />
                      
                      <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                        <span className="font-cinzel text-[10px] sm:text-xs text-[#F7F2F4]/90 tracking-widest uppercase bg-[#0D0A0C]/80 backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border border-[#F598F2]/30">
                          {ch.number} • {ch.title}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
