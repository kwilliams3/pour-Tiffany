import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { useLetter } from '../contexts/LetterContext';
import { useAudio } from '../contexts/AudioContext';
import { TypewriterText } from './TypewriterText';

export const ScreenLetterView: React.FC = () => {
  const { content, setCurrentScreen } = useLetter();
  const { playClick, boostMusicVolume } = useAudio();
  const [isDoneTyping, setIsDoneTyping] = useState(false);
  const [showFullInstant, setShowFullInstant] = useState(false);

  const handleNextScreen = () => {
    playClick();
    boostMusicVolume();
    setCurrentScreen('memories');
  };

  const handleReplayTyping = () => {
    playClick();
    setIsDoneTyping(false);
    setShowFullInstant(false);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 relative z-10 font-sans-love py-12">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl w-full relative"
      >
        {/* Paper Container */}
        <div className="paper-texture relative rounded-3xl p-6 sm:p-12 shadow-2xl border border-amber-200/80 dark:border-rose-900/60 text-slate-900 dark:text-slate-100 overflow-hidden">
          {/* Decorative Corner Trim */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-amber-400/60 dark:border-rose-600/60 rounded-tl-lg" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-amber-400/60 dark:border-rose-600/60 rounded-tr-lg" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-amber-400/60 dark:border-rose-600/60 rounded-bl-lg" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-amber-400/60 dark:border-rose-600/60 rounded-br-lg" />

          {/* Letter Header */}
          <div className="text-center space-y-3 mb-8 border-b border-rose-200/60 dark:border-rose-900/40 pb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Pour {content.recipientName}
            </span>

            <h1 className="font-display-love text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 tracking-wide">
              {content.letterTitle}
            </h1>
          </div>

          {/* Typewriter Letter Body */}
          <div className="min-h-[220px]">
            {showFullInstant ? (
              <div className="space-y-4 font-serif-love text-lg sm:text-xl leading-relaxed text-slate-800 dark:text-slate-100">
                {content.letterParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            ) : (
              <TypewriterText
                paragraphs={content.letterParagraphs}
                speed={28}
                onComplete={() => setIsDoneTyping(true)}
              />
            )}
          </div>

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isDoneTyping || showFullInstant ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="mt-8 pt-6 border-t border-rose-200/50 dark:border-rose-900/40 text-right space-y-1"
          >
            <p className="font-handwriting text-3xl sm:text-4xl text-rose-600 dark:text-rose-400 font-bold">
              {content.signature}
            </p>
            <p className="font-serif-love text-sm text-slate-500 dark:text-slate-400 italic">
              {content.senderName}
            </p>
          </motion.div>
        </div>

        {/* Action Controls Below Letter */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-8 px-2">
          {!isDoneTyping && !showFullInstant ? (
            <button
              onClick={() => {
                setShowFullInstant(true);
                setIsDoneTyping(true);
              }}
              className="text-xs text-rose-600 dark:text-rose-400 font-medium hover:underline flex items-center gap-1"
            >
              Afficher tout le texte ➔
            </button>
          ) : (
            <button
              onClick={handleReplayTyping}
              className="text-xs text-slate-500 hover:text-rose-600 flex items-center gap-1 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Recommencer l'écriture
            </button>
          )}

          <motion.button
            id="continue-to-memories-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNextScreen}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white font-semibold text-base shadow-xl hover:shadow-2xl hover:shadow-rose-500/30 transition-all duration-300 flex items-center gap-2 cursor-pointer ml-auto"
          >
            <span>Découvrir nos Souvenirs</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
