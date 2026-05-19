'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, User } from 'lucide-react';
import { mahavidyas } from '@/data/mahavidyas';
import { oracleResponses } from '@/data/oracle-responses';

const modes = ['Scholarly', 'Mystical', 'Jungian', 'Ritual', 'Comparative', 'Shadow'];

const fallbackResponses = [
  'The oracle gazes into the space between your words. The answer forms slowly, like condensation on a ritual vessel.',
  'The Mahavidyas do not answer with facts — they answer with transformation. The knowledge you seek is already within you.',
  'In the tantric tradition, the question is more sacred than the answer. A well-formed question is a yantra.',
  'The crow that sits on the cremation ground sees both the living and the dead. You have come to the right place.',
];

export default function EnhancedOracleChat() {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string; goddess?: string }[]>([]);
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('Mystical');
  const [selectedGoddess, setSelectedGoddess] = useState(mahavidyas[8]); // default Matangi
  const [isThinking, setIsThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const getResponse = (query: string): { content: string; goddess: string } => {
    const lower = query.toLowerCase();

    // Check for specific goddess mentions
    const mentioned = mahavidyas.find((m) =>
      lower.includes(m.name.toLowerCase()) || lower.includes(m.nameSanskrit)
    );
    const activeGoddess = mentioned || selectedGoddess;

    // Try oracle responses
    const responseSets = Object.values(oracleResponses);
    for (const set of responseSets) {
      for (const cat of set.categories) {
        if (lower.includes(cat)) {
          return { content: set.responses[Math.floor(Math.random() * set.responses.length)], goddess: activeGoddess.name };
        }
      }
    }

    // Use goddess's oracle voice
    const voice = activeGoddess.oracleVoice[Math.floor(Math.random() * activeGoddess.oracleVoice.length)];
    return { content: voice, goddess: activeGoddess.name };
  };

  const handleSend = async () => {
    if (!input.trim() || isThinking) return;
    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setIsThinking(true);
    await new Promise((r) => setTimeout(r, 1000 + Math.random() * 1000));
    const response = getResponse(userMsg);
    setMessages((prev) => [...prev, { role: 'assistant', content: response.content, goddess: response.goddess }]);
    setIsThinking(false);
  };

  return (
    <div className="flex flex-col h-[70vh] rounded-xl bg-mystic-card/50 border border-mystic-border overflow-hidden">
      {/* Goddess Selector + Mode */}
      <div className="p-3 border-b border-mystic-border space-y-2">
        {/* Goddess selector */}
        <div className="flex gap-1 overflow-x-auto pb-1">
          {mahavidyas.map((g) => (
            <button
              key={g.id}
              onClick={() => setSelectedGoddess(g)}
              className={`px-3 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-all shrink-0 ${
                selectedGoddess.id === g.id
                  ? 'text-white border'
                  : 'text-text-muted hover:text-text-secondary border border-transparent'
              }`}
              style={selectedGoddess.id === g.id ? { backgroundColor: g.color + '30', borderColor: g.color + '60', color: g.color } : {}}
            >
              {g.name}
            </button>
          ))}
        </div>
        {/* Mode selector */}
        <div className="flex items-center gap-1">
          <Sparkles size={12} className="text-emerald shrink-0" />
          {modes.map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-2 py-0.5 rounded text-xs font-mono transition-all ${
                mode === m ? 'bg-emerald/20 text-emerald border border-emerald/30' : 'text-text-muted border border-transparent'
              }`}
            >
              {m}
            </button>
          ))}
          <div className="ml-auto text-xs font-mono" style={{ color: selectedGoddess.color }}>{selectedGoddess.name} · {selectedGoddess.oraclePersonality}</div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="text-4xl mb-4" style={{ fontFamily: 'serif', color: selectedGoddess.color, opacity: 0.4 }}>{selectedGoddess.nameSanskrit}</div>
            <p className="text-text-muted text-sm font-mono max-w-md">Consulting {selectedGoddess.name}. Speak your question.</p>
            <p className="text-text-muted text-xs mt-2 font-mono italic">{selectedGoddess.epithets[0]}</p>
          </div>
        )}
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] p-4 rounded-xl text-sm leading-relaxed ${
                msg.role === 'user' ? 'bg-mystic-void border border-emerald/30' : 'bg-mystic-void border'
              }`} style={msg.role === 'assistant' ? { borderColor: (mahavidyas.find(m => m.name === msg.goddess)?.color || '#FFD700') + '30' } : {}}>
                {msg.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={12} style={{ color: mahavidyas.find(m => m.name === msg.goddess)?.color || '#FFD700' }} />
                    <span className="text-xs font-mono" style={{ color: mahavidyas.find(m => m.name === msg.goddess)?.color || '#FFD700' }}>
                      {msg.goddess} · ({mode})
                    </span>
                  </div>
                )}
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isThinking && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-mystic-void border rounded-xl p-4" style={{ borderColor: selectedGoddess.color + '30' }}>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles size={12} style={{ color: selectedGoddess.color }} />
                <span className="text-xs font-mono" style={{ color: selectedGoddess.color }}>{selectedGoddess.name} ·</span>
              </div>
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: selectedGoddess.color, animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: selectedGoddess.color, animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: selectedGoddess.color, animationDelay: '300ms' }} />
              </div>
            </div>
          </motion.div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-mystic-border">
        <div className="flex gap-2">
          <input
            type="text" value={input} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder={`Ask ${selectedGoddess.name}...`}
            className="flex-1 bg-mystic-void border border-mystic-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-emerald/50 transition-all"
          />
          <button onClick={handleSend} disabled={!input.trim() || isThinking}
            className="px-4 py-3 border rounded-xl disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            style={{ backgroundColor: selectedGoddess.color + '20', borderColor: selectedGoddess.color + '40', color: selectedGoddess.color }}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
