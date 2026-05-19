'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import { mahavidyas } from '@/data/mahavidyas';

export default function OracleCardSpread() {
  const [drawnCards, setDrawnCards] = useState<typeof mahavidyas>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [spreadType, setSpreadType] = useState<'single' | 'three' | 'five'>('single');

  const drawCards = () => {
    setIsDrawing(true);
    const count = spreadType === 'single' ? 1 : spreadType === 'three' ? 3 : 5;
    const shuffled = [...mahavidyas].sort(() => Math.random() - 0.5);
    const drawn = shuffled.slice(0, count);
    setTimeout(() => {
      setDrawnCards(drawn);
      setIsDrawing(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Spread Selector */}
      <div className="flex items-center gap-3">
        <Sparkles size={16} className="text-emerald" />
        {(['single', 'three', 'five'] as const).map((type) => (
          <button
            key={type}
            onClick={() => { setSpreadType(type); setDrawnCards([]); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              spreadType === type
                ? 'bg-emerald/20 text-emerald border border-emerald/30'
                : 'text-text-muted border border-transparent hover:text-text-secondary'
            }`}
          >
            {type === 'single' ? 'Single Card' : type === 'three' ? 'Three Card' : 'Five Card Spread'}
          </button>
        ))}
        <button
          onClick={drawCards}
          disabled={isDrawing}
          className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald/20 border border-emerald/30 text-emerald hover:bg-emerald/30 disabled:opacity-30 transition-all text-sm font-mono"
        >
          {isDrawing ? <RotateCcw size={14} className="animate-spin" /> : <Sparkles size={14} />}
          {isDrawing ? 'Drawing...' : 'Draw Cards'}
        </button>
      </div>

      {/* Cards Display */}
      <div className={`grid gap-4 ${spreadType === 'single' ? 'grid-cols-1 max-w-md mx-auto' : spreadType === 'three' ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-3 md:grid-cols-5'}`}>
        <AnimatePresence>
          {drawnCards.map((g, i) => (
            <motion.div
              key={g.id + i}
              initial={{ opacity: 0, rotateY: 180, scale: 0.5 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="p-5 rounded-xl bg-mystic-card border-2 text-center"
              style={{ borderColor: g.color + '40' }}
            >
              <div className="text-3xl mb-2" style={{ fontFamily: 'serif', color: g.color }}>{g.nameSanskrit}</div>
              <h3 className="text-lg font-bold text-text-primary">{g.name}</h3>
              <div className="text-xs font-mono mt-1" style={{ color: g.color }}>{g.oraclePersonality}</div>
              <div className="h-px bg-mystic-border my-3" />
              <p className="text-xs text-text-secondary italic leading-relaxed">
                &ldquo;{g.oracleVoice[Math.floor(Math.random() * g.oracleVoice.length)]}&rdquo;
              </p>
              <div className="mt-3 flex justify-center gap-2 text-xs font-mono text-text-muted">
                <span>{g.element}</span>
                <span>·</span>
                <span>Bīja {g.bija}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {drawnCards.length === 0 && !isDrawing && (
        <div className="text-center py-12 text-text-muted">
          <p className="font-mono text-sm">Choose a spread and draw cards to receive Mahavidya guidance.</p>
        </div>
      )}
    </div>
  );
}
