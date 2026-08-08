import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { Heart, X, Gift, Sparkles } from 'lucide-react';

interface SecretSurpriseProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecretSurprise: React.FC<SecretSurpriseProps> = ({ isOpen, onClose }) => {
  const { secretSurprise } = relationshipConfig;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#080808]/90 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg bg-[#0D0A0C] border border-[#F598F2]/40 rounded-3xl p-8 text-center space-y-6 shadow-[0_0_80px_rgba(245,152,242,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#120B10] text-gray-400 hover:text-white border border-white/10 hover:border-[#F598F2] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Icon */}
            <div className="inline-flex p-4 rounded-full bg-[#721226]/30 border border-[#F598F2]/40 shadow-xl">
              <Gift className="w-8 h-8 text-[#F598F2]" />
            </div>

            <h3 className="font-serif-luxury text-3xl font-bold text-[#F7F2F4]">
              {secretSurprise.title}
            </h3>

            <div className="p-6 rounded-2xl bg-[#080808] border border-[#721226]/40 text-center space-y-3">
              <p className="font-serif-luxury text-lg md:text-xl italic text-[#E8A5C8] leading-relaxed">
                "{secretSurprise.message}"
              </p>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#F598F2]">
              <Sparkles className="w-4 h-4 text-[#F598F2]" />
              <span>FOREVER YOUR FAVORITE CO-PILOT</span>
              <Heart className="w-4 h-4 text-[#F598F2] fill-[#F598F2]" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
