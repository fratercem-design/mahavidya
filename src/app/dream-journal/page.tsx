'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, BookMarked, Sun, Star, Cloud, Sparkles, Trash2 } from 'lucide-react';

interface DreamEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  symbols: string[];
  archetypes: string[];
  lucidity: number;
}

export default function DreamJournalPage() {
  const [entries, setEntries] = useState<DreamEntry[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [symbols, setSymbols] = useState('');
  const [showForm, setShowForm] = useState(false);

  const addEntry = () => {
    if (!title.trim() || !content.trim()) return;
    const newEntry: DreamEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      title: title.trim(),
      content: content.trim(),
      symbols: symbols.split(',').map((s) => s.trim()).filter(Boolean),
      archetypes: [],
      lucidity: Math.floor(Math.random() * 5) + 1,
    };
    setEntries([newEntry, ...entries]);
    setTitle('');
    setContent('');
    setSymbols('');
    setShowForm(false);
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-5xl mx-auto"
      >
        <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gold flex items-center gap-3" style={{ fontFamily: 'serif' }}>
              <Moon className="text-emerald" size={28} />
              Dream Journal
            </h1>
            <p className="text-text-secondary text-sm font-mono mt-1">
              Log dreams, track synchronicities, receive archetypal analysis
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald/20 border border-emerald/30 text-emerald hover:bg-emerald/30 transition-all text-sm font-mono"
          >
            <Star size={14} />
            {showForm ? 'Cancel' : 'New Dream'}
          </button>
        </div>

        {/* Entry Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border space-y-3">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Dream title..."
                  className="w-full bg-mystic-void border border-mystic-border rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-emerald/50"
                />
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Describe your dream in detail..."
                  rows={5}
                  className="w-full bg-mystic-void border border-mystic-border rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-emerald/50 resize-none"
                />
                <input
                  type="text"
                  value={symbols}
                  onChange={(e) => setSymbols(e.target.value)}
                  placeholder="Symbols (comma separated): crow, water, temple, speech..."
                  className="w-full bg-mystic-void border border-mystic-border rounded-lg px-4 py-2.5 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-emerald/50"
                />
                <button
                  onClick={addEntry}
                  className="px-4 py-2 rounded-xl bg-emerald/20 border border-emerald/30 text-emerald hover:bg-emerald/30 transition-all text-sm font-mono"
                >
                  Record Dream
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dream Entries */}
        {entries.length === 0 && !showForm && (
          <div className="text-center py-20 text-text-muted">
            <Moon size={48} className="mx-auto mb-4 opacity-30" />
            <p className="font-mono text-sm">No dreams recorded yet.</p>
            <p className="font-mono text-xs mt-2 italic">"The dream is the temple of the night goddess."</p>
          </div>
        )}

        <div className="space-y-3">
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-mystic-card border border-mystic-border group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-xs font-mono text-text-muted mb-1">
                    <Sun size={10} />
                    {entry.date}
                    <span className="flex items-center gap-1 ml-2">
                      <Sparkles size={10} />
                      Lucidity: {'★'.repeat(entry.lucidity)}{'☆'.repeat(5 - entry.lucidity)}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-text-primary">{entry.title}</h3>
                  <p className="text-sm text-text-secondary mt-1 leading-relaxed whitespace-pre-wrap">{entry.content}</p>
                  {entry.symbols.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {entry.symbols.map((sym) => (
                        <span key={sym} className="px-2 py-0.5 rounded text-xs font-mono bg-mystic-void text-emerald border border-emerald/20">
                          {sym}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => deleteEntry(entry.id)}
                  className="p-2 rounded-lg text-text-muted hover:text-crimson hover:bg-crimson/10 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
