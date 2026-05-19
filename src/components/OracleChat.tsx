'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';
import { oracleResponses } from '@/data/oracle-responses';

const modes = ['Scholarly', 'Mystical', 'Jungian', 'Ritual', 'Comparative', 'Shadow'];

const placeholderQueries = [
  'Ask the hidden librarian...',
  'Speak your question to the void...',
  'What knowledge do you seek from the shadows?',
  'Consult the goddess of forbidden speech...',
];

const fallbackResponses = [
  'The oracle gazes into the space between your words. The answer forms slowly, like condensation on a ritual vessel. You must learn to read not what is spoken, but what resonates in the silence after speech.',
  'Matangi does not answer with facts — she answers with transformation. The knowledge you seek is already within you, coiled like a serpent at the base of your spine. The question is: are you ready to be changed by the answer?',
  'In the tantric tradition, the question is more sacred than the answer. A well-formed question is a yantra — a geometric pattern that channels the mind toward revelation. Your question, even as you form it, is already reshaping the architecture of your understanding.',
  'The crow that sits on the cremation ground sees both the living and the dead. From its perch, the boundaries between worlds grow thin. You have come to the right place if you wish to see through the veil — but remember that some knowledge, once seen, cannot be unseen.',
];

export default function OracleChat() {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('Mystical');
  const [isThinking, setIsThinking] = useState(false);
  const [placeholder] = useState(() => placeholderQueries[Math.floor(Math.random() * placeholderQueries.length)]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getResponse = (query: string): string => {
    const lower = query.toLowerCase();
    const responseSets = Object.values(oracleResponses);
    for (const set of responseSets) {
      for (const cat of set.categories) {
        if (lower.includes(cat)) {
          const responses = set.responses;
          return responses[Math.floor(Math.random() * responses.length)];
        }
      }
    }
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  };

  const handleSend = async () => {
    if (!input.trim() || isThinking) return;
    const userMsg = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setIsThinking(true);

    await new Promise((r) => setTimeout(r, 1500 + Math.random() * 1000));

    const response = getResponse(userMsg);
    setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
    setIsThinking(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[70vh] rounded-xl bg-mystic-card/50 border border-mystic-border overflow-hidden">
      {/* Mode Selector */}
      <div className="flex items-center gap-1 p-3 border-b border-mystic-border overflow-x-auto">
        <Sparkles size={14} className="text-emerald mr-2 shrink-0" />
        {modes.map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors whitespace-nowrap ${
              mode === m
                ? 'bg-emerald/20 text-emerald border border-emerald/30'
                : 'text-text-muted hover:text-text-secondary border border-transparent'
            }`}
          >
            {m}
          </button>
        ))}
        <div className="ml-auto text-xs text-text-muted font-mono">{mode} mode</div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="text-4xl mb-4 opacity-30" style={{ fontFamily: 'serif' }}>मातङ्गी</div>
            <p className="text-text-muted text-sm font-mono max-w-md">
              The oracle of forbidden speech awaits your question.
              Choose your mode of interpretation and speak.
            </p>
            <p className="text-text-muted text-xs mt-4 font-mono italic">
              "In the temple of the outcaste goddess, every question is a key."
            </p>
          </div>
        )}
        <AnimatePresence>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-mystic-void border border-emerald/30 text-text-primary'
                    : 'bg-mystic-void border border-gold/20 text-text-primary'
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="text-gold text-xs font-mono mb-2">मातङ्गी — ({mode})</div>
                )}
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isThinking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-mystic-void border border-gold/20 rounded-xl p-4 max-w-[80%]">
              <div className="text-gold text-xs font-mono mb-2">मातङ्गी —</div>
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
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
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-1 bg-mystic-void border border-mystic-border rounded-xl px-4 py-3 text-sm text-text-primary placeholder-text-muted focus:outline-none focus:border-emerald/50 transition-all"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isThinking}
            className="px-4 py-3 bg-emerald/20 border border-emerald/30 rounded-xl text-emerald hover:bg-emerald/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
