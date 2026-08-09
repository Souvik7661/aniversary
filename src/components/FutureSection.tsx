import React from 'react';
import { motion } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { Sun, Heart, Compass, Camera, Sparkles, MessageCircle, Coffee } from 'lucide-react';

export const FutureSection: React.FC = () => {
  const { futureMessages } = relationshipConfig;

  const getFutureIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Sun className="w-5 h-5 text-[#E5C07B]" />;
      case 1:
        return <Coffee className="w-5 h-5 text-[#E8A5C8]" />;
      case 2:
        return <MessageCircle className="w-5 h-5 text-[#F598F2]" />;
      case 3:
        return <Compass className="w-5 h-5 text-[#E5C07B]" />;
      case 4:
        return <Camera className="w-5 h-5 text-[#F598F2]" />;
      default:
        return <Heart className="w-5 h-5 text-[#F598F2] fill-[#F598F2]" />;
    }
  };

  return (
    <section id="future" className="relative py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#080808] overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-[#721226]/15 blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-16 relative z-10">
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
            <span>OUR UNWRITTEN TOMORROWS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif-luxury text-2xl sm:text-4xl md:text-5xl font-bold text-[#F7F2F4] tracking-tight uppercase"
          >
            WE'VE WRITTEN FOUR CHAPTERS.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-cinzel text-lg sm:text-2xl md:text-3xl text-[#F598F2] font-semibold tracking-wider leading-snug"
          >
            BUT I THINK THE BEST ONES ARE STILL WAITING FOR US.
          </motion.p>
        </div>

        {/* Future Promises Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {futureMessages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              className="group bg-[#0D0A0C] p-6 rounded-2xl border border-[#721226]/30 hover:border-[#F598F2]/50 hover:bg-[#120B10] transition-all duration-500 shadow-xl flex flex-col justify-between space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-full bg-[#721226]/30 border border-[#F598F2]/30">
                  {getFutureIcon(idx)}
                </div>
                <span className="font-mono text-xs text-[#E5C07B]">
                  FUTURE #0{idx + 1}
                </span>
              </div>

              <h3 className="font-serif-luxury text-2xl font-bold text-[#F7F2F4] group-hover:text-[#F598F2] transition-colors">
                {msg}
              </h3>

              <div className="h-0.5 w-12 bg-[#721226] group-hover:w-full group-hover:bg-[#F598F2] transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
