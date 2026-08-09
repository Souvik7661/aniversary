import React from 'react';
import { motion } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { Calendar, Sparkles, HeartHandshake, MessageSquare, Coffee } from 'lucide-react';

export const OurBeginning: React.FC = () => {
  const { beginning } = relationshipConfig;

  const getIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <HeartHandshake className="w-5 h-5 text-[#F598F2]" />;
      case 1:
        return <MessageSquare className="w-5 h-5 text-[#E5C07B]" />;
      case 2:
        return <Coffee className="w-5 h-5 text-[#E8A5C8]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#F598F2]" />;
    }
  };

  return (
    <section id="beginning" className="relative py-16 sm:py-24 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#0D0A0C] overflow-hidden">
      {/* Background Subtle Accent Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-[#721226]/10 blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721226]/20 border border-[#721226]/50 text-xs font-mono text-[#F598F2] uppercase tracking-widest"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>{beginning.startDateLabel}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-[#F7F2F4] tracking-tight"
          >
            {beginning.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif-luxury text-lg sm:text-xl md:text-2xl italic text-[#A3969E] leading-relaxed"
          >
            "{beginning.leadText}"
          </motion.p>
        </div>

        {/* 3 Story Cards with Reveal Animations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {beginning.cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.9, delay: idx * 0.2 }}
              className="group relative bg-[#120B10] rounded-2xl border border-[#721226]/30 overflow-hidden hover:border-[#F598F2]/40 transition-all duration-500 flex flex-col shadow-2xl"
            >
              {/* Photo Reveal Mask Container */}
              <div className="relative h-64 overflow-hidden bg-[#080808]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120B10] via-transparent to-transparent opacity-90" />
                
                {/* Floating Icon Badge */}
                <div className="absolute top-4 left-4 p-2.5 rounded-full bg-[#0D0A0C]/80 backdrop-blur-md border border-[#F598F2]/30 shadow-lg">
                  {getIcon(idx)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-[#F598F2] uppercase tracking-widest block font-semibold">
                    {card.subtitle}
                  </span>
                  <h3 className="font-cinzel text-xl text-[#F7F2F4] font-semibold tracking-wide">
                    {card.title}
                  </h3>
                  <p className="font-sans text-sm text-[#A3969E] leading-relaxed pt-1">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Bottom Wine Accent Line */}
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#721226] to-transparent opacity-40 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
