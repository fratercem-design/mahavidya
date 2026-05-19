'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BookOpen, Share2, Wand2, FileSearch, Moon, Church, Menu, X, BookMarked, Flame } from 'lucide-react';
import { useState } from 'react';

const links = [
  { href: '/', label: 'Sanctum', icon: Sparkles },
  { href: '/mahavidyas', label: 'Mahavidyas', icon: BookOpen },
  { href: '/oracle', label: 'Oracle', icon: Sparkles },
  { href: '/cards', label: 'Cards', icon: BookMarked },
  { href: '/library', label: 'Library', icon: BookOpen },
  { href: '/altar', label: 'Altar', icon: Flame },
  { href: '/symbol-graph', label: 'Symbol Graph', icon: Share2 },
  { href: '/ritual-builder', label: 'Ritual Builder', icon: Wand2 },
  { href: '/text-explorer', label: 'Text Explorer', icon: FileSearch },
  { href: '/dream-journal', label: 'Dream Journal', icon: Moon },
  { href: '/temple', label: 'Temple', icon: Church },
];

export default function Navigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-mystic-deep/90 backdrop-blur-xl border-b border-mystic-border">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl text-gold font-bold tracking-wider" style={{ fontFamily: 'serif' }}>महाविद्या</span>
          <span className="text-sm text-text-secondary font-mono hidden sm:inline">MAHAVIDYA</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-3 py-2 rounded-lg text-sm font-medium transition-colors group"
              >
                <span className={`flex items-center gap-1.5 ${isActive ? 'text-emerald' : 'text-text-secondary hover:text-text-primary'}`}>
                  <Icon size={14} />
                  {link.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-emerald rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-text-secondary hover:text-text-primary"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-mystic-border bg-mystic-deep/95 backdrop-blur-xl"
          >
            {links.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-6 py-3 text-sm ${isActive ? 'text-emerald bg-emerald/5' : 'text-text-secondary'}`}
                >
                  <Icon size={16} />
                  {link.label}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
