import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../contexts/AudioContext';

export const AudioControls: React.FC = () => {
  const { isMuted, toggleMute, playPop } = useAudio();

  const handleToggle = () => {
    playPop();
    toggleMute();
  };

  return (
    <button
      id="audio-toggle-btn"
      onClick={handleToggle}
      className={`p-3 rounded-full backdrop-blur-md border shadow-lg transition-all duration-300 cursor-pointer focus:outline-none hover:scale-110 active:scale-95 ${
        isMuted
          ? 'bg-rose-100/80 dark:bg-rose-950/80 border-rose-300 dark:border-rose-800 text-slate-400 dark:text-slate-500'
          : 'bg-rose-500/90 dark:bg-rose-600/90 border-rose-400 text-white animate-pulse-glow'
      }`}
      title={isMuted ? 'Activer la musique' : 'Couper la musique'}
      aria-label="Contrôle de la musique"
    >
      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
    </button>
  );
};
