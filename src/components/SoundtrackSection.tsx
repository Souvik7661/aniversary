import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { Play, Pause, Disc, Heart, Radio } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';


export const SoundtrackSection: React.FC = () => {
  const { soundtrack } = relationshipConfig;
  const [playingSongId, setPlayingSongId] = useState<string | null>(null);

  const handlePlaySong = (songId: string, freq?: number) => {
    if (playingSongId === songId) {
      setPlayingSongId(null);
    } else {
      setPlayingSongId(songId);
      if (freq) {
        audioSynth.playTone(freq);
      }
    }
  };

  return (
    <section id="soundtrack" className="relative py-28 px-6 md:px-12 lg:px-20 bg-[#0D0A0C] overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-[#721226]/15 blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#721226]/20 border border-[#721226]/50 text-xs font-mono text-[#F598F2] uppercase tracking-widest">
            <Radio className="w-3.5 h-3.5" />
            <span>OUR MEMORY SOUNDTRACK</span>
          </div>

          <h2 className="font-serif-luxury text-4xl md:text-6xl font-bold text-[#F7F2F4] tracking-tight">
            IF OUR LOVE WAS A PLAYLIST...
          </h2>
          <p className="font-serif-luxury text-lg md:text-xl italic text-[#A3969E]">
            Five songs that hold the melodies of our four years.
          </p>
        </div>

        {/* Playlist Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {soundtrack.map((song) => {
            const isPlaying = playingSongId === song.id;

            return (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`group relative bg-[#120B10] rounded-2xl border p-6 flex flex-col justify-between space-y-6 transition-all duration-500 shadow-xl ${
                  isPlaying
                    ? 'border-[#F598F2] bg-[#721226]/20 shadow-[0_0_30px_rgba(114,18,38,0.4)]'
                    : 'border-[#721226]/30 hover:border-[#F598F2]/40'
                }`}
              >
                {/* Upper Details */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] text-[#F598F2] uppercase tracking-widest font-semibold px-2.5 py-1 rounded bg-[#080808]">
                      {song.category}
                    </span>
                    <span className="font-mono text-xs text-[#A3969E]">
                      {song.duration}
                    </span>
                  </div>

                  {/* Album Vinyl Player Header */}
                  <div className="flex items-center gap-4">
                    {/* Rotating Vinyl Record */}
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border border-[#F598F2]/30 bg-[#080808] flex items-center justify-center shrink-0 shadow-lg">
                      <img
                        src={song.coverImage}
                        alt={song.title}
                        className={`w-full h-full object-cover filter brightness-90 ${
                          isPlaying ? 'animate-spin' : ''
                        }`}
                        style={{ animationDuration: '10s' }}
                      />
                      <div className="absolute inset-0 bg-black/30" />
                      <Disc className={`w-6 h-6 text-[#F598F2] absolute ${isPlaying ? 'animate-pulse' : ''}`} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-serif-luxury text-xl font-bold text-[#F7F2F4] truncate">
                        {song.title}
                      </h3>
                      <p className="font-mono text-xs text-[#E5C07B] truncate">
                        {song.artist}
                      </p>
                    </div>
                  </div>

                  {/* Reason Text */}
                  <p className="font-sans text-sm text-[#A3969E] leading-relaxed pt-2 border-t border-[#721226]/20">
                    "{song.reason}"
                  </p>
                </div>

                {/* Bottom Interactive Play Button */}
                <div className="flex items-center justify-between pt-4 border-t border-[#721226]/20">
                  <button
                    onClick={() => handlePlaySong(song.id, song.audioFreq)}
                    className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#080808] border border-[#F598F2]/30 text-xs font-mono text-[#F7F2F4] hover:bg-[#721226] hover:border-[#F598F2] transition-all"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4 text-[#F598F2]" />
                        <span>PAUSE TONE</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 text-[#F598F2] fill-[#F598F2]" />
                        <span>PLAY PREVIEW</span>
                      </>
                    )}
                  </button>

                  <Heart className="w-4 h-4 text-[#F598F2] opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
