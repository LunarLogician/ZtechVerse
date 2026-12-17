"use client";

import { useState } from "react";

/**
 * An interactive topology map of what I work on: one core node, three focus
 * hubs and the projects/credentials that back each hub up. Data packets
 * travel along the links; hovering a node highlights its connections, and
 * project nodes jump to their case file.
 */

const NODES = [
  { id: "core", label: "ZUBAIR", x: 300, y: 275, type: "core" },

  { id: "ai", label: "AI / ML", x: 165, y: 160, type: "hub", focus: "AI / ML" },
  { id: "sec", label: "SECURITY", x: 435, y: 160, type: "hub", focus: "Security" },
  { id: "net", label: "CLOUD & NET", x: 300, y: 425, type: "hub", focus: "Cloud & Networking" },

  { id: "tme", label: "TME-Insight", x: 70, y: 75, type: "leaf", href: "#tme-insight" },
  { id: "rag", label: "RAG · ESG", x: 235, y: 55, type: "leaf", href: "#rag-esg-platform" },
  { id: "ever", label: "EverlearnAI", x: 60, y: 245, type: "leaf", href: "#everlearn-ai" },

  { id: "ceh", label: "CEH", x: 365, y: 55, type: "leaf", href: "#education" },
  { id: "rls", label: "RLS · JWT · OAuth", x: 530, y: 80, type: "leaf", href: "#skills" },
  { id: "strata", label: "Strata", x: 545, y: 255, type: "leaf", href: "#strata" },

  { id: "ec2", label: "AWS EC2", x: 160, y: 505, type: "leaf", href: "#strata" },
  { id: "kafka", label: "Kafka · VaultsPay", x: 300, y: 530, type: "leaf", href: "#experience" },
  { id: "docker", label: "Docker · Nginx", x: 440, y: 505, type: "leaf", href: "#strata" },
];

const EDGES = [
  ["core", "ai"],
  ["core", "sec"],
  ["core", "net"],
  ["ai", "tme"],
  ["ai", "rag"],
  ["ai", "ever"],
  ["sec", "ceh"],
  ["sec", "rls"],
  ["sec", "strata"],
  ["net", "ec2"],
  ["net", "kafka"],
  ["net", "docker"],
  ["strata", "net"],
  ["ai", "sec"],
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

export default function NetworkMap({ onSelectFocus }) {
  const [hovered, setHovered] = useState(null);

  const isLinked = (a, b) =>
    hovered && (a === hovered || b === hovered);

  const isNodeActive = (id) =>
    !hovered ||
    id === hovered ||
    EDGES.some(([a, b]) => (a === hovered && b === id) || (b === hovered && a === id));

  return (
    <figure className="relative w-full">
      <svg
        viewBox="0 0 600 560"
        className="h-auto w-full select-none"
        role="img"
        aria-label="Network map of my focus areas: AI and ML, Security, and Cloud and Networking, connected to the projects that demonstrate them."
      >
        {/* ---------- Links ---------- */}
        {EDGES.map(([a, b], i) => {
          const A = byId[a];
          const B = byId[b];
          const active = isLinked(a, b);
          const dashed = (a === "ai" && b === "sec") || (a === "strata" && b === "net");
          return (
            <line
              key={`e-${i}`}
              className="net-edge"
              x1={A.x}
              y1={A.y}
              x2={B.x}
              y2={B.y}
              stroke={active ? "var(--accent)" : "var(--border-strong)"}
              strokeWidth={active ? 1.6 : 1}
              strokeDasharray={dashed ? "4 5" : undefined}
              opacity={hovered && !active ? 0.35 : 1}
            />
          );
        })}

        {/* ---------- Packets (decorative) ---------- */}
        {EDGES.map(([a, b], i) => {
          const A = byId[a];
          const B = byId[b];
          const forward = i % 2 === 0;
          const path = forward
            ? `M${A.x},${A.y} L${B.x},${B.y}`
            : `M${B.x},${B.y} L${A.x},${A.y}`;
          return (
            <circle key={`p-${i}`} r="2.2" fill="var(--accent)" className="packet">
              <animateMotion
                dur={`${2.6 + (i % 5) * 0.55}s`}
                begin={`${(i * 0.37) % 2.4}s`}
                repeatCount="indefinite"
                path={path}
              />
            </circle>
          );
        })}

        {/* ---------- Nodes ---------- */}
        {NODES.map((n) => {
          const active = isNodeActive(n.id);
          const focus = hovered === n.id;

          const body =
            n.type === "core" ? (
              <>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="38"
                  fill="none"
                  stroke="var(--accent)"
                  className="pulse-ring"
                />
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="38"
                  fill="var(--surface)"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  className="font-mono"
                  fontSize="12"
                  fontWeight="700"
                  letterSpacing="2"
                  fill="var(--text)"
                >
                  {n.label}
                </text>
              </>
            ) : n.type === "hub" ? (
              <>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={focus ? 9 : 7}
                  fill="var(--accent)"
                  style={{ transition: "r 0.2s ease" }}
                />
                <circle cx={n.x} cy={n.y} r="14" fill="none" stroke="var(--accent)" opacity="0.35" />
                <text
                  x={n.x}
                  y={n.y - 22}
                  textAnchor="middle"
                  className="font-mono"
                  fontSize="11"
                  fontWeight="700"
                  letterSpacing="1.5"
                  fill="var(--text)"
                >
                  {n.label}
                </text>
              </>
            ) : (
              <>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={focus ? 6 : 4}
                  fill={focus ? "var(--accent)" : "var(--bg)"}
                  stroke={focus ? "var(--accent)" : "var(--text-muted)"}
                  strokeWidth="1.4"
                  style={{ transition: "all 0.2s ease" }}
                />
                <text
                  x={n.x}
                  y={n.y + 20}
                  textAnchor="middle"
                  className="font-mono"
                  fontSize="11"
                  fill={focus ? "var(--text)" : "var(--text-muted)"}
                >
                  {n.label}
                </text>
              </>
            );

          const group = (
            <g
              key={n.id}
              onMouseEnter={() => setHovered(n.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(n.id)}
              onBlur={() => setHovered(null)}
              onClick={
                n.focus && onSelectFocus
                  ? () => onSelectFocus(n.focus)
                  : undefined
              }
              opacity={active ? 1 : 0.3}
              style={{
                transition: "opacity 0.2s ease",
                cursor: n.href || n.focus ? "pointer" : "default",
              }}
            >
              {/* larger invisible hit area */}
              <circle cx={n.x} cy={n.y} r={n.type === "core" ? 40 : 22} fill="transparent" />
              {body}
            </g>
          );

          return n.href ? (
            <a key={n.id} href={n.href} aria-label={`Go to ${n.label}`}>
              {group}
            </a>
          ) : (
            group
          );
        })}
      </svg>

      <figcaption className="mt-2 text-center font-mono text-[11px] text-[var(--text-faint)]">
        fig. 0 — click a hub to filter projects, or click a node to jump
      </figcaption>
    </figure>
  );
}

