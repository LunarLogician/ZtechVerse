"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal } from "lucide-react";
import { PROFILE, PROJECTS, EXPERIENCE, ACHIEVEMENTS } from "../../data/resume";

const STATIC_COMMANDS = {
  help: () => [
    "Available commands:",
    "  whoami                — brief profile & focus areas",
    "  ls projects           — list shipped projects",
    "  inspect <project>     — open system inspector (e.g. inspect strata)",
    "  lens <ai|security|cloud|all> — filter projects by domain",
    "  xray                  — toggle CEH security audit overlay",
    "  experience            — work history summary",
    "  certs                 — security credentials & reach",
    "  contact               — email, GitHub & LinkedIn",
    "  clear                 — clear terminal output",
  ],
  whoami: () => [
    `${PROFILE.name} (${PROFILE.handle}) — ${PROFILE.role}`,
    `Location : ${PROFILE.location}`,
    `Focus    : ${PROFILE.focus.join(" · ")}`,
    `Status   : Open to AI, Security & Backend engineering roles`,
  ],
  "ls projects": () =>
    PROJECTS.map(
      (p, i) =>
        `  0${i + 1}  ${p.id.padEnd(20, " ")} [${p.focus.join(", ")}]  (${p.year})`
    ),
  experience: () =>
    EXPERIENCE.map(
      (e) =>
        `  ${e.period.padEnd(16, " ")} ${e.role} @ ${e.company} (${e.location})`
    ),
  certs: () =>
    ACHIEVEMENTS.map((a) => `  • ${a.title} — ${a.metric} (${a.issuer})`),
  contact: () => [
    `  Email    : ${PROFILE.email}`,
    `  GitHub   : ${PROFILE.links.github}`,
    `  LinkedIn : ${PROFILE.links.linkedin}`,
    `  Resume   : ${PROFILE.links.resume}`,
  ],
};

const QUICK_CMDS = [
  "whoami",
  "inspect tme-insight",
  "inspect strata",
  "lens security",
  "xray",
];

export default function TerminalInspector({
  onInspectProject,
  onSelectFilter,
  onToggleXray,
}) {
  const [history, setHistory] = useState([
    {
      cmd: "whoami",
      out: STATIC_COMMANDS.whoami(),
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    if (cmd === "xray") {
      onToggleXray?.();
      setHistory((prev) => [
        ...prev,
        { cmd, out: ["Toggled CEH X-Ray security audit overlay."] },
      ]);
      return;
    }

    if (cmd.startsWith("inspect ")) {
      const target = cmd.replace("inspect ", "").trim();
      const match = PROJECTS.find(
        (p) =>
          p.id.toLowerCase().includes(target) ||
          p.title.toLowerCase().includes(target)
      );
      if (match) {
        onInspectProject?.(match.id);
        setHistory((prev) => [
          ...prev,
          {
            cmd,
            out: [
              `Opening System Inspector for ${match.title} (${match.status})...`,
              `Stack: ${match.tech.join(", ")}`,
            ],
          },
        ]);
      } else {
        setHistory((prev) => [
          ...prev,
          {
            cmd,
            out: [
              `Project not found: "${target}". Try: inspect tme-insight, inspect strata, inspect rag`,
            ],
          },
        ]);
      }
      return;
    }

    if (cmd.startsWith("lens ")) {
      const arg = cmd.replace("lens ", "").trim();
      const map = {
        all: "All",
        ai: "AI / ML",
        ml: "AI / ML",
        security: "Security",
        sec: "Security",
        cloud: "Cloud & Networking",
        net: "Cloud & Networking",
      };
      const resolved = map[arg];
      if (resolved) {
        onSelectFilter?.(resolved);
        setHistory((prev) => [
          ...prev,
          { cmd, out: [`Project filter set to [${resolved}]. Scrolled to #projects.`] },
        ]);
      } else {
        setHistory((prev) => [
          ...prev,
          { cmd, out: [`Unknown lens "${arg}". Use: all, ai, security, cloud.`] },
        ]);
      }
      return;
    }

    const handler = STATIC_COMMANDS[cmd];
    const out = handler
      ? handler()
      : [`zsh: command not found: ${cmd}. Type "help" for available commands.`];
    setHistory((prev) => [...prev, { cmd, out }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
          <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>zubair@islamabad:~</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_CMDS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => runCommand(q)}
              className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Output Area */}
      <div
        ref={scrollRef}
        className="h-60 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
      >
        {history.map((entry, idx) => (
          <div key={idx} className="mb-3 last:mb-0">
            <div className="flex items-center gap-2 text-[var(--text)]">
              <span className="text-[var(--accent)]">$</span>
              <span>{entry.cmd}</span>
            </div>
            <div className="mt-1 space-y-0.5 whitespace-pre-wrap text-[var(--text-muted)]">
              {entry.out.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Input Line */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 font-mono text-xs"
      >
        <span className="text-[var(--accent)]">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Try "inspect strata", "lens security", "xray", or "help"...'
          aria-label="Interactive portfolio terminal input"
          className="w-full bg-transparent text-[var(--text)] placeholder-[var(--text-faint)] outline-none"
        />
        <span className="caret h-3.5 w-1.5 bg-[var(--accent)]" aria-hidden="true" />
      </form>
    </div>
  );
}
