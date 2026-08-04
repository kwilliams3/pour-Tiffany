import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeProvider } from './contexts/ThemeContext';
import { AudioProvider } from './contexts/AudioContext';
import { LetterProvider, useLetter } from './contexts/LetterContext';
import { DEFAULT_LOVE_CONTENT } from './config/loveContent';
import { ParticleCanvas } from './components/ParticleCanvas';
import { ThemeToggle } from './components/ThemeToggle';
import { AudioControls } from './components/AudioControls';
import { ScreenLanding } from './components/ScreenLanding';
import { ScreenQuestionGame } from './components/ScreenQuestionGame';
import { ScreenEnvelopeCinematic } from './components/ScreenEnvelopeCinematic';
import { ScreenLetterView } from './components/ScreenLetterView';
import { ScreenMemoriesAndFinal } from './components/ScreenMemoriesAndFinal';

const MainAppContent: React.FC = () => {
  const { currentScreen } = useLetter();

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-rose-50 via-amber-50/40 to-purple-50 dark:from-slate-950 dark:via-purple-950/40 dark:to-slate-900 text-slate-800 dark:text-slate-100 relative overflow-x-hidden transition-colors duration-700 font-sans-love">
      {/* Background Interactive Particle Canvas */}
      <ParticleCanvas />

      {/* Floating Top Controls Bar (Fixed) */}
      <div className="fixed top-4 right-4 z-40 flex items-center gap-2.5">
        <ThemeToggle />
        <AudioControls />
      </div>

      {/* Main Screen Transition Router */}
      <AnimatePresence mode="wait">
        {currentScreen === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <ScreenLanding />
          </motion.div>
        )}

        {currentScreen === 'question' && (
          <motion.div
            key="question"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <ScreenQuestionGame />
          </motion.div>
        )}

        {currentScreen === 'cinematic' && (
          <motion.div
            key="cinematic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <ScreenEnvelopeCinematic />
          </motion.div>
        )}

        {currentScreen === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <ScreenLetterView />
          </motion.div>
        )}

        {currentScreen === 'memories' && (
          <motion.div
            key="memories"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <ScreenMemoriesAndFinal />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <LetterProvider>
        {/* Pass musicUrl dynamically from content */}
        <AudioProviderWrapper />
      </LetterProvider>
    </ThemeProvider>
  );
}

// Internal wrapper to pass dynamic music URL to AudioProvider
const AudioProviderWrapper: React.FC = () => {
  const { content } = useLetter();
  return (
    <AudioProvider musicUrl={content.musicUrl || DEFAULT_LOVE_CONTENT.musicUrl}>
      <MainAppContent />
    </AudioProvider>
  );
};
