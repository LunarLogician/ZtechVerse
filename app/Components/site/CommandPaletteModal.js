"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  X,
  ArrowUpRight,
  Copy,
  Check,
  ShieldCheck,
  Sun,
  Moon,
  Sparkles,
  Cpu,
} from "lucide-react";
import { PROFILE, PROJECTS } from "../../data/resume";

const GROUNDED_QA = [
  {
    q: "Why didn't you use YOLO in TME-Insight?",
    keywords: ["yolo", "tme", "nuclei", "hover", "segmentation"],
    answer:
      "In H&E histopathology, thousands of nuclei touch or overlap. Standard bounding-box detectors like YOLO suppress valid neighbouring nuclei via NMS and lose exact nuclear boundaries. TME-Insight uses a 7-head HoVer-Net-style model with horizontal/vertical distance maps, Sobel energy, and marker-controlled watershed to separate touching nuclei (90.9% F1 neoplastic, Dice 0.84).",
    citation: "TME-Insight §Architecture",
    projectId: "tme-insight",
  },
  {
    q: "How does Strata guarantee zero-downtime rollback?",
    keywords: ["strata", "rollback", "downtime", "guardian", "database_url", "docker"],
    answer:
      "Strata builds each release as a versioned Docker image and runs an HTTP health probe against the candidate container on localhost before switching traffic. If the probe fails (e.g., missing DATABASE_URL), the candidate container is discarded, the previous healthy container stays live with zero downtime, and the AI Doctor diagnoses the crash logs (95% confidence in testing).",
    citation: "Strata §Release Guardian",
    projectId: "strata",
  },
  {
    q: "What security controls have you shipped in production?",
    keywords: ["security", "ceh", "rls", "oauth", "jwt", "docker.sock", "env"],
    answer:
      "I'm CEH certified and build defense-in-depth into backends: PostgreSQL Row-Level Security for per-clinician isolation + SHA-256 model provenance in TME-Insight; pre-build static blocking of committed .env files and /var/run/docker.sock mounts + 127.0.0.1-only internal bindings in Strata; OAuth 2.0 token refresh in DevPost AI; and verified billing webhooks in EverlearnAI.",
    citation: "Security §Controls",
    projectId: "strata",
  },
  {
    q: "How did you cut database latency from 1.2s to 350ms?",
    keywords: ["latency", "350ms", "quantabyte", "database", "query", "optimize"],
    answer:
      "At QuantaByte I profiled slow Node.js/Express API endpoints, eliminated redundant round-trips, and optimized PostgreSQL/MongoDB queries and indexes—cutting response times from 1.2s down to 350ms under production load.",
    citation: "Experience §QuantaByte",
    href: "#experience",
  },
  {
    q: "How does BU Buddy work without a university API?",
    keywords: ["bu buddy", "bahria", "scraping", "firestore", "2.3s"],
    answer:
      "Because Bahria University's portal has no public API and takes up to 5 minutes to load, I built a custom WebView + JavaScript injection extraction layer backed by optimized Firestore queries for concurrent student reads—bringing load times down to 2.3 seconds.",
    citation: "BU Buddy §Systems",
    projectId: "bu-buddy",
  },
];

export default function CommandPaletteModal({
  open,
  onClose,
  onInspectProject,
  onSelectFilter,
  onToggleXray,
  xray,
  onToggleTheme,
  isLight,
}) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const matchedQA = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GROUNDED_QA.slice(0, 3);
    return GROUNDED_QA.filter(
      (item) =>
        item.q.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.keywords.some((k) => q.includes(k) || k.includes(q))
    );
  }, [query]);

  const matchedProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.focus.some((f) => f.toLowerCase().includes(q))
    );
  }, [query]);

  if (!open) return null;

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[10vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette and case-file Q&A"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--accent)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Search projects, tech ("Kafka", "PyTorch"), or ask a question...'
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder-[var(--text-faint)] outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Close command palette"
            className="text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] space-y-4 overflow-y-auto p-3">
          {/* Quick Actions */}
          {!query && (
            <div>
              <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                Quick Actions
              </div>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                <button
                  onClick={() => {
                    onToggleXray();
                    onClose();
                  }}
                  className="flex items-center justify-between rounded-md px-2.5 py-2 text-left text-xs text-[var(--text)] hover:bg-[var(--surface-subtle)]"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {xray ? "Disable" : "Enable"} CEH X-Ray Mode
                  </span>
                </button>
                <button
                  onClick={copyEmail}
                  className="flex items-center justify-between rounded-md px-2.5 py-2 text-left text-xs text-[var(--text)] hover:bg-[var(--surface-subtle)]"
                >
                  <span className="flex items-center gap-2">
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    )}
                    {copied ? "Copied!" : "Copy Email"}
                  </span>
                </button>
                <button
                  onClick={() => {
                    onToggleTheme();
                    onClose();
                  }}
                  className="flex items-center justify-between rounded-md px-2.5 py-2 text-left text-xs text-[var(--text)] hover:bg-[var(--surface-subtle)]"
                >
                  <span className="flex items-center gap-2">
                    {isLight ? (
                      <Moon className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    ) : (
                      <Sun className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    )}
                    Switch to {isLight ? "Dark" : "Light"} Mode
                  </span>
                </button>
                <a
                  href={PROFILE.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="flex items-center justify-between rounded-md px-2.5 py-2 text-left text-xs text-[var(--text)] hover:bg-[var(--surface-subtle)]"
                >
                  <span>Open Résumé PDF</span>
                  <ArrowUpRight className="h-3 w-3 text-[var(--text-faint)]" />
                </a>
              </div>
            </div>
          )}

          {/* Grounded "Ask My Case Files" Q&A */}
          {matchedQA.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]">
                <Sparkles className="h-3 w-3" />
                Ask My Case Files (Grounded Q&amp;A)
              </div>
              <div className="space-y-2">
                {matchedQA.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
                  >
                    <div className="text-xs font-semibold text-[var(--text)]">
                      {item.q}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.answer}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                        [{item.citation}]
                      </span>
                      {item.projectId ? (
                        <button
                          onClick={() => {
                            onInspectProject(item.projectId);
                            onClose();
                          }}
                          className="font-mono text-[10px] text-[var(--text)] hover:text-[var(--accent)]"
                        >
                          Inspect System ↗
                        </button>
                      ) : (
                        <a
                          href={item.href}
                          onClick={onClose}
                          className="font-mono text-[10px] text-[var(--text)] hover:text-[var(--accent)]"
                        >
                          Jump to section ↗
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {matchedProjects.length > 0 && (
            <div>
              <div className="px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                Inspect Systems
              </div>
              <div className="space-y-0.5">
                {matchedProjects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onInspectProject(p.id);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs text-[var(--text)] hover:bg-[var(--surface-subtle)]"
                  >
                    <span className="flex items-center gap-2">
                      <Cpu className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span className="font-medium">{p.title}</span>
                      <span className="hidden text-[var(--text-faint)] sm:inline">
                        — {p.subtitle}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-[var(--accent)]">
                      Inspect ↗
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Domain Filters */}
          {!query && (
            <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-2">
              {["All", "AI / ML", "Security", "Cloud & Networking"].map((f) => (
                <button
                  key={f}
                  onClick={() => {
                    onSelectFilter(f);
                    onClose();
                  }}
                  className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Filter: {f}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 font-mono text-[10px] text-[var(--text-faint)]">
          <span>ESC to close</span>
          <span>ZUBAIR // ⌘K PALETTE</span>
        </div>
      </div>
    </div>
  );
}

