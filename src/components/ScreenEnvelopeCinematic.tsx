import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { useLetter } from '../contexts/LetterContext';
import { useAudio } from '../contexts/AudioContext';

export const ScreenEnvelopeCinematic: React.FC = () => {
  const { setCurrentScreen, content } = useLetter();
  const { playChime } = useAudio();
  const [stage, setStage] = useState<'appear' | 'opening' | 'extracted'>('appear');

  useEffect(() => {
    // Sequence timing
    playChime();

    const timer1 = setTimeout(() => {
      setStage('opening');
    }, 900);

    const timer2 = setTimeout(() => {
      setStage('extracted');
    }, 2200);

    const timer3 = setTimeout(() => {
      setCurrentScreen('letter');
    }, 4200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [playChime, setCurrentScreen]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-slate-950 text-white relative z-20 font-sans-love overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute inset-0 bg-radial from-rose-900/40 via-slate-950 to-slate-950 pointer-events-none" />

      {/* Floating Sparkles & Hearts */}
      <div className="absolute inset-0 pointer-events-none">
        <Sparkles className="absolute top-1/4 left-1/4 w-6 h-6 text-rose-300 animate-pulse" />
        <Heart className="absolute top-1/3 right-1/4 w-5 h-5 text-amber-300/60 animate-bounce" />
        <Sparkles className="absolute bottom-1/4 right-1/3 w-7 h-7 text-pink-400 animate-pulse" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: stage === 'extracted' ? 1.15 : 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-80 h-56 sm:w-96 sm:h-64 perspective-1000 flex items-center justify-center"
      >
        {/* Envelope Container */}
        <div className="relative w-full h-full bg-gradient-to-br from-amber-100 to-rose-200 dark:from-slate-800 dark:to-rose-950 border-2 border-rose-300 rounded-2xl shadow-2xl flex flex-col justify-end p-4 overflow-hidden transform-style-3d">
          
          {/* Paper Letter Sliding Out */}
          <motion.div
            initial={{ y: 0, opacity: 0 }}
            animate={{
              y: stage === 'opening' ? -40 : stage === 'extracted' ? -130 : 0,
              opacity: stage === 'appear' ? 0 : 1,
              scale: stage === 'extracted' ? 1.05 : 0.95
            }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute top-4 left-4 right-4 h-48 sm:h-56 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-rose-200 dark:border-rose-900 p-5 flex flex-col items-center justify-center text-center z-10"
          >
            <Heart className="w-8 h-8 text-rose-500 fill-rose-500 mb-2 animate-pulse" />
            <h3 className="font-display-love text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {content.letterTitle}
            </h3>
            <span className="text-xs font-serif-love italic text-rose-500 mt-1">
              Pour {content.recipientName}
            </span>
          </motion.div>

          {/* Envelope Back Triangle Pocket */}
          <div className="absolute inset-0 bg-rose-200/90 dark:bg-slate-800/90 clip-path-envelope-pocket z-20 pointer-events-none" />

          {/* Top Flap (Opens upward) */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{ rotateX: stage !== 'appear' ? -180 : 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-rose-300 to-amber-200 dark:from-rose-900 dark:to-slate-800 rounded-t-2xl origin-top border-b border-rose-400/50 z-30 backface-hidden flex items-center justify-center"
          >
            {/* Wax Seal Stamp */}
            <div className="w-12 h-12 rounded-full bg-rose-600 border-2 border-amber-200 flex items-center justify-center text-white shadow-md">
              <Heart className="w-6 h-6 fill-white" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Caption status text */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-serif-love text-lg sm:text-xl text-rose-200 italic mt-12 tracking-wide"
      >
        {stage === 'appear' && "L'enveloppe s'ouvre..."}
        {stage === 'opening' && "Un message très spécial se dévoile..."}
        {stage === 'extracted' && "Lecture de la lettre..."}
      </motion.p>

      {/* Skip Button */}
      <button
        onClick={() => setCurrentScreen('letter')}
        className="mt-6 text-xs text-rose-300/70 hover:text-white underline transition"
      >
        Passer directement à la lettre ➔
      </button>
    </div>
  );
};
