import React, { createContext, useContext, useState, useEffect } from 'react';
import { audioManager } from '../utils/audio';

interface AudioContextType {
  isMuted: boolean;
  toggleMute: () => void;
  playClick: () => void;
  playPop: () => void;
  playChime: () => void;
  playTypewriter: () => void;
  playCelebration: () => void;
  startBackgroundMusic: () => void;
  boostMusicVolume: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ musicUrl: string; children: React.ReactNode }> = ({ musicUrl, children }) => {
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    audioManager.setMusicUrl(musicUrl);
  }, [musicUrl]);

  const toggleMute = () => {
    const muted = audioManager.toggleMute();
    setIsMuted(muted);
  };

  const playClick = () => audioManager.playClickSFX();
  const playPop = () => audioManager.playPopSFX();
  const playChime = () => audioManager.playMagicChimeSFX();
  const playTypewriter = () => audioManager.playTypewriterSFX();
  const playCelebration = () => audioManager.playCelebrationFanfare();
  const startBackgroundMusic = () => audioManager.playMusic();
  const boostMusicVolume = () => audioManager.boostMusicVolume();

  return (
    <AudioContext.Provider
      value={{
        isMuted,
        toggleMute,
        playClick,
        playPop,
        playChime,
        playTypewriter,
        playCelebration,
        startBackgroundMusic,
        boostMusicVolume,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within AudioProvider');
  return context;
};
