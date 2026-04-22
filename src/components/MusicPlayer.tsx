import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music2 } from 'lucide-react';
import { TRACKS } from '../constants';
import { Track } from '../types';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSkip = (direction: 'next' | 'prev') => {
    let nextIndex = currentTrackIndex;
    if (direction === 'next') {
      nextIndex = (currentTrackIndex + 1) % TRACKS.length;
    } else {
      nextIndex = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length;
    }
    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = currentTrack.audioUrl;
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', () => handleSkip('next'));
    
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', () => handleSkip('next'));
    };
  }, []);

  return (
    <div className="w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden neon-glow-cyan/10">
      <audio ref={audioRef} />
      
      {/* Header */}
      <div className="p-6 pb-0 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Music2 className="w-4 h-4 text-neon-cyan" />
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/40">Now Streaming</span>
        </div>
        <Volume2 className="w-4 h-4 text-white/20" />
      </div>

      {/* Main Content */}
      <div className="p-8 flex flex-col items-center">
        <div className="relative mb-8 group">
          <motion.div
            key={currentTrack.id}
            initial={{ rotate: -10, opacity: 0, scale: 0.9 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            className="w-56 h-56 rounded-2xl overflow-hidden ring-1 ring-white/20 shadow-2xl relative z-10"
          >
            <img 
              src={currentTrack.coverUrl} 
              alt={currentTrack.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </motion.div>
          
          {/* Neon Glow Behind */}
          <div 
            className="absolute -inset-4 rounded-3xl opacity-30 blur-3xl transition-colors duration-700 -z-0"
            style={{ backgroundColor: currentTrack.color }}
          />
        </div>

        <div className="text-center mb-10">
          <AnimatePresence mode="wait">
            <motion.h2
              key={currentTrack.title}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              className="text-2xl font-black mb-1 tracking-tight text-white"
            >
              {currentTrack.title}
            </motion.h2>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.p
              key={currentTrack.artist}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white/40 uppercase tracking-widest text-[10px] font-bold"
            >
              {currentTrack.artist}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/10 rounded-full mb-10 relative overflow-hidden group cursor-pointer">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-neon-cyan"
            style={{ 
              width: `${progress}%`,
              boxShadow: '0 0 10px rgba(0, 242, 255, 0.8)'
            }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-8 mb-4">
          <button 
            onClick={() => handleSkip('prev')}
            className="p-2 transition-colors hover:text-white text-white/40 active:scale-90"
          >
            <SkipBack className="w-6 h-6 fill-current" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black hover:scale-110 active:scale-95 transition-transform shadow-[0_0_25px_rgba(255,255,255,0.3)]"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current translate-x-0.5" />
            )}
          </button>
          
          <button 
            onClick={() => handleSkip('next')}
            className="p-2 transition-colors hover:text-white text-white/40 active:scale-90"
          >
            <SkipForward className="w-6 h-6 fill-current" />
          </button>
        </div>
      </div>

      {/* Playlist Preview */}
      <div className="p-4 bg-white/5 border-t border-white/5 flex gap-3 overflow-x-auto no-scrollbar">
        {TRACKS.map((track, idx) => (
          <button
            key={track.id}
            onClick={() => {
              setCurrentTrackIndex(idx);
              setIsPlaying(true);
            }}
            className={`flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
              currentTrackIndex === idx ? 'border-neon-cyan scale-110' : 'border-transparent opacity-40 hover:opacity-100'
            }`}
          >
            <img src={track.coverUrl} alt={track.title} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
