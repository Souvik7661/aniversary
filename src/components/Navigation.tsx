import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Heart } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

interface NavSection {
  id: string;
  number: string;
  label: string;
}

const navSections: NavSection[] = [
  { id: 'hero', number: '01', label: 'Story' },
  { id: 'beginning', number: '02', label: 'Beginning' },
  { id: 'timeline', number: '03', label: 'Timeline' },
  { id: 'memories', number: '04', label: 'Memories' },
  { id: 'universe', number: '05', label: 'Universe' },
  { id: 'soundtrack', number: '06', label: 'Playlist' },
  { id: 'gratitude', number: '07', label: 'Gratitude' },
  { id: 'quiz', number: '08', label: 'Test' },
  { id: 'jokes', number: '09', label: 'Inside Jokes' },
  { id: 'letter', number: '10', label: 'Letter' },
  { id: 'forever', number: '11', label: 'Forever' },
];

export const Navigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 150);

      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of navSections) {
        const element = document.getElementById(section.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleAudio = () => {
    const state = audioSynth.toggle();
    setIsPlayingAudio(state);
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Header Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 px-6 py-5 flex items-center justify-between pointer-events-none">
        {/* Brand/Title */}
        <div className="pointer-events-auto flex items-center gap-3 bg-[#0D0A0C]/80 backdrop-blur-md px-4 py-2 rounded-full border border-[#721226]/30 shadow-lg">
          <Heart className="w-4 h-4 text-[#F598F2] animate-pulse" />
          <span className="font-cinzel text-xs tracking-[0.2em] text-[#F7F2F4] uppercase font-bold">
            OUR STORY — 4 YEARS
          </span>
        </div>

        {/* Audio Equalizer / Mute Toggle */}
        <button
          onClick={handleToggleAudio}
          className="pointer-events-auto flex items-center gap-2 bg-[#0D0A0C]/80 hover:bg-[#721226]/40 backdrop-blur-md px-4 py-2 rounded-full border border-[#F598F2]/20 hover:border-[#F598F2]/50 transition-all duration-300 text-xs text-[#F7F2F4] group"
          title={isPlayingAudio ? "Mute Ambient Soundtrack" : "Play Ambient Soundtrack"}
        >
          {isPlayingAudio ? (
            <>
              <div className="flex items-end gap-[3px] h-4 w-4">
                <span className="w-[3px] bg-[#F598F2] rounded-full animate-eq-1" />
                <span className="w-[3px] bg-[#F598F2] rounded-full animate-eq-2" />
                <span className="w-[3px] bg-[#F598F2] rounded-full animate-eq-3" />
                <span className="w-[3px] bg-[#F598F2] rounded-full animate-eq-4" />
              </div>
              <Volume2 className="w-4 h-4 text-[#F598F2] group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline font-mono text-[10px] tracking-wider uppercase text-[#E8A5C8]">Sound On</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-gray-400 group-hover:text-[#F598F2] transition-colors" />
              <span className="hidden sm:inline font-mono text-[10px] tracking-wider uppercase text-gray-400 group-hover:text-[#F598F2]">Soundtrack</span>
            </>
          )}
        </button>
      </header>

      {/* Floating Side Navigation (Right-hand dots/numbers) */}
      <nav
        className={`fixed right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 transition-opacity duration-500 ${
          isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        aria-label="Story chapters navigation"
      >
        <div className="flex flex-col items-end gap-3 bg-[#0D0A0C]/70 backdrop-blur-md p-3 rounded-full border border-[#721226]/30 shadow-2xl">
          {navSections.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => scrollTo(sec.id)}
                className="group relative flex items-center justify-end py-1 px-1 transition-all duration-300"
                aria-label={`Jump to ${sec.label}`}
              >
                {/* Hover Label Tooltip */}
                <span className="absolute right-9 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 translate-x-2 group-hover:translate-x-0 whitespace-nowrap px-2.5 py-1 rounded bg-[#120B10] border border-[#F598F2]/30 text-[11px] font-sans tracking-wider text-[#F7F2F4] shadow-xl">
                  <span className="font-mono text-[#F598F2] mr-1.5">{sec.number}</span>
                  {sec.label}
                </span>

                {/* Dot / Number Indicator */}
                <div
                  className={`flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? 'w-7 h-7 rounded-full bg-gradient-to-r from-[#721226] to-[#4A0E17] border border-[#F598F2] text-[10px] font-mono text-[#F7F2F4] font-bold shadow-[0_0_12px_rgba(245,152,242,0.4)] scale-110'
                      : 'w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-[#F598F2]/80 group-hover:scale-125'
                  }`}
                >
                  {isActive && <span>{sec.number}</span>}
                </div>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
