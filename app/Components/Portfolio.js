"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  FileText,
  MapPin,
  Copy,
  Check,
  Sun,
  Moon,
  ImageIcon,
  ShieldCheck,
  ScanEye,
  Command,
  Cpu,
} from "lucide-react";
import {
  PROFILE,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
  SKILLS,
  ACHIEVEMENTS,
} from "../data/resume";
import ScrambleText from "./site/ScrambleText";
import NetworkMap from "./site/NetworkMap";
import TerminalInspector from "./site/TerminalInspector";
import SystemDrawer, { SECURITY_CONTROLS } from "./site/SystemDrawer";
import CommandPaletteModal from "./site/CommandPaletteModal";

const FILTERS = ["All", "AI / ML", "Security", "Cloud & Networking"];

function ProjectThumb({ project }) {
  if (project.video) {
    return (
      <video
        src={project.video}
        autoPlay
        muted
        loop
        playsInline
        className="aspect-video w-full rounded-lg border border-[var(--border)] object-cover"
      />
    );
  }
  if (project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.image}
        alt={`${project.title} preview`}
        className="aspect-video w-full rounded-lg border border-[var(--border)] object-cover"
      />
    );
  }
  return (
    <div className="relative flex aspect-video w-full flex-col items-center justify-center gap-1.5 overflow-hidden rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text-faint)]">
      <div className="media-placeholder-grid absolute inset-0 opacity-60" />
      <ImageIcon className="relative z-10 h-4 w-4 text-[var(--text-muted)]" />
      <span className="relative z-10 font-mono text-[10px] tracking-wider text-[var(--text-muted)]">
        MEDIA SLOT · /media/{project.id}.png
      </span>
    </div>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [isLight, setIsLight] = useState(false);
  const [xray, setXray] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [inspectedId, setInspectedId] = useState(null);
  const [health, setHealth] = useState({});
  const [copied, setCopied] = useState(false);
  const [pktTime, setPktTime] = useState("");

  useEffect(() => {
    if (localStorage.getItem("zubair-theme") === "light") {
      document.documentElement.classList.add("light");
      setIsLight(true);
    }

    const updateClock = () => {
      setPktTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    updateClock();
    const t = setInterval(updateClock, 15000);

    const onMove = (e) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("keydown", onKey);

    // Fetch live service pulse
    fetch("/api/health")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.services) setHealth(data.services);
      })
      .catch(() => {});

    return () => {
      clearInterval(t);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    document.documentElement.classList.toggle("light", next);
    localStorage.setItem("zubair-theme", next ? "light" : "dark");
  };

  const handleSelectFocus = (nextFilter) => {
    setFilter(nextFilter);
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const visibleProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.focus.includes(filter));

  const inspectedProject = PROJECTS.find((p) => p.id === inspectedId) || null;

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Atmospheric grid + cursor spotlight */}
      <div className="bg-grid pointer-events-none fixed inset-0 z-0" />
      <div className="spotlight pointer-events-none fixed inset-0 z-0" />

      {/* ================================================================
          STICKY MINIMAL TOP BAR
      ================================================================ */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
          <a
            href="#"
            className="flex items-center gap-2.5 font-mono text-xs font-semibold tracking-wider text-[var(--text)]"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span>ZUBAIR</span>
            <span className="hidden text-[var(--text-faint)] sm:inline">
              {"//"} ISB {pktTime || "--:--"} PKT
            </span>
          </a>

          <nav
            className="hidden items-center gap-6 font-mono text-xs text-[var(--text-muted)] md:flex"
            aria-label="Primary navigation"
          >
            <a href="#projects" className="transition-colors hover:text-[var(--text)]">
              01.Projects
            </a>
            <a href="#experience" className="transition-colors hover:text-[var(--text)]">
              02.Experience
            </a>
            <a href="#skills" className="transition-colors hover:text-[var(--text)]">
              03.Stack
            </a>
            <a href="#terminal" className="transition-colors hover:text-[var(--text)]">
              04.Shell
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* CEH X-Ray Audit Mode Toggle */}
            <button
              onClick={() => setXray((v) => !v)}
              aria-pressed={xray}
              title="Toggle CEH Security Audit Overlay"
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition-colors ${
                xray
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              }`}
            >
              <ScanEye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">X-Ray</span>
            </button>

            {/* Cmd+K Palette Trigger */}
            <button
              onClick={() => setCmdOpen(true)}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Résumé</span>
            </a>

            <button
              onClick={toggleTheme}
              aria-label="Toggle light or dark mode"
              className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
            >
              {isLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* X-Ray Security Posture Strip */}
        {xray && (
          <div className="border-t border-[var(--accent)]/30 bg-[var(--accent-soft)] px-5 py-2 font-mono text-[11px] text-[var(--accent)]">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 sm:px-3">
              <span className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="h-3.5 w-3.5" />
                CEH X-RAY AUDIT MODE ACTIVE
              </span>
              <span className="text-[10px] opacity-90">
                POSTURE: Static Edge Prerender · Zero Trackers · Zero Third-Party Cookies · HTTPS/HSTS Ready
              </span>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* ================================================================
            HERO — LEFT: IDENTITY / RIGHT: INTERACTIVE TOPOLOGY MAP
        ================================================================ */}
        <section className="grid grid-cols-1 items-center gap-10 border-b border-[var(--border)] py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/8.jpeg"
                alt="Muhammad Zubair"
                className="h-16 w-16 rounded-full border border-[var(--border-strong)] object-cover"
              />
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  CEH Certified · Open to Roles
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3 w-3" />
                  Islamabad, Pakistan · Remote &amp; On-site
                </p>
              </div>
            </div>

            <h1 className="mt-7 text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[54px] lg:leading-[1.05]">
              <ScrambleText text="Muhammad Zubair" />
            </h1>

            <p className="mt-3 font-mono text-sm text-[var(--accent)]">
              {PROFILE.role}
            </p>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[var(--text-muted)] sm:text-base">
              I engineer systems where{" "}
              <span className="text-[var(--text)]">
                AI, security, and cloud networking
              </span>{" "}
              intersect — clinical vision models that know when to abstain,
              self-hosted PaaS pipelines on AWS EC2 with zero-downtime rollback,
              and Kafka-backed fintech APIs.
            </p>

            {/* Direct links */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--text)] px-4 py-2 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
              >
                <FileText className="h-3.5 w-3.5" />
                View Résumé
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span className="text-[var(--accent)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive Network Topology Map */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/80 p-3 sm:p-4">
              <NetworkMap onSelectFocus={handleSelectFocus} />
            </div>
          </div>
        </section>

        {/* ================================================================
            01. CASE FILES / PROJECTS
        ================================================================ */}
        <section id="projects" className="scroll-mt-20 border-b border-[var(--border)] py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                01 / Systems &amp; Case Files
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                Selected Engineering Work
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {FILTERS.map((f) => {
                const active = filter === f;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                      active
                        ? "bg-[var(--text)] font-semibold text-[var(--bg)]"
                        : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                    }`}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {visibleProjects.map((p, idx) => {
              const hasSource = p.links.github && p.links.github !== PROFILE.links.github;
              const isFeatured = idx < 2 && filter === "All";
              const pulse = health[p.id];
              const secControls = SECURITY_CONTROLS[p.id] || [];

              return (
                <article
                  key={p.id}
                  id={p.id}
                  className={`case-card relative flex flex-col justify-between overflow-hidden rounded-xl border bg-[var(--surface)] p-5 transition-colors sm:p-6 ${
                    xray
                      ? "border-[var(--accent)]/40"
                      : "border-[var(--border)] hover:border-[var(--border-strong)]"
                  } ${isFeatured ? "md:col-span-2 md:grid md:grid-cols-12 md:gap-7" : ""}`}
                >
                  {/* Media slot */}
                  <div className={isFeatured ? "md:col-span-5" : "mb-5"}>
                    <ProjectThumb project={p} />
                  </div>

                  {/* Narrative & specs */}
                  <div className={`flex flex-col justify-between ${isFeatured ? "mt-5 md:col-span-7 md:mt-0" : "flex-1"}`}>
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="uppercase tracking-wider text-[var(--accent)]">
                          {p.focus.join(" · ")}
                        </span>
                        <div className="flex items-center gap-2">
                          {pulse?.ok && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] text-[var(--accent)]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                              {pulse.status} OK · {pulse.ms}ms
                            </span>
                          )}
                          <span className="text-[var(--text-faint)]">
                            {p.status} · {p.year}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-2 text-xl font-bold tracking-tight text-[var(--text)]">
                        {p.title}{" "}
                        <span className="text-sm font-normal text-[var(--text-muted)]">
                          — {p.subtitle}
                        </span>
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {p.summary}
                      </p>

                      {/* X-Ray Security Controls Overlay */}
                      {xray && secControls.length > 0 && (
                        <div className="mt-3 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-3 font-mono text-[11px] text-[var(--accent)]">
                          <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest">
                            <ShieldCheck className="h-3 w-3" />
                            Security &amp; Reliability Controls
                          </div>
                          <ul className="space-y-1 text-[var(--text)]">
                            {secControls.slice(0, 2).map((c) => (
                              <li key={c}>• {c}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {p.highlights.slice(0, isFeatured ? 3 : 2).map((h) => (
                          <li key={h} className="flex gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {p.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3.5 font-mono text-xs">
                        <button
                          type="button"
                          onClick={() => setInspectedId(p.id)}
                          className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
                        >
                          <Cpu className="h-3 w-3" />
                          Inspect System ↗
                        </button>
                        {p.links.live && (
                          <a
                            href={p.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                          >
                            Live
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {hasSource && (
                          <a
                            href={p.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            Source
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================================================================
            02. EXPERIENCE & EDUCATION
        ================================================================ */}
        <section id="experience" className="scroll-mt-20 border-b border-[var(--border)] py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
            02 / Experience &amp; Education
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Production Track Record
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {EXPERIENCE.map((exp) => (
                <div
                  key={exp.company + exp.period}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h3 className="text-base font-semibold text-[var(--text)]">
                      {exp.role}{" "}
                      <span className="font-normal text-[var(--text-faint)]">@</span>{" "}
                      {exp.url ? (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--accent)] hover:underline"
                        >
                          {exp.company} ↗
                        </a>
                      ) : (
                        <span className="text-[var(--accent)]">{exp.company}</span>
                      )}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {exp.period} · {exp.location}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-faint)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Rail: Education & Credentials */}
            <div id="education" className="space-y-4 lg:col-span-4">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
                  Education
                </p>
                <h3 className="mt-2 text-base font-semibold text-[var(--text)]">
                  {EDUCATION.degree}
                </h3>
                <p className="text-sm text-[var(--text-muted)]">
                  {EDUCATION.institution}
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--text-faint)]">
                  {EDUCATION.period}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                  <span className="font-medium text-[var(--text)]">FYP:</span>{" "}
                  {EDUCATION.fyp}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {EDUCATION.coursework.map((c) => (
                    <span
                      key={c}
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
                  Credentials &amp; Reach
                </p>
                <ul className="mt-3 space-y-3">
                  {ACHIEVEMENTS.map((a) => (
                    <li
                      key={a.title}
                      className="flex items-baseline justify-between gap-2 border-b border-[var(--border)] pb-2.5 last:border-none last:pb-0"
                    >
                      <div>
                        <div className="text-sm font-medium text-[var(--text)]">
                          {a.title}
                        </div>
                        <div className="text-xs text-[var(--text-faint)]">
                          {a.issuer}
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-[var(--accent)]">
                        {a.metric}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            03. TECHNICAL STACK & INTERACTIVE SHELL
        ================================================================ */}
        <section id="skills" className="scroll-mt-20 border-b border-[var(--border)] py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                03 / Technical Stack
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)]">
                Tools &amp; Domains
              </h2>

              <dl className="mt-6 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                {SKILLS.map((row) => (
                  <div
                    key={row.group}
                    className="grid grid-cols-1 gap-1.5 px-4 py-3.5 sm:grid-cols-12 sm:items-baseline"
                  >
                    <dt className="font-mono text-xs font-medium text-[var(--accent)] sm:col-span-4">
                      {row.group}
                    </dt>
                    <dd className="text-xs leading-relaxed text-[var(--text-muted)] sm:col-span-8">
                      {row.items.join(" · ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div id="terminal" className="scroll-mt-20 lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                04 / Interactive Shell
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)]">
                Inspect Profile via CLI
              </h2>
              <div className="mt-6">
                <TerminalInspector
                  onInspectProject={(id) => setInspectedId(id)}
                  onSelectFilter={handleSelectFocus}
                  onToggleXray={() => setXray((v) => !v)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            FOOTER
        ================================================================ */}
        <footer className="py-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-base font-semibold text-[var(--text)]">
                Hiring for AI, security, or backend engineering?
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Reach me directly at{" "}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                >
                  {PROFILE.email}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[var(--text-muted)]">
              <a
                href={PROFILE.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text)]"
              >
                Résumé
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text)]"
              >
                GitHub
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--text)]"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text)]"
              >
                <Mail className="h-3.5 w-3.5" />
                Email
              </a>
            </div>
          </div>
          <p className="mt-8 font-mono text-[11px] text-[var(--text-faint)]">
            © {new Date().getFullYear()} Muhammad Zubair · Built with Next.js &amp; Tailwind CSS
          </p>
        </footer>
      </main>

      {/* Slide-Over System Inspector Drawer */}
      <SystemDrawer
        project={inspectedProject}
        onClose={() => setInspectedId(null)}
      />

      {/* Global Cmd+K Command Palette & Grounded Case-File Q&A */}
      <CommandPaletteModal
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onInspectProject={(id) => setInspectedId(id)}
        onSelectFilter={handleSelectFocus}
        onToggleXray={() => setXray((v) => !v)}
        xray={xray}
        onToggleTheme={toggleTheme}
        isLight={isLight}
      />
    </div>
  );
}
