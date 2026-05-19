'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FileSearch, Hash, Tags, Repeat, BarChart3, Sigma } from 'lucide-react';
import { sacredTexts } from '@/data/texts';

export default function TextExplorerPage() {
  const [selectedTextId, setSelectedTextId] = useState(sacredTexts[0].id);
  const text = sacredTexts.find((t) => t.id === selectedTextId) || sacredTexts[0];

  const wordFrequency = useMemo(() => {
    const words = text.passages.flatMap((p) =>
      p.text.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(Boolean)
    );
    const freq: Record<string, number> = {};
    words.forEach((w) => {
      if (w.length > 3) freq[w] = (freq[w] || 0) + 1;
    });
    return Object.entries(freq)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 30);
  }, [text]);

  const allTags = useMemo(() => {
    return sacredTexts.flatMap((t) => t.tags);
  }, []);

  const tagFrequency = useMemo(() => {
    const freq: Record<string, number> = {};
    allTags.forEach((t) => { freq[t] = (freq[t] || 0) + 1; });
    return Object.entries(freq).sort(([, a], [, b]) => b - a);
  }, [allTags]);

  const symbolMentions = useMemo(() => {
    const symbols = ['speech', 'goddess', 'dark', 'void', 'wisdom', 'sound', 'power', 'knowledge', 'supreme', 'energy'];
    const results: { symbol: string; count: number }[] = [];
    const allText = text.passages.map((p) => p.text.toLowerCase()).join(' ');
    symbols.forEach((sym) => {
      const regex = new RegExp(sym, 'gi');
      const matches = allText.match(regex);
      results.push({ symbol: sym, count: matches ? matches.length : 0 });
    });
    return results.sort((a, b) => b.count - a.count);
  }, [text]);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gold flex items-center gap-3" style={{ fontFamily: 'serif' }}>
            <FileSearch className="text-emerald" size={28} />
            Text Explorer
          </h1>
          <p className="text-text-secondary text-sm font-mono mt-1">
            Analyze hidden patterns, symbols, motifs, and archetypes
          </p>
        </div>

        {/* Text Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {sacredTexts.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTextId(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedTextId === t.id
                  ? 'bg-emerald/20 text-emerald border border-emerald/30'
                  : 'bg-mystic-card text-text-muted border border-mystic-border hover:text-text-secondary'
              }`}
            >
              {t.title}
            </button>
          ))}
        </div>

        {/* Analysis Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Word Frequency */}
          <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
            <h3 className="text-sm font-mono text-emerald mb-3 flex items-center gap-2">
              <BarChart3 size={14} />
              Word Frequency — {text.title}
            </h3>
            <div className="space-y-1 max-h-[300px] overflow-y-auto">
              {wordFrequency.map(([word, count], i) => (
                <div key={word} className="flex items-center gap-2 text-xs">
                  <span className="text-text-muted w-6 text-right">{i + 1}.</span>
                  <span className="text-text-primary flex-1">{word}</span>
                  <div className="flex-1 h-4 bg-mystic-void rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald/40 rounded-full"
                      style={{ width: `${(count / wordFrequency[0][1]) * 100}%` }}
                    />
                  </div>
                  <span className="text-text-muted w-8 text-right">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Symbol Analysis */}
          <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border">
            <h3 className="text-sm font-mono text-gold mb-3 flex items-center gap-2">
              <Sigma size={14} />
              Symbol Frequency — {text.title}
            </h3>
            <div className="space-y-2">
              {symbolMentions.map((s) => (
                <div key={s.symbol} className="flex items-center gap-3 text-sm">
                  <span className="text-text-primary capitalize w-24">{s.symbol}</span>
                  <div className="flex-1 h-5 bg-mystic-void rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${s.count > 0 ? 'bg-gold/40' : 'bg-mystic-border'}`}
                      style={{ width: `${Math.min((s.count / Math.max(...symbolMentions.map((x) => x.count))) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-text-muted w-6 text-right font-mono">{s.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tag Distribution (all texts) */}
          <div className="p-4 rounded-xl bg-mystic-card border border-mystic-border md:col-span-2">
            <h3 className="text-sm font-mono text-crimson mb-3 flex items-center gap-2">
              <Tags size={14} />
              Tag Distribution Across Library
            </h3>
            <div className="flex flex-wrap gap-2">
              {tagFrequency.map(([tag, count]) => (
                <div
                  key={tag}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-mystic-void border border-mystic-border text-text-secondary flex items-center gap-2"
                >
                  {tag}
                  <span className="text-emerald font-bold">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
