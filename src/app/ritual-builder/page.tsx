'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wand2, Sun, Moon, Star, Sparkles, Clock, Flame, Droplets, Wind } from 'lucide-react';
import { mantras } from '@/data/mantras';

const intentions = [
  { id: 'wisdom', label: 'Wisdom & Knowledge', icon: Star, color: 'text-gold' },
  { id: 'speech', label: 'Eloquence & Speech', icon: Sparkles, color: 'text-emerald' },
  { id: 'protection', label: 'Protection', icon: Shield, color: 'text-blue-400' },
  { id: 'transformation', label: 'Transformation', icon: Flame, color: 'text-crimson' },
  { id: 'creativity', label: 'Creativity', icon: Droplets, color: 'text-purple-400' },
  { id: 'shadow-work', label: 'Shadow Work', icon: Moon, color: 'text-text-secondary' },
];

const phases = [
  { id: 'new', label: 'New Moon', icon: Moon },
  { id: 'waxing', label: 'Waxing', icon: Moon },
  { id: 'full', label: 'Full Moon', icon: Star },
  { id: 'waning', label: 'Waning', icon: Moon },
];

const elements = ['Fire', 'Water', 'Earth', 'Air', 'Akasha'];
const colors = ['Emerald', 'Gold', 'Crimson', 'Obsidian', 'White', 'Indigo'];
const incense = ['Sandalwood', 'Frankincense', 'Lotus', 'Nag Champa', 'Cedar', 'Benzoin'];

function Shield(props: any) { return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>; }

export default function RitualBuilderPage() {
  const [intention, setIntention] = useState(intentions[0].id);
  const [phase, setPhase] = useState(phases[0].id);
  const [element, setElement] = useState(elements[0]);
  const [color, setColor] = useState(colors[0]);
  const [inc, setInc] = useState(incense[0]);
  const [journal, setJournal] = useState('');

  const recommendedMantras = mantras.filter((m) => {
    if (intention === 'wisdom') return m.deity === 'Saraswati' || m.deity === 'Matangi';
    if (intention === 'speech') return m.deity === 'Matangi' || m.purpose.toLowerCase().includes('speech');
    if (intention === 'transformation') return m.id.includes('bija') || m.id.includes('kavach');
    return true;
  });

  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gold flex items-center gap-3" style={{ fontFamily: 'serif' }}>
            <Wand2 className="text-emerald" size={28} />
            Ritual Builder
          </h1>
          <p className="text-text-secondary text-sm font-mono mt-1">
            Compose rituals with intention, planetary timing, and symbolic correspondences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Configuration Panel */}
          <div className="lg:col-span-2 space-y-4">
            {/* Intention */}
            <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
              <h3 className="text-sm font-mono text-emerald mb-3">Intention</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {intentions.map((int) => {
                  const isActive = intention === int.id;
                  const Icon = int.icon;
                  return (
                    <button
                      key={int.id}
                      onClick={() => setIntention(int.id)}
                      className={`flex items-center gap-2 p-3 rounded-lg text-xs font-mono transition-all ${
                        isActive
                          ? 'bg-emerald/20 border border-emerald/30 text-emerald'
                          : 'bg-mystic-void border border-mystic-border text-text-secondary hover:border-text-muted'
                      }`}
                    >
                      <Icon size={14} className={int.color} />
                      {int.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Planetary + Lunar */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
                <h3 className="text-sm font-mono text-gold mb-3 flex items-center gap-2">
                  <Moon size={14} />
                  Lunar Phase
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {phases.map((p) => {
                    const isActive = phase === p.id;
                    const Icon = p.icon;
                    return (
                      <button
                        key={p.id}
                        onClick={() => setPhase(p.id)}
                        className={`flex items-center gap-2 p-2 rounded-lg text-xs font-mono transition-all ${
                          isActive
                            ? 'bg-gold/20 border border-gold/30 text-gold'
                            : 'bg-mystic-void border border-mystic-border text-text-secondary'
                        }`}
                      >
                        <Icon size={12} />
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
                <h3 className="text-sm font-mono text-crimson mb-3 flex items-center gap-2">
                  <Wind size={14} />
                  Element
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {elements.map((e) => (
                    <button
                      key={e}
                      onClick={() => setElement(e)}
                      className={`p-2 rounded-lg text-xs font-mono transition-all ${
                        element === e
                          ? 'bg-crimson/20 border border-crimson/30 text-crimson'
                          : 'bg-mystic-void border border-mystic-border text-text-secondary'
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Colors + Incense */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
                <h3 className="text-sm font-mono text-gold mb-3 flex items-center gap-2">
                  <Sparkles size={14} />
                  Colors
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`p-2 rounded-lg text-xs font-mono transition-all ${
                        color === c
                          ? 'bg-gold/20 border border-gold/30 text-gold'
                          : 'bg-mystic-void border border-mystic-border text-text-secondary'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
                <h3 className="text-sm font-mono text-emerald mb-3 flex items-center gap-2">
                  <Flame size={14} />
                  Incense
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {incense.map((i) => (
                    <button
                      key={i}
                      onClick={() => setInc(i)}
                      className={`p-2 rounded-lg text-xs font-mono transition-all ${
                        inc === i
                          ? 'bg-emerald/20 border border-emerald/30 text-emerald'
                          : 'bg-mystic-void border border-mystic-border text-text-secondary'
                      }`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Recommendations + Journal */}
          <div className="space-y-4">
            {/* Recommended Mantras */}
            <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
              <h3 className="text-sm font-mono text-gold mb-3 flex items-center gap-2">
                <Sparkles size={14} />
                Recommended Mantras
              </h3>
              <div className="space-y-2">
                {recommendedMantras.slice(0, 4).map((m) => (
                  <div key={m.id} className="p-3 rounded-lg bg-mystic-void border border-mystic-border">
                    <div className="text-xs text-emerald font-mono mb-1">{m.transliteration}</div>
                    <div className="text-xs text-text-muted">{m.purpose}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ritual Journal */}
            <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
              <h3 className="text-sm font-mono text-crimson mb-3 flex items-center gap-2">
                <Clock size={14} />
                Ritual Notes
              </h3>
              <textarea
                value={journal}
                onChange={(e) => setJournal(e.target.value)}
                placeholder="Record your ritual intentions, observations, and experiences..."
                className="w-full h-[150px] bg-mystic-void border border-mystic-border rounded-lg p-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-emerald/50 resize-none"
              />
            </div>

            {/* Summary */}
            <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
              <h3 className="text-sm font-mono text-emerald mb-2">Ritual Summary</h3>
              <div className="text-xs font-mono text-text-secondary space-y-1">
                <p>Intention: <span className="text-text-primary">{intentions.find((i) => i.id === intention)?.label}</span></p>
                <p>Lunar Phase: <span className="text-text-primary">{phases.find((p) => p.id === phase)?.label}</span></p>
                <p>Element: <span className="text-text-primary">{element}</span></p>
                <p>Color: <span className="text-text-primary">{color}</span></p>
                <p>Incense: <span className="text-text-primary">{inc}</span></p>
                <p>Mantras: <span className="text-text-primary">{recommendedMantras.length} available</span></p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
