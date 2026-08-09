import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { relationshipConfig } from '../config/relationshipConfig';
import { Brain, Trophy, CheckCircle, XCircle, RotateCcw, Heart } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';

export const QuizSection: React.FC = () => {
  const { quizQuestions, yourName } = relationshipConfig;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = quizQuestions[currentQuestionIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    const isCorrect = index === currentQ.correctIndex;
    if (isCorrect) {
      audioSynth.playTone(587.33); // D5 tone
    } else {
      audioSynth.playTone(392.00); // G4 tone
    }

    setUserAnswers((prev) => [...prev, index]);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < quizQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsFinished(false);
  };

  // Calculate score
  const score = userAnswers.reduce((acc, ans, i) => {
    return ans === quizQuestions[i].correctIndex ? acc + 1 : acc;
  }, 0);

  const isHighScore = score >= 3;

  return (
    <section id="quiz" className="relative py-20 sm:py-28 px-4 sm:px-8 md:px-12 lg:px-20 bg-[#0D0A0C] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[#721226]/15 blur-[160px] pointer-events-none" />

      <div className="max-w-3xl mx-auto space-y-8 sm:space-y-12 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#721226]/20 border border-[#721226]/50 text-xs font-mono text-[#F598F2] uppercase tracking-widest">
            <Brain className="w-3.5 h-3.5" />
            <span>PLAYFUL QUIZ</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-bold text-[#F7F2F4] tracking-tight">
            ONE LITTLE TEST...
          </h2>
          <p className="font-serif-luxury text-base sm:text-lg italic text-[#A3969E]">
            How well do you really know our four years together?
          </p>
        </div>

        {/* Quiz Body Container */}
        <div className="bg-[#120B10] rounded-3xl border border-[#721226]/40 p-5 sm:p-7 md:p-10 shadow-2xl space-y-6 sm:space-y-8">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={currentQuestionIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-5 sm:space-y-6"
              >
                {/* Question Info Bar */}
                <div className="flex items-center justify-between border-b border-[#721226]/20 pb-3.5">
                  <span className="font-mono text-[11px] sm:text-xs text-[#F598F2] uppercase tracking-widest font-semibold">
                    Question {currentQuestionIndex + 1} of {quizQuestions.length}
                  </span>
                  <div className="flex items-center gap-1 sm:gap-1.5">
                    {quizQuestions.map((_, i) => (
                      <span
                        key={i}
                        className={`h-2 rounded-full transition-all ${
                          i === currentQuestionIndex
                            ? 'w-5 sm:w-6 bg-[#F598F2]'
                            : i < currentQuestionIndex
                            ? 'w-2 bg-[#721226]'
                            : 'w-2 bg-gray-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Question Text */}
                <h3 className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-[#F7F2F4] font-bold leading-snug">
                  {currentQ.question}
                </h3>

                {/* Options List */}
                <div className="space-y-2.5 sm:space-y-3 pt-1">
                  {currentQ.options.map((optionText, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctIndex;

                    let btnClass = 'bg-[#0D0A0C] border-[#721226]/30 text-[#F7F2F4]/90 hover:border-[#F598F2]/50 hover:bg-[#721226]/20';
                    if (isAnswered) {
                      if (isCorrect) {
                        btnClass = 'bg-[#721226]/80 border-[#F598F2] text-white shadow-[0_0_15px_rgba(245,152,242,0.4)]';
                      } else if (isSelected && !isCorrect) {
                        btnClass = 'bg-red-950/60 border-red-500/50 text-red-200';
                      } else {
                        btnClass = 'bg-[#0D0A0C]/50 border-gray-800 text-gray-500 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        disabled={isAnswered}
                        className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-300 font-sans text-xs sm:text-sm md:text-base flex items-center justify-between group touch-manipulation ${btnClass}`}
                      >
                        <span className="flex items-center gap-2.5 sm:gap-3">
                          <span className="font-mono text-xs w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#120B10] flex items-center justify-center border border-white/10 group-hover:border-[#F598F2] shrink-0">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{optionText}</span>
                        </span>

                        {isAnswered && isCorrect && <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#F598F2] shrink-0" />}
                        {isAnswered && isSelected && !isCorrect && <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* Next Button / Explanation */}
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#721226]/20"
                  >
                    <p className="font-serif-luxury italic text-sm text-[#F598F2]">
                      "{currentQ.explanation}"
                    </p>
                    <button
                      onClick={handleNextQuestion}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-[#721226] to-[#4A0E17] border border-[#F598F2]/40 text-xs font-mono text-[#F7F2F4] hover:border-[#F598F2] transition-all shadow-lg font-bold"
                    >
                      {currentQuestionIndex + 1 === quizQuestions.length ? "VIEW RESULT" : "NEXT QUESTION"}
                    </button>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              /* Quiz Completion Results Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-4"
              >
                <div className="inline-flex p-4 rounded-full bg-[#721226]/40 border border-[#F598F2]/40 shadow-xl">
                  <Trophy className="w-10 h-10 text-[#F598F2]" />
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-xs text-[#E5C07B] uppercase tracking-widest block">
                    QUIZ RESULT: {score} / {quizQuestions.length} CORRECT
                  </span>
                  <h3 className="font-serif-luxury text-3xl md:text-4xl font-bold text-[#F7F2F4]">
                    {isHighScore ? "Okay... you definitely know us. ❤️" : "Looks like we need another date! 😂❤️"}
                  </h3>
                </div>

                <p className="font-serif-luxury text-xl italic text-[#F598F2] max-w-md mx-auto">
                  {isHighScore
                    ? "Looks like you're stuck with me forever!"
                    : `Don't worry, ${yourName} will gladly take you on 100 more dates to refresh your memory!`}
                </p>

                <div className="pt-4 flex items-center justify-center gap-4">
                  <button
                    onClick={handleRestart}
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#0D0A0C] border border-[#721226]/60 text-xs font-mono text-[#F7F2F4] hover:border-[#F598F2] transition-colors"
                  >
                    <RotateCcw className="w-4 h-4 text-[#F598F2]" />
                    <span>RETRY QUIZ</span>
                  </button>

                  <a
                    href="#jokes"
                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#721226] to-[#4A0E17] border border-[#F598F2]/40 text-xs font-mono text-[#F7F2F4] hover:border-[#F598F2] transition-all shadow-lg"
                  >
                    <span>CONTINUE STORY</span>
                    <Heart className="w-4 h-4 text-[#F598F2] fill-[#F598F2]" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
