import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Smile } from 'lucide-react';
import { useLetter } from '../contexts/LetterContext';
import { useAudio } from '../contexts/AudioContext';
import { NON_BUTTON_RESPONSES } from '../config/loveContent';

export const ScreenQuestionGame: React.FC = () => {
  const {
    content,
    nonClickCount,
    handleNoClick,
    handleYesClick,
    showEasyYesModal,
    closeEasyYesModal
  } = useLetter();

  const { playClick, playPop, playChime } = useAudio();
  const [dodgingPos, setDodgingPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const totalSteps = NON_BUTTON_RESPONSES.length;
  const isFinishedSequence = nonClickCount >= totalSteps;
  const currentNoResponse = isFinishedSequence
    ? null
    : NON_BUTTON_RESPONSES[nonClickCount % totalSteps];

  // Dynamic calculations for growth & shrinkage
  const yesScale = 1 + Math.min(nonClickCount * 0.12, 1.8);
  const yesFontSize = 1 + Math.min(nonClickCount * 0.08, 1.2);
  const noScale = Math.max(1 - nonClickCount * 0.045, 0.35);

  // Handle dodge/teleport movement on mouse enter or click
  const triggerDodge = () => {
    if (!currentNoResponse) return;
    const movement = currentNoResponse.movementType;
    if (movement === 'dodge' || movement === 'teleport') {
      const randomX = (Math.random() - 0.5) * (window.innerWidth < 640 ? 160 : 320);
      const randomY = (Math.random() - 0.5) * (window.innerHeight < 640 ? 140 : 250);
      setDodgingPos({ x: randomX, y: randomY });
    }
  };

  const onNoButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    playPop();
    triggerDodge();
    handleNoClick();
  };

  const onYesButtonClick = () => {
    playChime();
    handleYesClick();
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative z-10 text-center font-sans-love overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full flex flex-col items-center gap-8 relative"
      >
        {/* Decorative Top Heart Icon */}
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-900 flex items-center justify-center text-rose-500 shadow-lg"
        >
          <Heart className="w-8 h-8 fill-rose-500" />
        </motion.div>

        {/* Question Header */}
        <div className="space-y-3">
          <h2 className="font-display-love text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 leading-tight">
            {content.questionTitle}
          </h2>
          <p className="font-serif-love text-base sm:text-lg text-slate-600 dark:text-slate-300 italic">
            {nonClickCount > 0 ? `(Tentative #${nonClickCount})` : "Choisis attentivement..."}
          </p>
        </div>

        {/* Action Buttons Section */}
        <div className="flex flex-wrap items-center justify-center gap-6 min-h-[160px] w-full relative">
          {/* OUI Button - Grows progressively larger & brighter */}
          <motion.button
            id="yes-btn-game"
            onClick={onYesButtonClick}
            style={{
              transform: `scale(${yesScale})`,
              fontSize: `${yesFontSize}rem`
            }}
            whileHover={{ scale: yesScale * 1.05 }}
            whileTap={{ scale: yesScale * 0.95 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white font-bold shadow-2xl hover:shadow-rose-500/40 transition-all duration-300 flex items-center gap-2 cursor-pointer z-20 animate-pulse-glow"
          >
            <Heart className="w-6 h-6 fill-white animate-bounce" />
            <span>Oui ❤️</span>
            {nonClickCount > 4 && <Sparkles className="w-5 h-5 text-amber-300" />}
          </motion.button>

          {/* NON Button - Shrinks & dodges & disappears at end */}
          <AnimatePresence>
            {!isFinishedSequence && currentNoResponse && (
              <motion.button
                id="no-btn-game"
                onClick={onNoButtonClick}
                onMouseEnter={triggerDodge}
                initial={{ opacity: 1, scale: 1 }}
                animate={{
                  x: dodgingPos.x,
                  y: dodgingPos.y,
                  scale: noScale,
                  rotate: currentNoResponse.movementType === 'rotate' ? [0, 15, -15, 0] : 0
                }}
                exit={{ opacity: 0, scale: 0, transition: { duration: 0.4 } }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 20
                }}
                className={`px-6 py-3 rounded-full bg-slate-200/90 dark:bg-slate-800/90 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium shadow-md border border-slate-300 dark:border-slate-700 transition-colors duration-200 flex items-center gap-1.5 cursor-pointer z-10 ${
                  currentNoResponse.movementType === 'shake' ? 'animate-shake' : ''
                }`}
              >
                <span>💔 {currentNoResponse.text}</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Modal: "😄 C'était trop facile !" when clicking YES before trying NO */}
      <AnimatePresence>
        {showEasyYesModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-md w-full bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-6"
            >
              <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800 flex items-center justify-center mx-auto text-amber-500 shadow-inner">
                <Smile className="w-9 h-9" />
              </div>

              <div className="space-y-3">
                <h3 className="font-display-love text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
                  😄 C'était trop facile !
                </h3>
                <p className="font-sans-love text-slate-600 dark:text-slate-300 font-medium">
                  Avant de continuer...
                </p>
                <p className="font-serif-love text-lg text-rose-600 dark:text-rose-400 font-semibold italic">
                  "Essaie d'abord le bouton Non 😏"
                </p>
              </div>

              <motion.button
                id="easy-yes-ack-btn"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  playClick();
                  closeEasyYesModal();
                }}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold text-base shadow-lg hover:shadow-rose-500/30 transition cursor-pointer"
              >
                D'accord
              </motion.button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
