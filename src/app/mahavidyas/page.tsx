'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, Book, ArrowRight, Sparkles, Moon, Star } from 'lucide-react';
import { mahavidyas } from '@/data/mahavidyas';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function MahavidyasPage() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search) return mahavidyas;
    const s = search.toLowerCase();
    return mahavidyas.filter((m) =>
      m.name.toLowerCase().includes(s) ||
      m.nameSanskrit.includes(s) ||
      m.epithets.some((e) => e.toLowerCase().includes(s)) ||
      m.description.toLowerCase().includes(s) ||
      m.element.toLowerCase().includes(s)
    );
  }, [search]);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gold flex items-center gap-3" style={{ fontFamily: 'serif' }}>
            <Sparkles className="text-emerald" size={32} />
            The Ten Mahavidyas
          </h1>
          <p className="text-text-secondary text-sm font-mono mt-2">
            Ten forms of the Goddess · Ten gates to liberation · Ten cosmic wisdom traditions
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-8 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search goddesses, epithets, elements..."
            className="w-full bg-mystic-card border border-mystic-border rounded-xl pl-10 pr-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-emerald/50"
          />
        </div>

        {/* Grid */}
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((g) => (
            <motion.div key={g.id} variants={item}>
              <Link href={`/mahavidyas/${g.id}`} className="block group">
                <div className="relative p-6 rounded-xl bg-mystic-card border border-mystic-border hover:border-opacity-50 transition-all duration-500 overflow-hidden" style={{ borderColor: g.color + '40' }}>
                  {/* Color accent */}
                  <div className="absolute top-0 left-0 w-1.5 h-full rounded-l" style={{ backgroundColor: g.color }} />

                  <div className="flex items-start gap-4">
                    {/* Sanskrit */}
                    <div className="text-4xl font-bold shrink-0" style={{ fontFamily: 'serif', color: g.color, opacity: 0.6 }}>
                      {g.nameSanskrit}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h2 className="text-xl font-bold text-text-primary group-hover:text-emerald transition-colors">{g.name}</h2>
                        <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald" />
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {g.epithets.slice(0, 2).map((e) => (
                          <span key={e} className="px-2 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: g.color + '20', color: g.color }}>
                            {e}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm text-text-secondary mt-2 leading-relaxed line-clamp-2">{g.description}</p>
                      <div className="flex gap-3 mt-3 text-xs font-mono text-text-muted">
                        <span className="flex items-center gap-1">Element: {g.element}</span>
                        <span className="flex items-center gap-1">Bīja: {g.bija}</span>
                        <span className="flex items-center gap-1">
                          <Moon size={10} />
                          {g.correspondences.day}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
