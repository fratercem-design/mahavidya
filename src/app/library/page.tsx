'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, Filter } from 'lucide-react';
import { sacredTexts, traditions } from '@/data/texts';
import SacredText from '@/components/SacredText';

export default function LibraryPage() {
  const [selectedText, setSelectedText] = useState(sacredTexts[0].id);
  const [search, setSearch] = useState('');
  const [traditionFilter, setTraditionFilter] = useState('All');

  const filtered = useMemo(() => {
    return sacredTexts.filter((t) => {
      const matchSearch = !search || 
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
      const matchTradition = traditionFilter === 'All' || t.tradition === traditionFilter;
      return matchSearch && matchTradition;
    });
  }, [search, traditionFilter]);

  const activeText = sacredTexts.find((t) => t.id === selectedText);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gold flex items-center gap-3" style={{ fontFamily: 'serif' }}>
            <BookOpen className="text-emerald" size={28} />
            Sacred Text Library
          </h1>
          <p className="text-text-secondary text-sm font-mono mt-1">
            Searchable archives with multi-layer commentary
          </p>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search texts, tags, descriptions..."
              className="w-full bg-mystic-card border border-mystic-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-emerald/50"
            />
          </div>
          <div className="flex gap-1 overflow-x-auto">
            {traditions.map((t) => (
              <button
                key={t}
                onClick={() => setTraditionFilter(t)}
                className={`px-3 py-2 rounded-lg text-xs font-mono whitespace-nowrap transition-all ${
                  traditionFilter === t
                    ? 'bg-emerald/20 text-emerald border border-emerald/30'
                    : 'text-text-muted border border-transparent hover:text-text-secondary'
                }`}
              >
                <Filter size={12} className="inline mr-1" />
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Text Selector + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[70vh]">
          <div className="lg:col-span-1 space-y-2 overflow-y-auto pr-2">
            {filtered.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedText(t.id)}
                className={`w-full text-left p-3 rounded-lg text-sm transition-all ${
                  selectedText === t.id
                    ? 'bg-emerald/10 border border-emerald/30 text-emerald'
                    : 'bg-mystic-card border border-mystic-border text-text-secondary hover:border-text-muted'
                }`}
              >
                <div className="font-semibold">{t.title}</div>
                <div className="flex gap-2 mt-1">
                  <span className="text-xs bg-mystic-void px-2 py-0.5 rounded font-mono">{t.tradition}</span>
                  {t.century && <span className="text-xs text-text-muted font-mono">{t.century}</span>}
                </div>
                <p className="text-xs text-text-muted mt-1 line-clamp-2">{t.description}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 overflow-y-auto">
            {activeText ? (
              <SacredText text={activeText} />
            ) : (
              <div className="h-full flex items-center justify-center text-text-muted">
                No text selected
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
