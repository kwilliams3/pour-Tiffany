import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAudio } from '../contexts/AudioContext';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { playPop } = useAudio();

  const handleToggle = () => {
    playPop();
    toggleTheme();
  };

  return (
    <button
      id="theme-toggle-btn"
      onClick={handleToggle}
      className="p-3 rounded-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-rose-200/50 dark:border-rose-900/40 shadow-lg text-rose-600 dark:text-rose-300 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none"
      title={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
      aria-label="Changer le thème"
    >
      {theme === 'dark' ? <Sun className="w-5 h-5 transition-transform duration-500 hover:rotate-45" /> : <Moon className="w-5 h-5 transition-transform duration-500 hover:-rotate-12" />}
    </button>
  );
};
