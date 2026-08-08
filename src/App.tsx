import { useState } from 'react';

import { IntroScreen } from './components/IntroScreen';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { OurBeginning } from './components/OurBeginning';
import { TimelineSection } from './components/TimelineSection';
import { MemoryGuessingGame } from './components/MemoryGuessingGame';
import { UniverseGallery } from './components/UniverseGallery';
import { SoundtrackSection } from './components/SoundtrackSection';
import { ThingsIDontSayEnough } from './components/ThingsIDontSayEnough';
import { QuizSection } from './components/QuizSection';
import { InsideJokesSection } from './components/InsideJokesSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { FutureSection } from './components/FutureSection';
import { ForeverSection } from './components/ForeverSection';
import { FloatingParticles } from './components/FloatingParticles';
import { CursorGlow } from './components/CursorGlow';
import { relationshipConfig } from './config/relationshipConfig';
import { Heart } from 'lucide-react';

export function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const { yourName, herName } = relationshipConfig;

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F7F2F4] selection:bg-[#721226] selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Global Ambient Glow & Floating Star Dust */}
      <CursorGlow />
      <FloatingParticles />

      {/* Intro Screen Overlay */}
      {!hasEntered && (
        <IntroScreen onEnter={() => setHasEntered(true)} />
      )}

      {/* Main Website Content */}
      <div className={`transition-opacity duration-1000 ${hasEntered ? 'opacity-100' : 'opacity-0'}`}>
        {/* Floating Navigation */}
        <Navigation />

        {/* Section Trajectory */}
        <main className="relative z-10">
          <HeroSection />
          <OurBeginning />
          <TimelineSection />
          <MemoryGuessingGame />
          <UniverseGallery />
          <SoundtrackSection />
          <ThingsIDontSayEnough />
          <QuizSection />
          <InsideJokesSection />
          <LoveLetterSection />
          <FutureSection />
          <ForeverSection />
        </main>

        {/* Footer */}
        <footer className="relative z-10 py-12 px-6 bg-[#0D0A0C] border-t border-[#721226]/30 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs font-cinzel text-[#F598F2] tracking-widest uppercase">
            <span>Crafted with unconditional love for {herName}</span>
            <Heart className="w-3.5 h-3.5 fill-[#F598F2]" />
          </div>
          <p className="font-mono text-[11px] text-[#A3969E]">
            {yourName} & {herName} • 4th Anniversary Celebration • {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
