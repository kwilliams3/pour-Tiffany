import React, { useState, useEffect } from 'react';
import { useAudio } from '../contexts/AudioContext';

interface TypewriterTextProps {
  paragraphs: string[];
  speed?: number; // ms per char
  onComplete?: () => void;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  paragraphs,
  speed = 30,
  onComplete
}) => {
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const [typedParagraphs, setTypedParagraphs] = useState<string[]>([]);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const { playTypewriter } = useAudio();

  useEffect(() => {
    if (currentParagraphIndex >= paragraphs.length) {
      if (onComplete) onComplete();
      return;
    }

    const targetText = paragraphs[currentParagraphIndex];

    if (currentCharIndex < targetText.length) {
      const timer = setTimeout(() => {
        setTypedParagraphs((prev) => {
          const updated = [...prev];
          if (updated[currentParagraphIndex] === undefined) {
            updated[currentParagraphIndex] = '';
          }
          updated[currentParagraphIndex] = targetText.slice(0, currentCharIndex + 1);
          return updated;
        });
        setCurrentCharIndex((prev) => prev + 1);

        // Sound effect every 3 characters for pleasant subtlety
        if (currentCharIndex % 3 === 0) {
          playTypewriter();
        }
      }, speed);

      return () => clearTimeout(timer);
    } else {
      // Pause slightly between paragraphs
      const nextTimer = setTimeout(() => {
        setCurrentParagraphIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
      }, 400);

      return () => clearTimeout(nextTimer);
    }
  }, [currentParagraphIndex, currentCharIndex, paragraphs, speed, onComplete, playTypewriter]);

  return (
    <div className="space-y-4 font-serif-love text-lg sm:text-xl leading-relaxed text-slate-800 dark:text-slate-100">
      {typedParagraphs.map((para, idx) => (
        <p key={idx} className="relative">
          {para}
          {idx === currentParagraphIndex && currentParagraphIndex < paragraphs.length && (
            <span className="inline-block w-0.5 h-5 ml-1 bg-rose-500 animate-pulse align-middle" />
          )}
        </p>
      ))}
    </div>
  );
};
