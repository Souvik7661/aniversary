import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { Heart, Sparkles, Feather } from 'lucide-react';

export const LoveLetterSection: React.FC = () => {
  const { loveLetter, yourName } = relationshipConfig;
  const [displayedText, setDisplayedText] = useState('');


  // Line-by-line or letter-by-letter reveal trigger
  const lines = loveLetter.split('\n');

  useEffect(() => {
    // Reveal text gradually when in view
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < lines.length) {
        setDisplayedText((prev) => (prev ? prev + '\n' + lines[currentLine] : lines[currentLine]));
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="letter" className="relative py-28 px-6 md:px-12 lg:px-20 bg-[#0D0A0C] overflow-hidden">
      {/* Background Warm Golden & Wine Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#E5C07B]/10 blur-[200px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E5C07B]/20 border border-[#E5C07B]/40 text-xs font-mono text-[#E5C07B] uppercase tracking-widest">
            <Feather className="w-3.5 h-3.5" />
            <span>LETTER OF FOREVER</span>
          </div>

          <h2 className="font-serif-luxury text-4xl md:text-6xl font-bold text-[#F7F2F4] tracking-tight">
            A LETTER I WANT YOU TO KEEP
          </h2>
        </div>

        {/* Parchment/Glass Letter Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative bg-[#120B10]/90 border border-[#E5C07B]/30 rounded-3xl p-8 md:p-14 shadow-[0_0_60px_rgba(229,192,123,0.15)] space-y-8"
        >
          {/* Top Decorative Header */}
          <div className="flex items-center justify-between border-b border-[#E5C07B]/20 pb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#E5C07B]" />
              <span className="font-cinzel text-xs text-[#E5C07B] tracking-widest uppercase">
                4th Anniversary Letter
              </span>
            </div>
            <Heart className="w-5 h-5 text-[#F598F2] fill-[#F598F2]" />
          </div>

          {/* Letter Body Text */}
          <div className="font-serif-luxury text-lg md:text-2xl text-[#F7F2F4]/90 leading-relaxed whitespace-pre-line space-y-4 italic">
            {displayedText || loveLetter}
          </div>

          {/* Signature */}
          <div className="pt-8 border-t border-[#E5C07B]/20 flex justify-end">
            <div className="text-right space-y-1">
              <span className="font-serif-luxury text-2xl md:text-3xl text-[#F598F2] font-bold block">
                — {yourName} ❤️
              </span>
              <span className="font-mono text-xs text-[#E5C07B] tracking-widest uppercase">
                Forever Yours
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
