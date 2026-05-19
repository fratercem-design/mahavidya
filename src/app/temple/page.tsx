'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Church, Volume2, VolumeX, Play, Pause, Sparkles } from 'lucide-react';

const sanskritPhrases = [
  'ॐ मातंग्यै नमः',
  'ॐ ह्रीं क्लीं हूं मातंग्यै नमः',
  'ऐं ह्रीं क्लीं',
  'ॐ ऐं सरस्वत्यै नमः',
  'मातंगी देवी',
  'वाग्वादिनी',
  'उच्छिष्ट मातंगी',
];

export default function TemplePage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentPhrase((prev) => (prev + 1) % sanskritPhrases.length);
      }, 5000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying]);

  return (
    <div className="fixed inset-0 overflow-hidden bg-mystic-dark" style={{ margin: 0, padding: 0 }}>
      {/* Ambient background layers */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(ellipse at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(0,200,83,0.15), transparent 70%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `radial-gradient(ellipse at ${(1 - mousePos.x) * 100}% ${(1 - mousePos.y) * 100}%, rgba(255,215,0,0.1), transparent 70%)`,
        }}
      />

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0],
              y: [0, -30 - Math.random() * 50],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Sacred geometry overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
        <svg viewBox="0 0 500 500" className="w-full h-full max-w-[600px] animate-sigil">
          <circle cx="250" cy="250" r="200" fill="none" stroke="#FFD700" strokeWidth="0.5" />
          <circle cx="250" cy="250" r="150" fill="none" stroke="#FFD700" strokeWidth="0.5" />
          <circle cx="250" cy="250" r="100" fill="none" stroke="#FFD700" strokeWidth="0.5" />
          <circle cx="250" cy="250" r="50" fill="none" stroke="#FFD700" strokeWidth="0.5" />
          <polygon points="250,50 433,350 67,350" fill="none" stroke="#FFD700" strokeWidth="0.5" />
          <polygon points="250,450 67,150 433,150" fill="none" stroke="#FFD700" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Center Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        {isPlaying ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2 }}
            className="space-y-8"
          >
            <motion.div
              key={currentPhrase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1.5 }}
              className="text-4xl md:text-6xl font-bold text-gold tracking-wider"
              style={{ fontFamily: 'serif', textShadow: '0 0 40px rgba(255,215,0,0.2)' }}
            >
              {sanskritPhrases[currentPhrase]}
            </motion.div>

            <div className="flex items-center justify-center gap-3 text-text-muted font-mono text-sm">
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-emerald"
              />
              <span>Meditation active</span>
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="w-2 h-2 rounded-full bg-gold"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="text-8xl text-gold/20" style={{ fontFamily: 'serif' }}>मातङ्गी</div>
            <p className="text-text-muted font-mono text-sm max-w-md">
              Enter the temple. Light the candles. Let the sacred sounds carry you into the space between worlds.
            </p>
          </motion.div>
        )}
      </div>

      {/* Controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 bg-mystic-card/80 backdrop-blur border border-mystic-border rounded-xl p-2">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 rounded-lg text-gold hover:bg-gold/10 transition-all"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 rounded-lg text-text-muted hover:text-text-primary transition-all"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <div className="h-6 w-px bg-mystic-border mx-1" />
        <div className="text-xs font-mono text-text-muted">
          {isPlaying ? 'Temple Resonance' : 'At Rest'}
        </div>
        <div className="h-6 w-px bg-mystic-border mx-1" />
        <div className="text-xs font-mono text-text-muted flex items-center gap-1">
          <Sparkles size={12} />
          {isPlaying ? 'Active' : 'Waiting'}
        </div>
      </div>

      {/* Top left title */}
      <div className="absolute top-6 left-6 z-20">
        <div className="text-sm font-mono text-text-muted flex items-center gap-2">
          <Church size={14} className="text-gold" />
          Temple Mode
        </div>
      </div>
    </div>
  );
}
