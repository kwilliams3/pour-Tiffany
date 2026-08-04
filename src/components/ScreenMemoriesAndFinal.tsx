import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Video, Camera, RotateCcw, Share2, Check, Film, Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { useLetter } from '../contexts/LetterContext';
import { useAudio } from '../contexts/AudioContext';
import { PolaroidCard } from './PolaroidCard';
import { fireLoveConfetti, fireHeartBurst } from '../utils/confetti';

export const ScreenMemoriesAndFinal: React.FC = () => {
  const { content, resetGame } = useLetter();
  const { playCelebration, playClick, playPop } = useAudio();
  const [hasClickedLove, setHasClickedLove] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Reels sound & play states
  const [mutedReels, setMutedReels] = useState<Record<string, boolean>>({});
  const [playingReels, setPlayingReels] = useState<Record<string, boolean>>({});
  const [likedReels, setLikedReels] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const handleJeTaimeClick = () => {
    playCelebration();
    fireHeartBurst();
    fireLoveConfetti();
    setHasClickedLove(true);
  };

  const handleShare = () => {
    playClick();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const togglePlayReel = (id: string) => {
    const video = videoRefs.current[id];
    if (!video) return;
    if (video.paused) {
      video.play();
      setPlayingReels((prev) => ({ ...prev, [id]: true }));
    } else {
      video.pause();
      setPlayingReels((prev) => ({ ...prev, [id]: false }));
    }
  };

  const toggleMuteReel = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRefs.current[id];
    if (!video) return;
    video.muted = !video.muted;
    setMutedReels((prev) => ({ ...prev, [id]: video.muted }));
  };

  const toggleLikeReel = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    playPop();
    setLikedReels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start p-4 sm:p-8 relative z-10 font-sans-love py-12 max-w-6xl mx-auto space-y-16">
      
      {/* 1. Polaroid Gallery Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center space-y-3 max-w-2xl mx-auto"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-100 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 text-xs font-semibold shadow-xs">
          <Camera className="w-4 h-4 text-rose-500" />
          <span>Nos Plus Beaux Moments</span>
        </div>
        <h2 className="font-display-love text-3xl sm:text-5xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          La Galerie de Nos Souvenirs
        </h2>
        <p className="font-serif-love text-base sm:text-lg text-slate-600 dark:text-slate-300 italic">
          Chaque photo est une étincelle de notre bonheur partagé.
        </p>
      </motion.div>

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 w-full">
        {content.memories.map((mem, index) => (
          <PolaroidCard key={mem.id} memory={mem} index={index} />
        ))}
      </div>

      {/* 2. Video Reels Section (Vertical TikTok / Instagram Reels Style) */}
      {content.reels && content.reels.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full max-w-4xl mx-auto space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 dark:bg-pink-950/80 border border-pink-200 dark:border-pink-900 text-pink-700 dark:text-pink-300 text-xs font-semibold shadow-xs">
              <Film className="w-4 h-4 text-pink-500" />
              <span>Nos Vrais Reels en Mouvement</span>
            </div>
            <h3 className="font-display-love text-2xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100">
              Nos Reels & Instants Capturés
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-center">
            {content.reels.map((reel) => {
              const isMuted = mutedReels[reel.id] ?? true;
              const isPlaying = playingReels[reel.id] ?? true;
              const isLiked = likedReels[reel.id] ?? false;

              return (
                <div
                  key={reel.id}
                  onClick={() => togglePlayReel(reel.id)}
                  className="relative aspect-9/16 w-full max-w-[280px] mx-auto rounded-3xl overflow-hidden shadow-2xl border-2 border-rose-300/80 dark:border-rose-900/80 bg-slate-950 group cursor-pointer transition transform hover:scale-[1.02]"
                >
                  <video
                    ref={(el) => (videoRefs.current[reel.id] = el)}
                    src={reel.videoUrl}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="w-full h-full object-cover"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

                  {/* Play/Pause Overlay Icon */}
                  {!isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30">
                      <div className="p-4 rounded-full bg-white/20 backdrop-blur-md text-white">
                        <Play className="w-8 h-8 fill-white ml-0.5" />
                      </div>
                    </div>
                  )}

                  {/* Top Control Badge */}
                  <div className="absolute top-3 left-3 right-3 flex justify-between items-center z-10">
                    <span className="px-2.5 py-1 rounded-full bg-slate-900/60 backdrop-blur-md text-[10px] font-bold text-rose-300 uppercase tracking-wider">
                      Reel Amour
                    </span>
                    <button
                      onClick={(e) => toggleMuteReel(reel.id, e)}
                      className="p-2 rounded-full bg-slate-900/60 backdrop-blur-md text-white hover:bg-slate-900/80 transition"
                      title={isMuted ? "Activer le son" : "Désactiver le son"}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-rose-400" />}
                    </button>
                  </div>

                  {/* Right Side Action Icons */}
                  <div className="absolute right-3 bottom-16 flex flex-col gap-3 items-center z-10">
                    <button
                      onClick={(e) => toggleLikeReel(reel.id, e)}
                      className="p-3 rounded-full bg-slate-900/60 backdrop-blur-md hover:scale-110 active:scale-95 transition"
                    >
                      <Heart
                        className={`w-6 h-6 transition ${
                          isLiked ? 'fill-rose-500 text-rose-500 scale-110' : 'text-white hover:text-rose-400'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Bottom Text & Caption */}
                  <div className="absolute bottom-4 left-4 right-12 z-10 text-white space-y-1">
                    <h4 className="font-display-love font-bold text-base text-rose-200 drop-shadow-md">
                      {reel.title}
                    </h4>
                    <p className="font-serif-love text-xs text-slate-200 line-clamp-2 italic drop-shadow-xs">
                      "{reel.caption}"
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* 3. Main Single Video Memory Section (if videoUrl is present) */}
      {content.videoUrl && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full max-w-3xl mx-auto space-y-4"
        >
          <div className="flex items-center justify-center gap-2 text-rose-600 dark:text-rose-400 font-semibold text-sm">
            <Video className="w-4 h-4" />
            <span>Grand Souvenir Vidéo</span>
          </div>

          <div className="relative aspect-16/9 w-full rounded-3xl overflow-hidden shadow-2xl border-2 border-rose-200/80 dark:border-rose-900/60 bg-slate-950 group">
            <video
              src={content.videoUrl}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
          {content.videoCaption && (
            <p className="text-center font-serif-love text-sm text-slate-500 dark:text-slate-400 italic">
              "{content.videoCaption}"
            </p>
          )}
        </motion.div>
      )}

      {/* 4. Final Declaration & Huge "Je t'aime ❤️" Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-2xl mx-auto bg-gradient-to-br from-rose-50 via-white to-amber-50 dark:from-slate-900 dark:via-slate-900 dark:to-rose-950 border border-rose-200 dark:border-rose-900/60 rounded-3xl p-8 sm:p-12 text-center shadow-2xl space-y-8 relative overflow-hidden"
      >
        <div className="space-y-4">
          <Sparkles className="w-8 h-8 text-amber-400 mx-auto animate-spin" style={{ animationDuration: '10s' }} />
          <h2 className="font-display-love text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100">
            {content.finalDeclarationTitle}
          </h2>
          <p className="font-serif-love text-lg sm:text-xl text-slate-700 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
            {content.finalDeclarationBody}
          </p>
        </div>

        {/* The Final Main Action Button: "Je t'aime ❤️" */}
        <div className="relative inline-block">
          {hasClickedLove && (
            <div className="absolute -inset-4 bg-rose-400 rounded-full blur-xl opacity-60 animate-pulse" />
          )}

          <motion.button
            id="je-taime-final-btn"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleJeTaimeClick}
            className="relative px-10 py-5 rounded-full bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 text-white font-display-love font-bold text-2xl sm:text-3xl shadow-2xl hover:shadow-rose-500/50 transition duration-300 flex items-center gap-3 cursor-pointer mx-auto animate-pulse-glow"
          >
            <Heart className="w-8 h-8 fill-white animate-bounce" />
            <span>Je t'aime ❤️</span>
            <Sparkles className="w-7 h-7 text-amber-300" />
          </motion.button>
        </div>

        {/* Celebration Banner when clicked */}
        <AnimatePresence>
          {hasClickedLove && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-rose-100/90 dark:bg-rose-950/90 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200 font-handwriting text-3xl font-bold"
            >
              💖 Pour toujours et à jamais 💖
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Utility buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-6 border-t border-rose-100 dark:border-rose-900/40 text-xs font-semibold">
          <button
            onClick={resetGame}
            className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-1.5 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Recommencer l'expérience
          </button>

          <button
            onClick={handleShare}
            className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 flex items-center gap-1.5 transition"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Share2 className="w-3.5 h-3.5" />}
            {copiedLink ? 'Lien copié !' : 'Partager cet amour'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

