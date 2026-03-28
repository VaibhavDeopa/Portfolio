"use client";

import { useEffect, useRef, useState } from "react";

interface Node {
  x: number;
  y: number;
  connections: number[];
}

function generateNodes(width: number, height: number): Node[] {
  const nodes: Node[] = [];
  const spacing = 120;
  const cols = Math.ceil(width / spacing) + 1;
  const rows = Math.ceil(height / spacing) + 1;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = col * spacing + (Math.random() - 0.5) * 30;
      const y = row * spacing + (Math.random() - 0.5) * 30;
      nodes.push({ x, y, connections: [] });
    }
  }

  nodes.forEach((node, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    if (col < cols - 1 && Math.random() > 0.3) {
      node.connections.push(i + 1);
    }
    if (row < rows - 1 && Math.random() > 0.4) {
      node.connections.push(i + cols);
    }
    if (col < cols - 1 && row < rows - 1 && Math.random() > 0.85) {
      node.connections.push(i + cols + 1);
    }
  });

  return nodes;
}

function getCircuitPath(x1: number, y1: number, x2: number, y2: number, seed: number): string {
  const midX = (x1 + x2) / 2;
  if (Math.abs(y2 - y1) < 10) return `M ${x1} ${y1} L ${x2} ${y2}`;
  if (Math.abs(x2 - x1) < 10) return `M ${x1} ${y1} L ${x2} ${y2}`;
  if (seed % 2 === 0) {
    return `M ${x1} ${y1} L ${midX} ${y1} L ${midX} ${y2} L ${x2} ${y2}`;
  }
  return `M ${x1} ${y1} L ${x1} ${(y1 + y2) / 2} L ${x2} ${(y1 + y2) / 2} L ${x2} ${y2}`;
}

export default function CircuitGrid() {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });
  const nodesRef = useRef<Node[]>([]);

  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    setDimensions({ width: w, height: h });
    nodesRef.current = generateNodes(w, h);
    setMounted(true);

    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const getGlowIntensity = (x: number, y: number) => {
    const dx = mousePos.x - x;
    const dy = mousePos.y - y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return Math.max(0, 1 - distance / 250);
  };

  if (!mounted) {
    // Render a static placeholder during SSR / before mount
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, rgba(0, 242, 255, 0.04) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(255, 0, 110, 0.03) 0%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.02]"
          style={{
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 242, 255, 0.1) 2px, rgba(0, 242, 255, 0.1) 4px)",
          }}
        />
      </div>
    );
  }

  const nodes = nodesRef.current;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Mouse-following radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 242, 255, 0.06) 0%, transparent 40%),
            radial-gradient(ellipse at 20% 50%, rgba(0, 242, 255, 0.04) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(255, 0, 110, 0.03) 0%, transparent 60%)
          `,
        }}
      />

      <svg
        className="absolute inset-0 w-full h-full"
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="circuit-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="node-glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Circuit traces */}
        <g>
          {nodes.map((node, i) =>
            node.connections.map((targetIdx, j) => {
              const target = nodes[targetIdx];
              if (!target) return null;
              const intensity = Math.max(
                getGlowIntensity(node.x, node.y),
                getGlowIntensity(target.x, target.y)
              );
              const baseOpacity = 0.06;
              const opacity = baseOpacity + intensity * 0.5;
              const strokeWidth = 1 + intensity * 1.5;
              const isMagenta = (i + j) % 7 === 0;

              return (
                <path
                  key={`t-${i}-${j}`}
                  d={getCircuitPath(node.x, node.y, target.x, target.y, i + j)}
                  stroke={isMagenta ? "#ff006e" : "#00f2ff"}
                  strokeWidth={strokeWidth}
                  fill="none"
                  opacity={opacity}
                  strokeLinecap="round"
                  filter={intensity > 0.3 ? "url(#circuit-glow)" : undefined}
                  style={{ transition: "opacity 0.3s, stroke-width 0.3s" }}
                />
              );
            })
          )}
        </g>

        {/* Circuit nodes */}
        <g>
          {nodes.map((node, i) => {
            const intensity = getGlowIntensity(node.x, node.y);
            const baseRadius = 1.5;
            const radius = baseRadius + intensity * 3;
            const opacity = 0.15 + intensity * 0.85;
            const isMagenta = i % 11 === 0;

            return (
              <g key={`n-${i}`}>
                {intensity > 0.2 && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius * 3}
                    fill={isMagenta ? "#ff006e" : "#00f2ff"}
                    opacity={intensity * 0.1}
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={radius}
                  fill={isMagenta ? "#ff006e" : "#00f2ff"}
                  opacity={opacity}
                  filter={intensity > 0.4 ? "url(#node-glow)" : undefined}
                  style={{ transition: "opacity 0.2s" }}
                />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Scanline overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 242, 255, 0.1) 2px, rgba(0, 242, 255, 0.1) 4px)",
        }}
      />
    </div>
  );
}
