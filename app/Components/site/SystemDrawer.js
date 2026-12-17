"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Cpu,
  FileSearch,
  ArrowUpRight,
  Github,
} from "lucide-react";
import { PROFILE } from "../../data/resume";

/* ------------------------------------------------------------------ */
/* 1. TME-Insight Interactive Abstention & Spatial Gate Simulator      */
/* ------------------------------------------------------------------ */
function TmeSimulator() {
  const [pathologistConfirmed, setPathologistConfirmed] = useState(true);
  const [distanceUm, setDistanceUm] = useState(18);
  const [confidence, setConfidence] = useState(0.97);

  const abstained = confidence < 0.95;
  let decision = "INDETERMINATE";
  let tone = "amber";
  let reason = "";

  if (!pathologistConfirmed) {
    decision = "NUCLEI REVIEW ONLY";
    tone = "amber";
    reason =
      "Pathologist tumor-context gate is OFF. Spatial TME scoring is blocked until a clinician confirms tumor context.";
  } else if (abstained) {
    decision = "ABSTAINED → PATHOLOGIST REVIEW";
    tone = "red";
    reason = `Neoplastic confidence (${confidence.toFixed(
      2
    )}) fell below the 0.95 safety threshold. Cells are flagged as uncertain instead of forcing a label.`;
  } else if (distanceUm < 20) {
    decision = "HOT — High Intratumoral Infiltration";
    tone = "green";
    reason = `Mean neo-to-immune nearest-neighbour distance (${distanceUm} µm) is < 20 µm with trusted 0.25 µm/px scale.`;
  } else if (distanceUm <= 60) {
    decision = "EXCLUDED — Stromal Immune Trapping";
    tone = "amber";
    reason = `Mean distance (${distanceUm} µm) falls in the 20–60 µm exclusion band.`;
  } else {
    decision = "COLD — Immune Desert";
    tone = "blue";
    reason = `Mean distance (${distanceUm} µm) exceeds 60 µm.`;
  }

  const badgeStyle =
    tone === "green"
      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
      : tone === "red"
      ? "border-red-500/40 bg-red-500/10 text-red-400"
      : tone === "blue"
      ? "border-sky-500/40 bg-sky-500/10 text-sky-400"
      : "border-amber-500/40 bg-amber-500/10 text-amber-400";

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          Interactive Simulator · Clinical Safety Gates
        </span>
        <span className="font-mono text-[10px] text-[var(--text-faint)]">
          MPP 0.25 µm/px
        </span>
      </div>

      {/* Pathologist Confirmation Toggle */}
      <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
        <div>
          <div className="text-xs font-medium text-[var(--text)]">
            Pathologist Confirmed Tumor Context
          </div>
          <div className="font-mono text-[10px] text-[var(--text-faint)]">
            Required human-in-the-loop gate before TME computation
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPathologistConfirmed((v) => !v)}
          className={`rounded-md px-3 py-1 font-mono text-xs font-semibold transition-colors ${
            pathologistConfirmed
              ? "bg-[var(--accent)] text-[#07080a]"
              : "border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text-muted)]"
          }`}
        >
          {pathologistConfirmed ? "CONFIRMED" : "UNCONFIRMED"}
        </button>
      </div>

      {/* Sliders */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-[var(--text-muted)]">Neo→Immune Distance</span>
            <span className="text-[var(--text)]">{distanceUm} µm</span>
          </div>
          <input
            type="range"
            min={5}
            max={90}
            value={distanceUm}
            onChange={(e) => setDistanceUm(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
          <div className="flex justify-between font-mono text-[10px] text-[var(--text-faint)]">
            <span>HOT &lt;20</span>
            <span>EXCL 20–60</span>
            <span>COLD &gt;60</span>
          </div>
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-[var(--text-muted)]">Neoplastic Confidence</span>
            <span className={abstained ? "text-red-400" : "text-[var(--accent)]"}>
              {confidence.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={0.6}
            max={0.99}
            step={0.01}
            value={confidence}
            onChange={(e) => setConfidence(Number(e.target.value))}
            className="w-full accent-[var(--accent)]"
          />
          <div className="flex justify-between font-mono text-[10px] text-[var(--text-faint)]">
            <span>0.60</span>
            <span>Gate ≥ 0.95</span>
            <span>0.99</span>
          </div>
        </label>
      </div>

      {/* Live Output */}
      <div className={`rounded-lg border p-3.5 ${badgeStyle}`}>
        <div className="font-mono text-xs font-bold">{decision}</div>
        <p className="mt-1 text-xs opacity-90">{reason}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Strata Release Guardian Simulator                                */
/* ------------------------------------------------------------------ */
const STRATA_SCENARIOS = {
  healthy: {
    label: "Healthy Deploy",
    stages: [
      { name: "Resource Gate", status: "pass", detail: "RAM 42% (<85%) · Disk 31% (<90%)" },
      { name: "Git Clone", status: "pass", detail: "Cloned main (OAuth token masked)" },
      { name: "Security Inspector", status: "pass", detail: "No .env or docker.sock mounts found" },
      { name: "Docker Build", status: "pass", detail: "Next.js detected · multi-stage image built" },
      { name: "HTTP Health Probe", status: "pass", detail: "GET 127.0.0.1:3001/health → 200 OK" },
    ],
    verdict: "PROMOTED — v3 is now live (zero downtime).",
    tone: "green",
  },
  envLeak: {
    label: "Simulate .env commit",
    stages: [
      { name: "Resource Gate", status: "pass", detail: "RAM 44% · Disk 31%" },
      { name: "Git Clone", status: "pass", detail: "Cloned feature/payments" },
      { name: "Security Inspector", status: "fail", detail: "BLOCKED: Committed .env file detected in repository root" },
      { name: "Docker Build", status: "skip", detail: "Aborted before build" },
      { name: "HTTP Health Probe", status: "skip", detail: "Previous release remains untouched" },
    ],
    verdict: "BLOCKED BY SECURITY INSPECTOR — Secrets never baked into Docker image.",
    tone: "red",
  },
  dockerSock: {
    label: "Simulate docker.sock mount",
    stages: [
      { name: "Resource Gate", status: "pass", detail: "RAM 41% · Disk 31%" },
      { name: "Git Clone", status: "pass", detail: "Cloned untrusted-branch" },
      { name: "Security Inspector", status: "fail", detail: "BLOCKED: Reference to /var/run/docker.sock (container escape risk)" },
      { name: "Docker Build", status: "skip", detail: "Aborted before build" },
      { name: "HTTP Health Probe", status: "skip", detail: "Host Docker daemon protected" },
    ],
    verdict: "BLOCKED BY SECURITY INSPECTOR — Prevented host privilege escalation.",
    tone: "red",
  },
  missingDb: {
    label: "Simulate missing DATABASE_URL",
    stages: [
      { name: "Resource Gate", status: "pass", detail: "RAM 46% · Disk 32%" },
      { name: "Git Clone", status: "pass", detail: "Cloned main" },
      { name: "Security Inspector", status: "pass", detail: "Passed static security checks" },
      { name: "Docker Build", status: "pass", detail: "Built candidate image v4 (512MB / 1CPU cap)" },
      { name: "HTTP Health Probe", status: "fail", detail: "Container exited: ReferenceError: DATABASE_URL is not defined" },
    ],
    verdict:
      "AUTO-ROLLED BACK (0s DOWNTIME) — AI Doctor (95% confidence): Missing DATABASE_URL in Project Settings → Environment Variables.",
    tone: "amber",
  },
};

function StrataSimulator() {
  const [scenarioKey, setScenarioKey] = useState("missingDb");
  const scenario = STRATA_SCENARIOS[scenarioKey];

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          Interactive Simulator · Release Guardian
        </span>
        <span className="font-mono text-[10px] text-[var(--text-faint)]">
          AWS EC2 · Nginx · Docker
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {Object.entries(STRATA_SCENARIOS).map(([key, sc]) => (
          <button
            key={key}
            type="button"
            onClick={() => setScenarioKey(key)}
            className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
              scenarioKey === key
                ? "bg-[var(--text)] font-semibold text-[var(--bg)]"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {scenario.stages.map((s) => (
          <div
            key={s.name}
            className="flex items-start justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs"
          >
            <div className="flex items-center gap-2">
              {s.status === "pass" && (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              )}
              {s.status === "fail" && (
                <XCircle className="h-3.5 w-3.5 shrink-0 text-red-400" />
              )}
              {s.status === "skip" && (
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[var(--text-faint)]" />
              )}
              <span className="text-[var(--text)]">{s.name}</span>
            </div>
            <span className="text-right text-[11px] text-[var(--text-muted)]">
              {s.detail}
            </span>
          </div>
        ))}
      </div>

      <div
        className={`rounded-lg border p-3 font-mono text-xs ${
          scenario.tone === "green"
            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
            : scenario.tone === "red"
            ? "border-red-500/40 bg-red-500/10 text-red-400"
            : "border-amber-500/40 bg-amber-500/10 text-amber-400"
        }`}
      >
        {scenario.verdict}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. RAG ESG Citation Simulator                                       */
/* ------------------------------------------------------------------ */
const ESG_QUERIES = [
  {
    q: "Scope 3 supply-chain emissions disclosure",
    scores: { E: 84, S: 79, G: 91 },
    answer:
      "ClimateBERT flagged concrete 2030 Scope 3 reduction milestones (−42% baseline) with supplier audit coverage across Tier-1 logistics partners.",
    citations: ["[p. 14 · Climate Disclosure]", "[p. 28 · Supply Chain Table]"],
  },
  {
    q: "Board oversight & executive ESG incentives",
    scores: { E: 80, S: 82, G: 94 },
    answer:
      "FinBERT identified a dedicated Sustainability Committee reporting quarterly to the Audit Board, with 15% of executive bonuses linked to decarbonization KPIs.",
    citations: ["[p. 43 · Board Oversight]", "[p. 47 · Compensation Policy]"],
  },
  {
    q: "Physical & transition climate risk exposure",
    scores: { E: 76, S: 79, G: 89 },
    answer:
      "Document-aware RAG surfaced carbon-pricing sensitivity under a 2°C scenario alongside capex hedges for coastal warehousing facilities.",
    citations: ["[p. 62 · TCFD Risk Matrix]", "[p. 65 · Financial Notes]"],
  },
];

function RagEsgSimulator() {
  const [idx, setIdx] = useState(0);
  const current = ESG_QUERIES[idx];

  return (
    <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          Interactive Simulator · ClimateBERT + FinBERT RAG
        </span>
        <FileSearch className="h-3.5 w-3.5 text-[var(--text-faint)]" />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {ESG_QUERIES.map((item, i) => (
          <button
            key={item.q}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
              idx === i
                ? "bg-[var(--text)] font-semibold text-[var(--bg)]"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)]"
            }`}
          >
            {item.q}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          ["Environmental", current.scores.E],
          ["Social", current.scores.S],
          ["Governance", current.scores.G],
        ].map(([label, val]) => (
          <div
            key={label}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5 text-center"
          >
            <div className="font-mono text-lg font-bold text-[var(--accent)]">
              {val}
            </div>
            <div className="font-mono text-[10px] text-[var(--text-muted)]">
              {label}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5">
        <p className="text-xs leading-relaxed text-[var(--text)]">
          {current.answer}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {current.citations.map((c) => (
            <span
              key={c}
              className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Slide-Over System Inspector Drawer                                  */
/* ------------------------------------------------------------------ */
export const SECURITY_CONTROLS = {
  "tme-insight": [
    "JWT RBAC + Supabase PostgreSQL RLS (per-clinician isolation)",
    "SHA-256 provenance hashing of source slides & TorchScript artifacts",
    "Offline local inference — zero cloud biopsy transmission",
    "3-gate abstention + mandatory pathologist confirmation",
  ],
  strata: [
    "512 MB RAM / 1 CPU cgroup caps per deployed container",
    "PostgreSQL, Redis, Express & user containers bound to 127.0.0.1 only",
    "Pre-build Security Inspector blocks committed .env & docker.sock mounts",
    "Unprivileged Nginx (www-data) + masked GitHub OAuth tokens in logs",
  ],
  "rag-esg-platform": [
    "Consolidated 2 Flask services into FastAPI (−66% attack surface & complexity)",
    "Strict file-type validation, sanitized ingestion & structured audit logging",
  ],
  "everlearn-ai": [
    "Signed Lemon Squeezy webhook verification for subscription lifecycle",
    "JWT authentication + containerized Railway / MongoDB Atlas deployment",
  ],
  "devpost-ai": [
    "OAuth 2.0 LinkedIn token storage & automated refresh rotation",
    "Verified subscription billing webhooks (upgrades & cancellations)",
  ],
  "bu-buddy": [
    "Session-isolated WebView + JS injection without storing raw credentials",
    "Scoped Firestore read rules optimized for concurrent campus queries",
  ],
};

export default function SystemDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  const hasSource =
    project.links.github && project.links.github !== PROFILE.links.github;
  const controls = SECURITY_CONTROLS[project.id] || [];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${project.title}`}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
              System Inspector · {project.focus.join(" · ")}
            </p>
            <h2 className="mt-0.5 text-xl font-bold text-[var(--text)]">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close inspector"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            {project.summary}
          </p>

          {/* Interactive Simulator (when applicable) */}
          {project.id === "tme-insight" && <TmeSimulator />}
          {project.id === "strata" && <StrataSimulator />}
          {project.id === "rag-esg-platform" && <RagEsgSimulator />}

          {/* Architecture Notes */}
          <div>
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--text)]">
              <Cpu className="h-3.5 w-3.5 text-[var(--accent)]" />
              Architecture &amp; Engineering Highlights
            </h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Security & Reliability Controls */}
          {controls.length > 0 && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
              <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Security &amp; Reliability Controls
              </h3>
              <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[var(--text-muted)]">
                {controls.map((c) => (
                  <li key={c} className="flex gap-2">
                    <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Links */}
        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg)] px-6 py-3.5 font-mono text-xs">
          <span className="text-[var(--text-faint)]">
            {project.status} · {project.year}
          </span>
          <div className="flex items-center gap-4">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
              >
                Live Site <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {hasSource && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text)] hover:text-[var(--accent)]"
              >
                <Github className="h-3.5 w-3.5" /> Source
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

