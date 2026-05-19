'use client';

import { motion } from 'framer-motion';
import { Share2 } from 'lucide-react';
import KnowledgeGraph from '@/components/KnowledgeGraph';

export default function SymbolGraphPage() {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gold flex items-center gap-3" style={{ fontFamily: 'serif' }}>
            <Share2 className="text-emerald" size={28} />
            Symbol Knowledge Graph
          </h1>
          <p className="text-text-secondary text-sm font-mono mt-1">
            Explore the living web of symbolic relationships — click to select, hover to connect
          </p>
        </div>
        <KnowledgeGraph />
      </motion.div>
    </div>
  );
}
