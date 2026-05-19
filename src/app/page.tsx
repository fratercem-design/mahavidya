'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, BookOpen, Share2, Wand2, FileSearch, Moon, Church, ArrowRight, BookMarked, Flame } from 'lucide-react';
import { mahavidyas } from '@/data/mahavidyas';

const features = [
  { href: '/mahavidyas', icon: BookOpen, title: 'The Ten Mahavidyas', desc: 'Explore all ten wisdom goddesses — Kali, Tara, Tripura Sundari, Bhuvaneshwari, Bhairavi, Chinnamasta, Dhumavati, Bagalamukhi, Matangi, Kamala.', color: 'text-gold', glow: 'shadow-gold/20' },
  { href: '/oracle', icon: Sparkles, title: 'Oracle', desc: 'Consult any of the ten Mahavidyas. Each goddess responds with her unique voice, personality, and wisdom.', color: 'text-emerald', glow: 'shadow-emerald/20' },
  { href: '/cards', icon: BookMarked, title: 'Sacred Cards', desc: 'Collect mystical cards across rarity tiers — from Common to Transcendent. Unlock teachings and rituals.', color: 'text-gold', glow: 'shadow-gold/20' },
  { href: '/altar', icon: Flame, title: 'Digital Altar', desc: 'Create your personal shrine. Light candles, chant mantras, meditate, and track your devotion streak.', color: 'text-crimson', glow: 'shadow-crimson/20' },
  { href: '/library', icon: BookOpen, title: 'Sacred Library', desc: 'Searchable archives of Tantric, Vedic, and comparative esoteric texts with multi-layer commentary.', color: 'text-emerald', glow: 'shadow-emerald/20' },
  { href: '/symbol-graph', icon: Share2, title: 'Symbol Graph', desc: 'Explore the living web of symbolic relationships — gods, mantras, planets, archetypes.', color: 'text-gold', glow: 'shadow-gold/20' },
  { href: '/ritual-builder', icon: Wand2, title: 'Ritual Builder', desc: 'Compose rituals with intention, planetary timing, mantra recommendations, and lunar phases.', color: 'text-crimson', glow: 'shadow-crimson/20' },
  { href: '/text-explorer', icon: FileSearch, title: 'Text Explorer', desc: 'Analyze hidden patterns, repeated symbols, motifs, and archetypes across sacred literature.', color: 'text-gold', glow: 'shadow-gold/20' },
  { href: '/dream-journal', icon: Moon, title: 'Dream Journal', desc: 'Log dreams, track synchronicities, receive archetypal analysis of your nocturnal symbolism.', color: 'text-text-secondary', glow: 'shadow-purple-500/20' },
  { href: '/temple', icon: Church, title: 'Temple Mode', desc: 'Enter the immersive ritual environment — ambient sound, animated candles, sacred geometry.', color: 'text-crimson', glow: 'shadow-crimson/20' },
];

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-24 pb-12 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/5 via-transparent to-transparent" />
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative z-10">
          <h1 className="text-7xl md:text-9xl font-bold text-gold mb-4 tracking-wider" style={{ fontFamily: 'serif', textShadow: '0 0 60px rgba(255,215,0,0.3)' }}>
            महाविद्या
          </h1>
          <p className="text-lg md:text-xl text-text-secondary font-mono mb-2">
            The Ten Cosmic Wisdom Goddesses
          </p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="text-sm text-text-muted font-mono max-w-2xl mx-auto">
            A living digital temple · Sacred knowledge engine · Interactive oracle · Ritual sanctuary
          </motion.p>
        </motion.div>

        {/* Goddess name marquee */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 px-4">
          {mahavidyas.map((g, i) => (
            <motion.span
              key={g.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.08 }}
              className="px-3 py-1 rounded-full text-xs font-mono border"
              style={{ borderColor: g.color + '40', color: g.color }}
            >
              {g.name}
            </motion.span>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4 text-text-muted">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-emerald/50" />
          <span className="font-mono text-xs">ॐ</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-emerald/50" />
        </div>
      </section>

      {/* Feature Grid */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <motion.div key={f.href} variants={item}>
                <Link href={f.href}>
                  <div className={`group relative p-5 rounded-xl bg-mystic-card border border-mystic-border hover:border-emerald/30 transition-all duration-500 hover:shadow-xl ${f.glow}`}>
                    <div className="flex items-start gap-3">
                      <div className={`p-2.5 rounded-lg bg-mystic-void ${f.color}`}><Icon size={18} /></div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-text-primary group-hover:text-emerald transition-colors flex items-center gap-2 text-sm">
                          {f.title}
                          <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h3>
                        <p className="text-xs text-text-secondary mt-1 leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-mystic-border py-8 px-4 text-center">
        <p className="text-text-muted text-sm italic font-mono">
          &ldquo;Ten gates to liberation, ten forms of the one truth.&rdquo;
        </p>
        <p className="text-text-muted text-xs mt-2 font-mono">
          — Mahavidya Upanishad
        </p>
      </footer>
    </div>
  );
}
