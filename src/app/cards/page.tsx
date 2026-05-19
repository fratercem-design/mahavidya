'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Search, Filter, BookMarked, Star, Lock, Unlock } from 'lucide-react';
import { allCards, rarityTiers, rarityColors, type Rarity } from '@/data/cards';
import { mahavidyas } from '@/data/mahavidyas';

export default function CardsPage() {
  const [filterRarity, setFilterRarity] = useState<Rarity | 'All'>('All');
  const [filterGoddess, setFilterGoddess] = useState('All');
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [showOwned, setShowOwned] = useState(false);

  const filtered = useMemo(() => {
    return allCards.filter((card) => {
      if (filterRarity !== 'All' && card.rarity !== filterRarity) return false;
      if (filterGoddess !== 'All' && card.goddess !== filterGoddess) return false;
      if (showOwned && !card.owned) return false;
      return true;
    });
  }, [filterRarity, filterGoddess, showOwned]);

  const ownedCount = allCards.filter((c) => c.owned).length;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gold flex items-center gap-3" style={{ fontFamily: 'serif' }}>
            <Sparkles className="text-emerald" size={28} />
            Mahavidya Cards
          </h1>
          <p className="text-text-secondary text-sm font-mono mt-1">
            Collect sacred cards · {ownedCount}/{allCards.length} owned
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6 items-center">
          <div className="flex gap-1 flex-wrap">
            <button onClick={() => setFilterRarity('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${filterRarity === 'All' ? 'bg-emerald/20 text-emerald border border-emerald/30' : 'text-text-muted border border-transparent'}`}>
              All
            </button>
            {rarityTiers.map((r) => (
              <button key={r} onClick={() => setFilterRarity(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${filterRarity === r ? 'bg-emerald/20 text-emerald border border-emerald/30' : 'text-text-muted border border-transparent'}`}
                style={filterRarity === r ? { borderColor: rarityColors[r] + '60' } : {}}>
                {r}
              </button>
            ))}
          </div>
          <div className="h-6 w-px bg-mystic-border" />
          <select value={filterGoddess} onChange={(e) => setFilterGoddess(e.target.value)}
            className="bg-mystic-card border border-mystic-border rounded-lg px-3 py-1.5 text-xs font-mono text-text-secondary focus:outline-none focus:border-emerald/50">
            <option value="All">All Goddesses</option>
            {mahavidyas.map((g) => <option key={g.id} value={g.name}>{g.name}</option>)}
          </select>
          <button onClick={() => setShowOwned(!showOwned)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${showOwned ? 'bg-emerald/20 text-emerald border border-emerald/30' : 'text-text-muted border border-transparent'}`}>
            {showOwned ? <Unlock size={12} /> : <Lock size={12} />}
            Owned Only
          </button>
          <div className="text-xs font-mono text-text-muted ml-auto">{filtered.length} cards</div>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          <AnimatePresence>
            {filtered.map((card) => {
              const goddess = mahavidyas.find((g) => g.name === card.goddess);
              const isSelected = selectedCard === card.id;
              return (
                <motion.div
                  key={card.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setSelectedCard(isSelected ? null : card.id)}
                  className={`relative p-4 rounded-xl cursor-pointer transition-all duration-300 ${
                    isSelected ? 'scale-105' : 'hover:scale-105'
                  } ${card.owned ? 'bg-mystic-card border' : 'bg-mystic-void border border-mystic-border opacity-60'}`}
                  style={{ borderColor: isSelected ? rarityColors[card.rarity] + '60' : card.color + '30', boxShadow: isSelected ? `0 0 15px ${rarityColors[card.rarity]}40` : 'none' }}
                >
                  {/* Rarity indicator */}
                  <div className="absolute top-2 right-2 w-2 h-2 rounded-full" style={{ backgroundColor: rarityColors[card.rarity] }} />

                  {/* Card content */}
                  <div className="text-center">
                    <div className="text-2xl mb-1" style={{ fontFamily: 'serif', color: card.color }}>
                      {goddess?.nameSanskrit || 'ॐ'}
                    </div>
                    <div className="text-xs font-semibold text-text-primary truncate">{card.name}</div>
                    <div className="text-[10px] font-mono text-text-muted mt-1">{card.type}</div>
                    <div className="text-[10px] font-mono mt-1 px-2 py-0.5 rounded-full inline-block" style={{ backgroundColor: rarityColors[card.rarity] + '20', color: rarityColors[card.rarity] }}>
                      {card.rarity}
                    </div>
                    {card.owned && (
                      <div className="mt-1 text-emerald">
                        <Unlock size={10} className="inline" />
                      </div>
                    )}
                  </div>

                  {/* Expanded info */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-3 border-t border-mystic-border overflow-hidden"
                      >
                        <p className="text-xs text-text-secondary leading-relaxed">{card.description}</p>
                        <p className="text-[10px] text-text-muted mt-2 italic">{card.lore}</p>
                        <div className="mt-2 text-[10px] font-mono" style={{ color: rarityColors[card.rarity] }}>
                          Power: {card.power}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
