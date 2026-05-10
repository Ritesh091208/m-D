"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Music } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element
    const audio = new Audio("https://cdn.pixabay.com/download/audio/2022/03/10/audio_5119dc2b7c.mp3?filename=beautiful-piano-122700.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    const handleFirstInteraction = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(e => console.log("Audio play failed", e));
      }
      // Clean up listeners after first interaction
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };

    // Add listeners for various interactions to guarantee autoplay
    window.addEventListener("click", handleFirstInteraction, { once: true });
    window.addEventListener("scroll", handleFirstInteraction, { once: true });
    window.addEventListener("touchstart", handleFirstInteraction, { once: true });

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="glass p-4 rounded-2xl flex items-center gap-4 border border-pink-200 dark:border-pink-900"
          >
            <div className="text-sm font-medium text-pink-600 dark:text-pink-300 w-32 truncate">
              Beautiful Piano
            </div>
            
            <button onClick={togglePlay} className="text-gray-700 dark:text-gray-200 hover:text-pink-500 transition-colors">
              {isPlaying ? <Pause size={20} /> : <Play size={20} fill="currentColor" />}
            </button>
            
            <button onClick={toggleMute} className="text-gray-700 dark:text-gray-200 hover:text-pink-500 transition-colors">
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full glass flex items-center justify-center shadow-xl border-2 ${
          isPlaying ? "border-pink-400 animate-pulse" : "border-pink-200 dark:border-pink-800"
        }`}
      >
        <Music className={`w-6 h-6 ${isPlaying ? "text-pink-500" : "text-gray-600 dark:text-gray-400"}`} />
        
        {/* Animated notes when playing */}
        {isPlaying && (
          <div className="absolute inset-0 pointer-events-none">
            <span className="absolute top-0 right-0 animate-ping text-pink-400 text-xs">♪</span>
            <span className="absolute top-2 left-0 animate-ping delay-75 text-pink-400 text-xs">♫</span>
          </div>
        )}
      </motion.button>
    </div>
  );
}
