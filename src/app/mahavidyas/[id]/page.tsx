'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Book, Moon, Sun, Shield, Sparkles, Star, Eye, Brain, Scroll, Music, MessageCircle } from 'lucide-react';
import { mahavidyas } from '@/data/mahavidyas';

export default function GoddessPage() {
  const params = useParams();
  const goddess = mahavidyas.find((m) => m.id === params.id);

  if (!goddess) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 text-text-muted" style={{ fontFamily: 'serif' }}>ॐ</div>
          <p className="text-text-muted font-mono">This goddess realm has not yet manifested.</p>
          <Link href="/mahavidyas" className="text-emerald hover:underline mt-4 block font-mono text-sm">
            ← Return to the Ten
          </Link>
        </div>
      </div>
    );
  }

  const sections = [
    { id: 'description', label: 'Description', icon: Book, color: goddess.color },
    { id: 'mythology', label: 'Mythology', icon: Star, color: goddess.color },
    { id: 'symbolism', label: 'Symbolism', icon: Eye, color: goddess.color },
    { id: 'iconography', label: 'Iconography', icon: Scroll, color: goddess.color },
    { id: 'ritual', label: 'Ritual', icon: Music, color: goddess.color },
    { id: 'psychological', label: 'Psychological', icon: Brain, color: goddess.color },
    { id: 'shadow-work', label: 'Shadow Work', icon: Shield, color: '#DC2626' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative pt-20 pb-16 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(ellipse at center, ${goddess.color}, transparent 70%)` }} />
        <div className="max-w-5xl mx-auto relative">
          <Link href="/mahavidyas" className="inline-flex items-center gap-1 text-text-muted hover:text-text-primary font-mono text-xs mb-6 transition-colors">
            <ArrowLeft size={12} />
            Back to the Ten
          </Link>
          <div className="flex items-start gap-6 flex-wrap">
            <div className="text-7xl font-bold" style={{ fontFamily: 'serif', color: goddess.color, textShadow: `0 0 40px ${goddess.color}40` }}>
              {goddess.nameSanskrit}
            </div>
            <div className="flex-1 min-w-[200px]">
              <h1 className="text-4xl font-bold text-text-primary">{goddess.name}</h1>
              <div className="flex flex-wrap gap-2 mt-3">
                {goddess.epithets.map((e) => (
                  <span key={e} className="px-3 py-1 rounded-lg text-xs font-mono" style={{ backgroundColor: goddess.color + '20', color: goddess.color }}>
                    {e}
                  </span>
                ))}
              </div>
              {/* Correspondences */}
              <div className="flex flex-wrap gap-4 mt-4 text-xs font-mono text-text-muted">
                <span>Element: <span style={{ color: goddess.color }}>{goddess.element}</span></span>
                <span>Bīja: <span style={{ color: goddess.color }}>{goddess.bija}</span></span>
                <span>Day: {goddess.correspondences.day}</span>
                <span>Planet: {goddess.correspondences.planet}</span>
                <span>Stone: {goddess.correspondences.stone}</span>
                <span>Flower: {goddess.correspondences.flower}</span>
                <span>Animal: {goddess.correspondences.animal}</span>
                <span>Direction: {goddess.correspondences.direction}</span>
                <span>Number: {goddess.correspondences.number}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="max-w-5xl mx-auto px-4 pb-20 space-y-4">
        {sections.map((section, idx) => {
          const content = goddess[section.id as keyof typeof goddess] as string;
          if (!content || content.length === 0) return null;
          const Icon = section.icon;
          return (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-xl bg-mystic-card border border-mystic-border"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg" style={{ backgroundColor: section.color + '20' }}>
                  <Icon size={16} style={{ color: section.color }} />
                </div>
                <h2 className="text-lg font-semibold text-text-primary">{section.label}</h2>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">{content}</p>
            </motion.div>
          );
        })}

        {/* Mantra */}
        <div className="p-6 rounded-xl bg-mystic-card border border-mystic-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: goddess.color + '20' }}>
              <Music size={16} style={{ color: goddess.color }} />
            </div>
            <h2 className="text-lg font-semibold text-text-primary">Mantra</h2>
          </div>
          <div className="text-lg font-mono" style={{ color: goddess.color }}>{goddess.mantra}</div>
        </div>

        {/* Oracle Voice */}
        <div className="p-6 rounded-xl bg-mystic-card border border-mystic-border" style={{ borderColor: goddess.color + '30' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: goddess.color + '20' }}>
              <Sparkles size={16} style={{ color: goddess.color }} />
            </div>
            <h2 className="text-lg font-semibold text-text-primary">Oracle Voice · {goddess.oraclePersonality}</h2>
          </div>
          <div className="space-y-2">
            {goddess.oracleVoice.map((voice, i) => (
              <p key={i} className="text-sm italic text-text-secondary leading-relaxed" style={{ borderLeft: `2px solid ${goddess.color}40` }}>  &ldquo;{voice}&rdquo;</p>
            ))}
          </div>
        </div>

        {/* Nav to next/prev */}
        <div className="flex justify-between pt-4">
          {(() => {
            const idx = mahavidyas.findIndex((m) => m.id === goddess.id);
            const prev = idx > 0 ? mahavidyas[idx - 1] : null;
            const next = idx < mahavidyas.length - 1 ? mahavidyas[idx + 1] : null;
            return (
              <>
                {prev ? (
                  <Link href={`/mahavidyas/${prev.id}`} className="flex items-center gap-2 text-text-muted hover:text-text-primary font-mono text-xs transition-colors">
                    <ArrowLeft size={12} />
                    {prev.name}
                  </Link>
                ) : <div />}
                {next ? (
                  <Link href={`/mahavidyas/${next.id}`} className="flex items-center gap-2 text-text-muted hover:text-text-primary font-mono text-xs transition-colors">
                    {next.name}
                    <ArrowLeft size={12} className="rotate-180" />
                  </Link>
                ) : <div />}
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
