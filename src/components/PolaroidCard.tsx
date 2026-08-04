import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Maximize2, X } from 'lucide-react';
import { MemoryItem } from '../types';
import { useAudio } from '../contexts/AudioContext';

interface PolaroidCardProps {
  memory: MemoryItem;
  index: number;
}

export const PolaroidCard: React.FC<PolaroidCardProps> = ({ memory, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const fallbackUrl = 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80';
  const [imgSrc, setImgSrc] = useState(memory.imageUrl);
  const { playPop, playClick } = useAudio();

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    playPop();
    setIsLiked(!isLiked);
  };

  const handleOpen = () => {
    playClick();
    setIsOpen(true);
  };

  const rotationAngle = memory.rotation ?? (index % 2 === 0 ? -3 : 3);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30, rotate: rotationAngle * 2 }}
        whileInView={{ opacity: 1, y: 0, rotate: rotationAngle }}
        viewport={{ once: true, margin: '-50px' }}
        whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        onClick={handleOpen}
        className="group relative bg-white dark:bg-slate-900 p-4 pb-6 rounded-xl shadow-xl hover:shadow-2xl border border-amber-100/60 dark:border-rose-900/40 cursor-pointer transition-all duration-300 transform"
      >
        {/* Decorative Tape Pin */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-amber-200/60 dark:bg-rose-900/40 backdrop-blur-xs rounded-sm shadow-xs rotate-1" />

        {/* Photo Image Frame */}
        <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800 mb-3 group-hover:brightness-105 transition">
          <img
            src={imgSrc}
            alt={memory.title}
            onError={() => {
              if (imgSrc !== fallbackUrl) {
                setImgSrc(fallbackUrl);
              }
            }}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
            loading="lazy"
          />
          {/* Subtle Heart badge overlay */}
          <button
            onClick={handleHeartClick}
            className="absolute top-2 right-2 p-2 rounded-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md hover:scale-110 active:scale-95 transition"
          >
            <Heart className={`w-4 h-4 transition ${isLiked ? 'fill-rose-500 text-rose-500 scale-110' : 'text-slate-400 hover:text-rose-400'}`} />
          </button>
          {/* Zoom hint */}
          <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
            <Maximize2 className="w-6 h-6 drop-shadow-md" />
          </div>
        </div>

        {/* Caption & Date */}
        <div className="text-center px-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-500 dark:text-rose-400 block mb-0.5">
            {memory.date}
          </span>
          <h3 className="font-handwriting text-2xl text-slate-800 dark:text-slate-100 font-bold mb-1">
            {memory.title}
          </h3>
          <p className="font-serif-love text-sm text-slate-600 dark:text-slate-300 line-clamp-2 italic">
            "{memory.caption}"
          </p>
        </div>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-3xl w-full bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-2xl border border-rose-200 dark:border-rose-900/50"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-200 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="aspect-16/10 w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 mb-4 shadow-inner">
                <img
                  src={imgSrc}
                  alt={memory.title}
                  onError={() => {
                    if (imgSrc !== fallbackUrl) setImgSrc(fallbackUrl);
                  }}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-center space-y-2">
                <span className="text-xs font-semibold text-rose-500 uppercase tracking-widest">
                  {memory.date}
                </span>
                <h2 className="font-handwriting text-3xl sm:text-4xl text-slate-900 dark:text-slate-100 font-bold">
                  {memory.title}
                </h2>
                <p className="font-serif-love text-lg text-slate-700 dark:text-slate-300 max-w-xl mx-auto italic">
                  "{memory.caption}"
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
