'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles, Moon, Sun, Music, Bell, Flower2, Brain } from 'lucide-react';
import { mahavidyas } from '@/data/mahavidyas';
import { mantras } from '@/data/mantras';

export default function AltarPage() {
  const [selectedGoddess, setSelectedGoddess] = useState(mahavidyas[0]);
  const [candleCount, setCandleCount] = useState(3);
  const [isMeditating, setIsMeditating] = useState(false);
  const [devotionStreak, setDevotionStreak] = useState(0);
  const [time, setTime] = useState('');

  useEffect(() => {
    const now = new Date();
    setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    if (devotionStreak === 0) setDevotionStreak(7); // simulate
  }, []);

  const toggleMeditation = () => {
    setIsMeditating(!isMeditating);
    if (!isMeditating) setDevotionStreak((s) => s + 1);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gold flex items-center gap-3" style={{ fontFamily: 'serif' }}>
            <Flame className="text-crimson" size={28} />
            Digital Altar
          </h1>
          <p className="text-text-secondary text-sm font-mono mt-1">
            Create your sacred space · Light candles · Chant mantras · Track devotion
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Altar */}
          <div className="lg:col-span-2">
            <div className="relative p-8 rounded-xl bg-mystic-card border border-mystic-border min-h-[400px] overflow-hidden">
              {/* Ambient glow */}
              <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(ellipse at center, ${selectedGoddess.color}, transparent 60%)` }} />

              {/* Animated candles */}
              <div className="flex justify-center gap-4 mb-8">
                {Array.from({ length: candleCount }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2 + Math.random(), repeat: Infinity, delay: i * 0.3 }}
                    className="relative"
                  >
                    <div className="w-3 h-12 rounded-full" style={{ backgroundColor: selectedGoddess.color, boxShadow: `0 0 20px ${selectedGoddess.color}60` }} />
                    <div className="w-4 h-4 mx-auto mt-1 rounded" style={{ backgroundColor: '#8B7355' }} />
                  </motion.div>
                ))}
              </div>

              {/* Goddess name */}
              <div className="text-center mb-6">
                <div className="text-5xl mb-2" style={{ fontFamily: 'serif', color: selectedGoddess.color, textShadow: `0 0 30px ${selectedGoddess.color}40` }}>
                  {selectedGoddess.nameSanskrit}
                </div>
                <h2 className="text-2xl font-bold text-text-primary">{selectedGoddess.name}</h2>
                <p className="text-xs font-mono text-text-muted mt-1">{selectedGoddess.epithets[0]}</p>
              </div>

              {/* Incense smoke effect */}
              <div className="flex justify-center gap-8 mb-6">
                {Array.from({ length: 3 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [-20, -60], opacity: [0.3, 0] }}
                    transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, delay: i * 0.8, ease: 'easeOut' }}
                    className="w-1 h-16 rounded-full"
                    style={{ background: `linear-gradient(to top, ${selectedGoddess.color}40, transparent)` }}
                  />
                ))}
              </div>

              {/* Meditation state */}
              <AnimatePresence>
                {isMeditating && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center mt-4"
                  >
                    <p className="text-sm font-mono italic" style={{ color: selectedGoddess.color }}>
                      Chanting: {selectedGoddess.mantra}
                    </p>
                    <div className="flex justify-center gap-1 mt-3">
                      {Array.from({ length: 108 }).slice(0, 12).map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{ opacity: [0.2, 1, 0.2] }}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
                          className="w-1 h-1 rounded-full"
                          style={{ backgroundColor: selectedGoddess.color }}
                        />
                      ))}
                      <span className="text-[10px] font-mono text-text-muted ml-2">108</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Yantra placeholder */}
              <div className="flex justify-center mt-6 opacity-20">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="55" fill="none" stroke={selectedGoddess.color} strokeWidth="0.5" />
                  <circle cx="60" cy="60" r="40" fill="none" stroke={selectedGoddess.color} strokeWidth="0.5" />
                  <circle cx="60" cy="60" r="25" fill="none" stroke={selectedGoddess.color} strokeWidth="0.5" />
                  <polygon points="60,5 108,95 12,95" fill="none" stroke={selectedGoddess.color} strokeWidth="0.5" />
                  <polygon points="60,115 12,25 108,25" fill="none" stroke={selectedGoddess.color} strokeWidth="0.5" />
                </svg>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            {/* Goddess selector */}
            <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
              <h3 className="text-sm font-mono text-gold mb-3 flex items-center gap-2"><Sparkles size={14} />Goddess</h3>
              <div className="grid grid-cols-2 gap-1 max-h-[200px] overflow-y-auto">
                {mahavidyas.map((g) => (
                  <button key={g.id} onClick={() => setSelectedGoddess(g)}
                    className={`p-1.5 rounded text-xs font-mono transition-all ${
                      selectedGoddess.id === g.id ? 'text-white border' : 'text-text-muted hover:text-text-secondary border border-transparent'
                    }`}
                    style={selectedGoddess.id === g.id ? { backgroundColor: g.color + '30', borderColor: g.color + '60', color: g.color } : {}}>
                    {g.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Candle controls */}
            <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
              <h3 className="text-sm font-mono text-gold mb-3 flex items-center gap-2"><Flame size={14} />Candles</h3>
              <div className="flex gap-2">
                {[1, 3, 5, 7, 9].map((n) => (
                  <button key={n} onClick={() => setCandleCount(n)}
                    className={`flex-1 p-2 rounded-lg text-xs font-mono transition-all ${
                      candleCount === n ? 'bg-emerald/20 text-emerald border border-emerald/30' : 'bg-mystic-void text-text-muted border border-mystic-border'
                    }`}>
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Meditation */}
            <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
              <h3 className="text-sm font-mono text-gold mb-3 flex items-center gap-2"><Brain size={14} />Meditation</h3>
              <button onClick={toggleMeditation}
                className={`w-full p-3 rounded-xl text-sm font-mono transition-all border ${
                  isMeditating ? 'bg-crimson/20 text-crimson border-crimson/30' : 'bg-emerald/20 text-emerald border-emerald/30'
                }`}>
                {isMeditating ? 'End Meditation' : 'Begin Meditation'}
              </button>
              <div className="mt-3 text-xs font-mono text-text-muted text-center">
                {selectedGoddess.mantra}
              </div>
            </div>

            {/* Mantra */}
            <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
              <h3 className="text-sm font-mono text-gold mb-3 flex items-center gap-2"><Music size={14} />Mantra</h3>
              <div className="text-xs font-mono" style={{ color: selectedGoddess.color }}>{selectedGoddess.bija}</div>
              <div className="text-xs text-text-secondary mt-1">{selectedGoddess.mantra}</div>
            </div>

            {/* Streak */}
            <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
              <h3 className="text-sm font-mono text-gold mb-3 flex items-center gap-2"><Bell size={14} />Devotion</h3>
              <div className="text-center">
                <div className="text-3xl font-bold" style={{ color: selectedGoddess.color }}>{devotionStreak}</div>
                <div className="text-xs font-mono text-text-muted">day streak</div>
              </div>
              <div className="flex justify-center gap-1 mt-2">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div key={i} className={`w-6 h-1 rounded-full ${i < devotionStreak % 10 ? 'bg-emerald' : 'bg-mystic-border'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
