import React from 'react';
import { motion } from 'motion/react';
import { Heart, Mail, Sparkles } from 'lucide-react';
import { useLetter } from '../contexts/LetterContext';
import { useAudio } from '../contexts/AudioContext';

export const ScreenLanding: React.FC = () => {
  const { content, setCurrentScreen } = useLetter();
  const { playClick, startBackgroundMusic } = useAudio();

  const handleOpen = () => {
    playClick();
    startBackgroundMusic();
    setCurrentScreen('question');
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative z-10 text-center font-sans-love">
      {/* Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md w-full flex flex-col items-center gap-8"
      >
        {/* Floating Envelope Icon Box */}
        <motion.div
          animate={{
            y: [0, -12, 0],
            rotate: [0, 2, -2, 0]
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="relative group cursor-pointer"
          onClick={handleOpen}
        >
          {/* Glowing Aura Behind Envelope */}
          <div className="absolute -inset-4 bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 rounded-full blur-2xl opacity-40 group-hover:opacity-75 transition duration-700 animate-pulse-glow" />

          {/* Envelope Body */}
          <div className="relative w-44 h-32 sm:w-52 sm:h-36 bg-gradient-to-br from-rose-100 via-white to-amber-50 dark:from-slate-800 dark:via-slate-900 dark:to-rose-950/80 border-2 border-rose-200/80 dark:border-rose-900/60 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-4 backdrop-blur-md overflow-hidden">
            {/* Stamp Detail */}
            <div className="absolute top-3 right-3 w-7 h-9 border-2 border-dashed border-rose-300 dark:border-rose-800 rounded-sm flex items-center justify-center bg-rose-50/50 dark:bg-slate-800/50 rotate-6">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            </div>

            {/* Wax Seal in Center */}
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-rose-600 to-pink-500 shadow-lg flex items-center justify-center border-2 border-amber-200 text-white transform group-hover:scale-110 transition duration-300">
              <Heart className="w-7 h-7 fill-white drop-shadow-sm animate-pulse" />
            </div>

            {/* Sparkles Floating */}
            <Sparkles className="absolute bottom-3 left-4 w-4 h-4 text-amber-400 animate-bounce" />
          </div>
        </motion.div>

        {/* Text Section */}
        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-rose-100/80 dark:bg-rose-950/80 text-rose-700 dark:text-rose-300 border border-rose-200/60 dark:border-rose-900/40 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-rose-500" />
            Pour {content.recipientName}
          </span>

          <h1 className="font-display-love text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 tracking-tight leading-tight">
            {content.landingSubtitle}
          </h1>
          <p className="font-serif-love text-base sm:text-lg text-slate-600 dark:text-slate-300 italic">
            Une surprise romantique t'attend à l'intérieur...
          </p>
        </div>

        {/* Main Action Button "Ouvrir" */}
        <motion.button
          id="open-envelope-landing-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleOpen}
          className="relative px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white font-semibold text-lg shadow-xl hover:shadow-2xl hover:shadow-rose-500/30 transition-all duration-300 flex items-center gap-3 cursor-pointer group overflow-hidden"
        >
          {/* Button Shine overlay */}
          <div className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-in-out" />
          <Mail className="w-5 h-5 transition-transform group-hover:scale-110" />
          <span>Ouvrir</span>
          <Heart className="w-4 h-4 fill-white/80 group-hover:animate-ping" />
        </motion.button>
      </motion.div>
    </div>
  );
};
