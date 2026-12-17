"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Search,
  ArrowUpRight,
  Copy,
  Check,
  Sun,
  Moon,
  X,
  CornerDownLeft,
} from "lucide-react";
import { PROFILE, PROJECTS } from "../data/resume";

export default function CommandPalette({ open, onClose, onToggleTheme, isLight }) {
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

  const items = useMemo(
    () => [
      { group: "Navigate", label: "About", href: "/#about" },
      { group: "Navigate", label: "Projects", href: "/#projects" },
      { group: "Navigate", label: "Experience & Education", href: "/#experience" },
      { group: "Navigate", label: "Stack", href: "/#stack" },
      ...PROJECTS.map((p) => ({
        group: "Projects",
        label: `${p.title} — ${p.status}`,
        href: p.links.live,
        external: true,
      })),
      {
        group: "Links",
        label: "View Resume (PDF)",
        href: PROFILE.links.resume,
        external: true,
      },
      {
        group: "Links",
        label: "GitHub — LunarLogician",
        href: PROFILE.links.github,
        external: true,
      },
      {
        group: "Links",
        label: "LinkedIn — Muhammad Zubair",
        href: PROFILE.links.linkedin,
        external: true,
      },
      {
        group: "Links",
        label: "ZLab Services",
        href: PROFILE.links.agency,
        external: true,
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 700);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--text-muted)]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or link..."
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder-[var(--text-faint)] outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Close palette"
            className="text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {/* Quick Actions */}
          {!query && (
            <div className="mb-2">
              <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--text-faint)]">
                Quick Actions
              </div>
              <button
                onClick={copyEmail}
                className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-sm text-[var(--text)] hover:bg-[var(--surface-subtle)]"
              >
                <span className="flex items-center gap-2">
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  )}
                  {copied ? "Copied email to clipboard" : `Copy ${PROFILE.email}`}
                </span>
                <span className="font-mono text-[10px] text-[var(--text-faint)]">
                  ACTION
                </span>
              </button>
              <button
                onClick={() => {
                  onToggleTheme();
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-sm text-[var(--text)] hover:bg-[var(--surface-subtle)]"
              >
                <span className="flex items-center gap-2">
                  {isLight ? (
                    <Moon className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  ) : (
                    <Sun className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  )}
                  Switch to {isLight ? "Dark" : "Light"} Mode
                </span>
                <span className="font-mono text-[10px] text-[var(--text-faint)]">
                  THEME
                </span>
              </button>
            </div>
          )}

          {/* Filtered Links */}
          {filtered.length === 0 ? (
            <div className="px-3 py-8 text-center font-mono text-xs text-[var(--text-muted)]">
              No matching commands.
            </div>
          ) : (
            <div className="space-y-0.5">
              {filtered.map((item) => (
                <a
                  key={item.group + item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-md px-2.5 py-2 text-sm text-[var(--text)] hover:bg-[var(--surface-subtle)]"
                >
                  <span className="truncate">{item.label}</span>
                  <span className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-faint)]">
                    {item.group}
                    {item.external ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <CornerDownLeft className="h-3 w-3" />
                    )}
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2 font-mono text-[10px] text-[var(--text-faint)]">
          <span>ESC to close</span>
          <span>ZUBIFIED // CMD</span>
        </div>
      </div>
    </div>
  );
}

