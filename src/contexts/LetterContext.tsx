import React, { createContext, useContext, useState } from 'react';
import { AppScreen, LoveContentConfig } from '../types';
import { DEFAULT_LOVE_CONTENT } from '../config/loveContent';

interface LetterContextType {
  currentScreen: AppScreen;
  setCurrentScreen: (screen: AppScreen) => void;
  content: LoveContentConfig;
  updateContent: (newContent: Partial<LoveContentConfig>) => void;
  nonClickCount: number;
  handleNoClick: () => void;
  handleYesClick: () => void;
  showEasyYesModal: boolean;
  closeEasyYesModal: () => void;
  hasTriedNo: boolean;
  resetGame: () => void;
}

const LetterContext = createContext<LetterContextType | undefined>(undefined);

export const LetterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('landing');
  const [content, setContent] = useState<LoveContentConfig>(() => {
    const saved = localStorage.getItem('love_letter_custom_content');
    if (saved) {
      try {
        return { ...DEFAULT_LOVE_CONTENT, ...JSON.parse(saved) };
      } catch {
        return DEFAULT_LOVE_CONTENT;
      }
    }
    return DEFAULT_LOVE_CONTENT;
  });

  const [nonClickCount, setNonClickCount] = useState<number>(0);
  const [hasTriedNo, setHasTriedNo] = useState<boolean>(false);
  const [hasSeenEasyYesModal, setHasSeenEasyYesModal] = useState<boolean>(false);
  const [showEasyYesModal, setShowEasyYesModal] = useState<boolean>(false);

  const updateContent = (newContent: Partial<LoveContentConfig>) => {
    setContent((prev) => {
      const updated = { ...prev, ...newContent };
      localStorage.setItem('love_letter_custom_content', JSON.stringify(updated));
      return updated;
    });
  };

  const handleNoClick = () => {
    setHasTriedNo(true);
    setNonClickCount((prev) => prev + 1);
  };

  const handleYesClick = () => {
    // Only show the playful modal on the VERY FIRST click on Oui if they haven't tried No
    if (!hasTriedNo && nonClickCount === 0 && !hasSeenEasyYesModal) {
      setHasSeenEasyYesModal(true);
      setShowEasyYesModal(true);
    } else {
      // All other times, clicking Oui directly proceeds to cinematic envelope
      setCurrentScreen('cinematic');
    }
  };

  const closeEasyYesModal = () => {
    setHasSeenEasyYesModal(true);
    setShowEasyYesModal(false);
  };

  const resetGame = () => {
    setNonClickCount(0);
    setHasTriedNo(false);
    setHasSeenEasyYesModal(false);
    setShowEasyYesModal(false);
    setCurrentScreen('landing');
  };

  return (
    <LetterContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        content,
        updateContent,
        nonClickCount,
        handleNoClick,
        handleYesClick,
        showEasyYesModal,
        closeEasyYesModal,
        hasTriedNo,
        resetGame,
      }}
    >
      {children}
    </LetterContext.Provider>
  );
};

export const useLetter = () => {
  const context = useContext(LetterContext);
  if (!context) throw new Error('useLetter must be used within LetterProvider');
  return context;
};
