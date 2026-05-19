'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, MessageCircle, ScrollText, Eye, History, Cog, Brain } from 'lucide-react';
import type { SacredText } from '@/data/texts';

const commentaryLayers = [
  { key: 'literal', label: 'Literal', icon: BookOpen, color: 'text-blue-400' },
  { key: 'scholarly', label: 'Scholarly', icon: ScrollText, color: 'text-amber-400' },
  { key: 'occult', label: 'Occult', icon: Eye, color: 'text-emerald' },
  { key: 'symbolic', label: 'Symbolic', icon: Cog, color: 'text-gold' },
  { key: 'ritual', label: 'Ritual', icon: MessageCircle, color: 'text-crimson' },
  { key: 'psychological', label: 'Psychological', icon: Brain, color: 'text-purple-400' },
] as const;

type CommentaryLayer = typeof commentaryLayers[number]['key'];

export default function SacredText({ text }: { text: SacredText }) {
  const [selectedPassage, setSelectedPassage] = useState(text.passages[0]?.id || null);
  const [activeLayers, setActiveLayers] = useState<CommentaryLayer[]>(['literal']);

  const toggleLayer = (layer: CommentaryLayer) => {
    setActiveLayers((prev) =>
      prev.includes(layer) ? prev.filter((l) => l !== layer) : [...prev, layer]
    );
  };

  const passage = text.passages.find((p) => p.id === selectedPassage);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
      {/* Passage List */}
      <div className="lg:col-span-1 space-y-2 overflow-y-auto max-h-[60vh] lg:max-h-[80vh] pr-2">
        {text.passages.map((p) => (
          <button
            key={p.id}
            onClick={() => setSelectedPassage(p.id)}
            className={`w-full text-left p-3 rounded-lg text-sm transition-all ${
              selectedPassage === p.id
                ? 'bg-emerald/10 border border-emerald/30 text-emerald'
                : 'bg-mystic-card border border-mystic-border text-text-secondary hover:border-text-muted'
            }`}
          >
            <div className="font-mono text-xs mb-1">
              {p.chapter && `Ch. ${p.chapter}`}{p.verse && ` · v. ${p.verse}`}
            </div>
            <div className="line-clamp-3 leading-relaxed">{p.text.slice(0, 120)}...</div>
          </button>
        ))}
      </div>

      {/* Passage Detail */}
      <div className="lg:col-span-2">
        {passage ? (
          <motion.div
            key={passage.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {/* Text */}
            <div className="p-6 rounded-xl bg-mystic-card border border-mystic-border">
              <div className="text-xs font-mono text-text-muted mb-2">
                {text.title} · {passage.chapter && `Chapter ${passage.chapter}`}{passage.verse && ` · Verse ${passage.verse}`}
              </div>
              <p className="text-text-primary leading-relaxed text-lg italic">
                "{passage.text}"
              </p>
            </div>

            {/* Commentary Toggle */}
            <div className="flex flex-wrap gap-2">
              {commentaryLayers.map((layer) => {
                const isActive = activeLayers.includes(layer.key);
                const Icon = layer.icon;
                return (
                  <button
                    key={layer.key}
                    onClick={() => toggleLayer(layer.key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      isActive
                        ? `${layer.color} bg-current/10 border border-current/30`
                        : 'text-text-muted border border-transparent hover:text-text-secondary'
                    }`}
                  >
                    <Icon size={12} />
                    {layer.label}
                  </button>
                );
              })}
            </div>

            {/* Commentary Content */}
            <AnimatePresence>
              {passage.commentary && (
                <div className="space-y-2">
                  {commentaryLayers.map((layer) => {
                    if (!activeLayers.includes(layer.key)) return null;
                    const content = passage.commentary?.[layer.key];
                    if (!content) return null;
                    const Icon = layer.icon;
                    return (
                      <motion.div
                        key={layer.key}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className={`p-4 rounded-xl border ${layer.color.replace('text-', 'border-').replace('emerald', 'emerald/30')} bg-mystic-void`}
                      >
                        <div className={`flex items-center gap-2 text-xs font-mono mb-2 ${layer.color}`}>
                          <Icon size={12} />
                          {layer.label}
                        </div>
                        <p className="text-sm text-text-secondary leading-relaxed">{content}</p>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </AnimatePresence>

            {!passage.commentary && (
              <p className="text-text-muted text-sm italic">No commentary available for this passage.</p>
            )}
          </motion.div>
        ) : (
          <div className="h-full flex items-center justify-center text-text-muted">
            Select a passage to begin
          </div>
        )}
      </div>
    </div>
  );
}
