'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { symbolNodes, symbolEdges, type SymbolNode } from '@/data/symbols';

interface Position { x: number; y: number; }
interface NodeWithPos extends SymbolNode { pos: Position; vx: number; vy: number; }

const categoryColors: Record<string, string> = {
  deity: '#10B981',
  concept: '#FFD700',
  symbol: '#DC2626',
  mantra: '#8B5CF6',
  planet: '#F97316',
  archetype: '#EC4899',
  animal: '#6EE7B7',
  chakra: '#818CF8',
  element: '#60A5FA',
  color: '#F59E0B',
  text: '#F472B6',
  ritual: '#C084FC',
};

export default function KnowledgeGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<NodeWithPos[]>([]);
  const [selectedNode, setSelectedNode] = useState<SymbolNode | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState({ w: 800, h: 600 });
  const animRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize positions
  useEffect(() => {
    const w = dimensions.w;
    const h = dimensions.h;
    const initialized: NodeWithPos[] = symbolNodes.map((n, i) => {
      const angle = (2 * Math.PI * i) / symbolNodes.length;
      const radius = Math.min(w, h) * 0.3;
      return {
        ...n,
        pos: { x: w / 2 + radius * Math.cos(angle), y: h / 2 + radius * Math.sin(angle) },
        vx: 0,
        vy: 0,
      };
    });
    setNodes(initialized);
  }, [dimensions]);

  // Resize observer
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        setDimensions({ w: Math.floor(width), h: Math.floor(height) });
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Force simulation
  useEffect(() => {
    if (nodes.length === 0) return;
    let running = true;
    let currentNodes = nodes.map((n) => ({ ...n, pos: { ...n.pos }, vx: n.vx, vy: n.vy }));

    const simulate = () => {
      if (!running) return;
      const w = dimensions.w;
      const h = dimensions.h;
      const centerX = w / 2;
      const centerY = h / 2;
      const REPULSION = 3000;
      const ATTRACTION = 0.005;
      const DAMPING = 0.85;
      const MAX_SPEED = 5;
      let totalMovement = 0;

      for (let i = 0; i < currentNodes.length; i++) {
        const a = currentNodes[i];

        // Center gravity
        a.vx += (centerX - a.pos.x) * 0.001;
        a.vy += (centerY - a.pos.y) * 0.001;

        // Repulsion between nodes
        for (let j = i + 1; j < currentNodes.length; j++) {
          const b = currentNodes[j];
          const dx = a.pos.x - b.pos.x;
          const dy = a.pos.y - b.pos.y;
          const dist = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
          const force = REPULSION / (dist * dist);
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          a.vx += fx;
          a.vy += fy;
          b.vx -= fx;
          b.vy -= fy;
        }

        // Attraction along edges
        for (const edge of symbolEdges) {
          let srcIdx = -1, tgtIdx = -1;
          for (let k = 0; k < currentNodes.length; k++) {
            if (currentNodes[k].id === edge.source) srcIdx = k;
            if (currentNodes[k].id === edge.target) tgtIdx = k;
          }
          if (srcIdx < 0 || tgtIdx < 0) continue;
          const src = currentNodes[srcIdx];
          const tgt = currentNodes[tgtIdx];
          const dx = tgt.pos.x - src.pos.x;
          const dy = tgt.pos.y - src.pos.y;
          const dist = Math.max(Math.sqrt(dx * dx + dy * dy), 1);
          const force = ATTRACTION * edge.weight * dist;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          src.vx += fx;
          src.vy += fy;
          tgt.vx -= fx;
          tgt.vy -= fy;
        }
      }

      // Apply velocities
      for (const n of currentNodes) {
        n.vx *= DAMPING;
        n.vy *= DAMPING;
        const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        if (speed > MAX_SPEED) {
          n.vx = (n.vx / speed) * MAX_SPEED;
          n.vy = (n.vy / speed) * MAX_SPEED;
        }
        n.pos.x += n.vx;
        n.pos.y += n.vy;
        n.pos.x = Math.max(30, Math.min(w - 30, n.pos.x));
        n.pos.y = Math.max(30, Math.min(h - 30, n.pos.y));
        totalMovement += Math.abs(n.vx) + Math.abs(n.vy);
      }

      setNodes(currentNodes.map((n) => ({ ...n })));

      if (totalMovement > 0.5 && running) {
        animRef.current = requestAnimationFrame(simulate);
      }
    };

    animRef.current = requestAnimationFrame(simulate);
    return () => {
      running = false;
      cancelAnimationFrame(animRef.current);
    };
  }, [nodes.length === 0]); // eslint-disable-line react-hooks/exhaustive-deps

  // Draw canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || nodes.length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = dimensions.w * dpr;
    canvas.height = dimensions.h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, dimensions.w, dimensions.h);

    const hoveredNodeData = nodes.find((n) => n.id === hoveredNode);

    // Draw edges
    for (const edge of symbolEdges) {
      const src = nodes.find((n) => n.id === edge.source);
      const tgt = nodes.find((n) => n.id === edge.target);
      if (!src || !tgt) continue;
      const isHighlighted = hoveredNode && (edge.source === hoveredNode || edge.target === hoveredNode);
      ctx.beginPath();
      ctx.moveTo(src.pos.x, src.pos.y);
      ctx.lineTo(tgt.pos.x, tgt.pos.y);
      ctx.strokeStyle = isHighlighted ? 'rgba(16, 185, 129, 0.6)' : 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = isHighlighted ? 2 : 0.5 + edge.weight * 0.3;
      ctx.stroke();
    }

    // Draw nodes
    for (const n of nodes) {
      const isHovered = n.id === hoveredNode;
      const isConnected = hoveredNode && (
        symbolEdges.some((e) => e.source === hoveredNode && e.target === n.id) ||
        symbolEdges.some((e) => e.target === hoveredNode && e.source === n.id) ||
        n.id === hoveredNode
      );
      const isSelected = n.id === selectedNode?.id;

      const radius = isHovered || isSelected ? 28 : (isConnected ? 22 : 18);
      const color = categoryColors[n.category] || '#888';
      const alpha = hoveredNode && !isConnected ? 0.3 : 1;

      ctx.beginPath();
      ctx.arc(n.pos.x, n.pos.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      ctx.fill();

      if (isSelected) {
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;

      // Label
      if (isHovered || isConnected || !hoveredNode) {
        ctx.fillStyle = hoveredNode && !isConnected ? 'rgba(200,200,200,0.3)' : '#E8E8F0';
        ctx.font = isHovered ? 'bold 10px monospace' : '9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, n.pos.x, n.pos.y + radius + 12);
      }
    }
  }, [nodes, hoveredNode, selectedNode, dimensions]);

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clicked = nodes.find((n) => {
      const dx = x - n.pos.x;
      const dy = y - n.pos.y;
      return Math.sqrt(dx * dx + dy * dy) < 25;
    });
    setSelectedNode(clicked || null);
  }, [nodes]);

  const handleCanvasMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const hovered = nodes.find((n) => {
      const dx = x - n.pos.x;
      const dy = y - n.pos.y;
      return Math.sqrt(dx * dx + dy * dy) < 25;
    });
    setHoveredNode(hovered?.id || null);
    canvas.style.cursor = hovered ? 'pointer' : 'default';
  }, [nodes]);

  return (
    <div className="space-y-4">
      {/* Legend */}
      <div className="flex flex-wrap gap-3 p-3 rounded-xl bg-mystic-card border border-mystic-border">
        {Object.entries(categoryColors).map(([cat, color]) => (
          <div key={cat} className="flex items-center gap-1.5 text-xs font-mono text-text-secondary">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
            {cat}
          </div>
        ))}
      </div>

      {/* Graph */}
      <div ref={containerRef} className="relative rounded-xl overflow-hidden border border-mystic-border bg-mystic-deep" style={{ height: '65vh' }}>
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          onMouseMove={handleCanvasMove}
          onMouseLeave={() => setHoveredNode(null)}
          style={{ width: '100%', height: '100%' }}
        />

        {/* Selected Node Info */}
        <AnimatePresence>
          {selectedNode && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="absolute top-4 right-4 w-64 p-4 rounded-xl bg-mystic-card/95 backdrop-blur border border-mystic-border"
            >
              <button
                onClick={() => setSelectedNode(null)}
                className="absolute top-2 right-2 text-text-muted hover:text-text-primary"
              >
                <X size={14} />
              </button>
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: categoryColors[selectedNode.category] || '#888' }}
                />
                <span className="text-sm font-semibold text-text-primary">{selectedNode.label}</span>
              </div>
              <div className="text-xs font-mono text-text-muted mb-2 capitalize">{selectedNode.category}</div>
              <p className="text-xs text-text-secondary leading-relaxed">{selectedNode.description}</p>

              {/* Connected nodes */}
              <div className="mt-3 pt-3 border-t border-mystic-border">
                <div className="text-xs font-mono text-text-muted mb-2">Connected to:</div>
                <div className="flex flex-wrap gap-1">
                  {symbolEdges
                    .filter((e) => e.source === selectedNode.id || e.target === selectedNode.id)
                    .map((e) => {
                      const connectedId = e.source === selectedNode.id ? e.target : e.source;
                      const connected = symbolNodes.find((n) => n.id === connectedId);
                      if (!connected) return null;
                      return (
                        <button
                          key={e.source + e.target}
                          onClick={() => setSelectedNode(connected)}
                          className="px-2 py-0.5 rounded text-xs font-mono bg-mystic-void text-text-secondary hover:text-emerald transition-colors"
                        >
                          {connected.label}
                        </button>
                      );
                    })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
