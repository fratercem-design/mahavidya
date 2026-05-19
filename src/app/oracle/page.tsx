'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import EnhancedOracleChat from '@/components/EnhancedOracleChat';
import OracleCardSpread from '@/components/OracleCardSpread';

export default function OraclePage() {
  return (
    <div className="min-h-screen p-4 md:p-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gold flex items-center gap-3" style={{ fontFamily: 'serif' }}>
            <span className="text-2xl">॥</span>
            Oracle of the Ten Mahavidyas
            <span className="text-2xl">॥</span>
          </h1>
          <p className="text-text-secondary text-sm font-mono mt-1">
            Consult any of the ten wisdom goddesses · Draw card spreads · Receive personalized guidance
          </p>
        </div>

        <div className="space-y-8">
          {/* Chat */}
          <div>
            <h2 className="text-lg font-semibold text-gold mb-3 font-mono flex items-center gap-2">
              <Sparkles size={16} />
              Ask the Oracle
            </h2>
            <EnhancedOracleChat />
          </div>

          {/* Card Spread */}
          <div>
            <h2 className="text-lg font-semibold text-gold mb-3 font-mono flex items-center gap-2">
              <Sparkles size={16} />
              Card Spreads
            </h2>
            <OracleCardSpread />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
