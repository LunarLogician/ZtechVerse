import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Cpu,
  FileText,
  ScanEye,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  FOCUS_ACCENTS,
  FOCUS_FILTERS,
  FocusFilter,
  GROUNDED_QA,
  PROFILE,
  PROJECTS,
} from '../data/ztechverseData';

interface NavigationHUDProps {
  activeFocus: FocusFilter;
  onSelectFocus: (focus: FocusFilter) => void;
  scrollProgress: number;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  onInspectProject: (projectId: string) => void;
  xray: boolean;
  onToggleXray: () => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
}

const NAV_CHAPTERS = [
  { id: 'systems', code: '01', label: 'Systems', note: '6 Flagships + 8 Archive Builds' },
  { id: 'simulators', code: '02', label: 'Simulators', note: 'Live TME, Strata & RAG Engines' },
  { id: 'experience', code: '03', label: 'Track Record', note: 'Experience, BS CS & 13+ Certs' },
  { id: 'stack', code: '04', label: 'Stack & CLI', note: '7 Domains + Interactive Shell' },
  { id: 'services', code: '05', label: 'Services', note: 'ZLab, Upwork 100% & Fiverr 5.0★' },
  { id: 'writing', code: '06', label: 'Writing', note: '6 Engineering & Security Essays' },
];

export const NavigationHUD: React.FC<NavigationHUDProps> = ({
  activeFocus,
  onSelectFocus,
  scrollProgress,
  activeSection,
  onNavigateSection,
  onInspectProject,
  xray,
  onToggleXray,
  commandOpen,
  setCommandOpen,
}) => {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [pktTime, setPktTime] = useState('');
  const [copied, setCopied] = useState(false);

  const accentHex = FOCUS_ACCENTS[activeFocus].hex;

  useEffect(() => {
    const updateClock = () => {
      setPktTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date()) + ' PKT'
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen(!commandOpen);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
        setCurtainOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandOpen, setCommandOpen]);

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
        p.subtitle.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.focus.some((f) => f.toLowerCase().includes(q))
    );
  }, [query]);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <header className="nav-hud" role="banner">
        <div className="nav-hud-inner">
          {/* Left: ZTechVerse Monogram + Live Islamabad Clock */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem', flexShrink: 0 }}>
            <button
              type="button"
              data-cursor="APEX"
              onClick={() => onNavigateSection('hero')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.58rem',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.02rem',
                letterSpacing: '0.1em',
                whiteSpace: 'nowrap',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '10px',
                  height: '10px',
                  background: accentHex,
                  transform: 'rotate(45deg)',
                  transition: 'background-color 0.4s ease',
                  flexShrink: 0,
                }}
              />
              <span>ZTECHVERSE®</span>
            </button>

            <span
              className="mono-tag hide-laptop"
              style={{
                color: 'var(--ink-muted)',
                paddingLeft: '0.9rem',
                borderLeft: '1px solid var(--hairline-dark)',
                whiteSpace: 'nowrap',
              }}
            >
              ISB // {pktTime || '23:15 PKT'}
            </span>
          </div>

          {/* Center: Architectural Portfolio Chapters */}
          <nav
            aria-label="Primary Chapters"
            className="hide-tablet"
            style={{ display: 'flex', alignItems: 'center', gap: '0.18rem' }}
          >
            {NAV_CHAPTERS.map((chap) => {
              const isActive = activeSection === chap.id;
              return (
                <button
                  key={chap.id}
                  type="button"
                  data-cursor={`GO // ${chap.code}`}
                  onClick={() => onNavigateSection(chap.id)}
                  style={{
                    padding: '0.4rem 0.6rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.67rem',
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    color: isActive ? 'var(--ink-ivory)' : 'var(--ink-titanium)',
                    background: isActive ? 'rgba(244, 240, 232, 0.08)' : 'transparent',
                    border: isActive
                      ? '1px solid var(--hairline-dark-strong)'
                      : '1px solid transparent',
                    transition: 'all 0.25s ease',
                  }}
                >
                  <span style={{ color: accentHex, marginRight: '0.3rem' }}>{chap.code}</span>
                  {chap.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: CEH X-Ray Toggle + ⌘K Q&A + Resume PDF + Index Curtain */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
            <button
              type="button"
              data-cursor="CEH AUDIT"
              aria-pressed={xray}
              onClick={onToggleXray}
              title="Toggle CEH Security Audit Overlay"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.44rem 0.65rem',
                border: xray ? `1px solid ${accentHex}` : '1px solid var(--hairline-dark-strong)',
                background: xray ? 'rgba(255, 77, 28, 0.14)' : 'rgba(244, 240, 232, 0.03)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.66rem',
                letterSpacing: '0.08em',
                color: xray ? accentHex : 'var(--ink-titanium)',
                whiteSpace: 'nowrap',
              }}
            >
              <ScanEye size={13} />
              <span className="hide-mobile">X-RAY</span>
            </button>

            <button
              type="button"
              data-cursor="ASK ⌘K"
              onClick={() => setCommandOpen(true)}
              aria-label="Open Command Palette & Grounded Case-File Q&A"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.44rem 0.65rem',
                border: '1px solid var(--hairline-dark-strong)',
                background: 'rgba(244, 240, 232, 0.03)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.66rem',
                letterSpacing: '0.07em',
                color: 'var(--ink-titanium)',
                whiteSpace: 'nowrap',
              }}
            >
              <Command size={12} />
              <kbd
                style={{
                  padding: '0.08rem 0.3rem',
                  background: 'rgba(244, 240, 232, 0.09)',
                  color: 'var(--ink-ivory)',
                  fontSize: '0.62rem',
                }}
              >
                ⌘K
              </kbd>
            </button>

            <a
              href={PROFILE.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="PDF"
              className="hide-mobile"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.44rem 0.72rem',
                border: '1px solid var(--hairline-dark-strong)',
                background: 'rgba(244, 240, 232, 0.05)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.66rem',
                letterSpacing: '0.09em',
                color: 'var(--ink-ivory)',
                whiteSpace: 'nowrap',
              }}
            >
              <FileText size={12} />
              <span>RÉSUMÉ</span>
            </a>

            <button
              type="button"
              data-cursor="MENU"
              aria-expanded={curtainOpen}
              onClick={() => setCurtainOpen(!curtainOpen)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.45rem 0.8rem',
                border: '1px solid var(--hairline-dark-strong)',
                background: curtainOpen ? 'var(--ink-ivory)' : 'transparent',
                color: curtainOpen ? 'var(--bg-obsidian)' : 'var(--ink-ivory)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.67rem',
                fontWeight: 500,
                letterSpacing: '0.11em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s ease',
              }}
            >
              <span>{curtainOpen ? 'CLOSE' : 'INDEX'}</span>
              <span style={{ color: curtainOpen ? 'var(--bg-obsidian)' : accentHex }}>
                {curtainOpen ? '[×]' : '[+]'}
              </span>
            </button>
          </div>
        </div>

        {/* CEH X-Ray Audit Posture Banner */}
        {xray && (
          <div
            style={{
              borderTop: `1px solid ${accentHex}55`,
              background: 'rgba(18, 16, 14, 0.96)',
              padding: '0.48rem var(--gutter)',
            }}
          >
            <div
              style={{
                maxWidth: 'var(--container-max)',
                margin: '0 auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
              className="mono-tag"
            >
              <span
                style={{
                  color: accentHex,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontWeight: 600,
                }}
              >
                <ShieldCheck size={13} />
                CEH X-RAY SECURITY AUDIT OVERLAY ACTIVE — DEFENSE-IN-DEPTH SPECIMENS EXPOSED
              </span>
              <span style={{ color: 'var(--ink-titanium)', fontSize: '0.62rem' }}>
                POSTURE: ZERO TRACKERS · ZERO THIRD-PARTY COOKIES · RLS &amp; CGROUP HARDENING
              </span>
            </div>
          </div>
        )}

        {/* Hairline Laser Scroll Progress */}
        <div
          className="nav-progress-bar"
          style={{
            width: '100%',
            background: accentHex,
            transform: `scaleX(${Math.max(0.01, Math.min(1, scrollProgress))})`,
          }}
        />
      </header>

      {/* Full-Viewport Asymmetric Index Curtain */}
      {curtainOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ZTechVerse Directory"
          style={{
            position: 'fixed',
            inset: 0,
            top: '64px',
            zIndex: 995,
            background: 'rgba(8, 8, 10, 0.97)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid var(--hairline-dark)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              padding: 'clamp(2rem, 4vw, 4rem)',
              borderRight: '1px solid var(--hairline-dark)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '2rem',
            }}
          >
            <div>
              <div className="mono-tag" style={{ color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
                DIRECTORY // MUHAMMAD ZUBAIR ({PROFILE.handle})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {NAV_CHAPTERS.map((chap) => (
                  <button
                    key={chap.id}
                    type="button"
                    data-cursor="JUMP"
                    onClick={() => {
                      setCurtainOpen(false);
                      onNavigateSection(chap.id);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      padding: '1.05rem 0',
                      borderBottom: '1px solid var(--hairline-dark)',
                      textAlign: 'left',
                      gap: '1rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem' }}>
                      <span className="mono-tag" style={{ color: accentHex, minWidth: '28px' }}>
                        {chap.code}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 'clamp(1.5rem, 2.8vw, 2.35rem)',
                          fontWeight: 700,
                          letterSpacing: '-0.03em',
                        }}
                      >
                        {chap.label}
                      </span>
                    </div>
                    <span className="mono-tag hide-mobile" style={{ color: 'var(--ink-titanium)' }}>
                      {chap.note} ↗
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div
              className="mono-tag"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '1rem',
                color: 'var(--ink-muted)',
              }}
            >
              <span>ISLAMABAD, PAKISTAN // {PROFILE.phone}</span>
              <span>{PROFILE.email}</span>
            </div>
          </div>

          <div
            style={{
              padding: 'clamp(2rem, 4vw, 4rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '2rem',
            }}
          >
            <div>
              <div className="mono-tag" style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
                ENGINEERING DOMAIN LENS // FILTER CASE FILES
              </div>
              <div style={{ display: 'grid', gap: '0.55rem', marginBottom: '2rem' }}>
                {FOCUS_FILTERS.map((f) => {
                  const selected = f === activeFocus;
                  const fHex = FOCUS_ACCENTS[f].hex;
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => {
                        onSelectFocus(f);
                        setCurtainOpen(false);
                        onNavigateSection('systems');
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.9rem 1.15rem',
                        border: selected
                          ? `1px solid ${fHex}`
                          : '1px solid var(--hairline-dark)',
                        background: selected
                          ? 'rgba(244, 240, 232, 0.06)'
                          : 'rgba(244, 240, 232, 0.015)',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ fontFamily: 'var(--font-subdisplay)', fontWeight: 600 }}>
                        {f}
                      </span>
                      <span className="mono-tag" style={{ color: fHex }}>
                        {selected ? 'ACTIVE ●' : 'FILTER →'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mono-tag" style={{ color: 'var(--ink-muted)', marginBottom: '0.85rem' }}>
                VERIFIED PROFILES &amp; CHANNELS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                {[
                  { label: 'Résumé PDF', url: PROFILE.links.resume },
                  { label: 'GitHub (@LunarLogician)', url: PROFILE.links.github },
                  { label: 'LinkedIn', url: PROFILE.links.linkedin },
                  { label: 'ZLab Services', url: PROFILE.links.agency },
                  { label: 'Upwork (100% JSS)', url: PROFILE.links.upwork },
                  { label: 'Fiverr (5.0★)', url: PROFILE.links.fiverr },
                ].map((ext) => (
                  <a
                    key={ext.label}
                    href={ext.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-tag"
                    style={{
                      padding: '0.55rem 0.85rem',
                      border: '1px solid var(--hairline-dark-strong)',
                      color: 'var(--ink-ivory)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <span>{ext.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </div>

            <div
              style={{
                padding: '1.35rem',
                border: '1px solid var(--hairline-dark-strong)',
                background: 'var(--bg-obsidian-elevated)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <div className="mono-tag" style={{ color: accentHex }}>
                  DIRECT DISPATCH
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '0.2rem' }}>
                  {PROFILE.email}
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="mono-tag"
                style={{
                  padding: '0.7rem 1.1rem',
                  background: 'var(--ink-ivory)',
                  color: 'var(--bg-obsidian)',
                  fontWeight: 600,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? 'COPIED' : 'COPY EMAIL'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grounded Case-File Q&A + Command Palette (⌘K) */}
      {commandOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="ZTechVerse Command Palette & Case-File Q&A"
          onClick={() => setCommandOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1200,
            background: 'rgba(5, 5, 7, 0.84)',
            backdropFilter: 'blur(14px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: 'clamp(4rem, 9vh, 7rem) 1rem 2rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '680px',
              background: '#0E0E13',
              border: '1px solid var(--hairline-dark-strong)',
              boxShadow: '0 32px 90px rgba(0, 0, 0, 0.78)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem 1.25rem',
                borderBottom: '1px solid var(--hairline-dark)',
              }}
            >
              <Search size={16} color={accentHex} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search systems ("Strata", "Kafka", "PyTorch") or ask ("Why not YOLO?", "rollback")...'
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--ink-ivory)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                }}
              />
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                aria-label="Close palette"
                style={{ color: 'var(--ink-muted)' }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ maxHeight: '64vh', overflowY: 'auto', padding: '0.9rem' }}>
              {/* Quick Actions */}
              {!query && (
                <div style={{ marginBottom: '1rem' }}>
                  <div
                    className="mono-tag"
                    style={{ color: 'var(--ink-muted)', padding: '0.25rem 0.4rem 0.5rem' }}
                  >
                    QUICK ACTIONS
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                      gap: '0.45rem',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onToggleXray();
                        setCommandOpen(false);
                      }}
                      style={{
                        padding: '0.65rem 0.85rem',
                        border: '1px solid var(--hairline-dark)',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.55rem',
                        fontSize: '0.84rem',
                      }}
                    >
                      <ShieldCheck size={14} color={accentHex} />
                      <span>{xray ? 'Disable' : 'Enable'} CEH X-Ray Audit</span>
                    </button>

                    <button
                      type="button"
                      onClick={copyEmail}
                      style={{
                        padding: '0.65rem 0.85rem',
                        border: '1px solid var(--hairline-dark)',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.55rem',
                        fontSize: '0.84rem',
                      }}
                    >
                      {copied ? <Check size={14} color={accentHex} /> : <Copy size={14} />}
                      <span>{copied ? 'Copied Email!' : `Copy ${PROFILE.email}`}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Grounded Architectural Q&A */}
              {matchedQA.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  <div
                    className="mono-tag"
                    style={{
                      color: accentHex,
                      padding: '0.25rem 0.4rem 0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <Sparkles size={12} />
                    <span>ASK MY CASE FILES (GROUNDED ARCHITECTURAL Q&amp;A)</span>
                  </div>
                  <div style={{ display: 'grid', gap: '0.55rem' }}>
                    {matchedQA.map((qa) => (
                      <div
                        key={qa.q}
                        style={{
                          padding: '0.9rem 1rem',
                          border: '1px solid var(--hairline-dark)',
                          background: '#09090D',
                        }}
                      >
                        <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: '0.35rem' }}>
                          {qa.q}
                        </div>
                        <p
                          style={{
                            color: 'var(--ink-titanium)',
                            fontSize: '0.8rem',
                            lineHeight: 1.58,
                            marginBottom: '0.6rem',
                          }}
                        >
                          {qa.answer}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span
                            className="mono-tag"
                            style={{
                              fontSize: '0.6rem',
                              color: accentHex,
                              padding: '0.15rem 0.45rem',
                              border: `1px solid ${accentHex}55`,
                            }}
                          >
                            [{qa.citation}]
                          </span>
                          {qa.projectId ? (
                            <button
                              type="button"
                              onClick={() => {
                                onInspectProject(qa.projectId!);
                                setCommandOpen(false);
                              }}
                              className="mono-tag"
                              style={{ fontSize: '0.64rem', color: 'var(--ink-ivory)' }}
                            >
                              INSPECT SYSTEM ↗
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                onNavigateSection(qa.sectionId || 'experience');
                                setCommandOpen(false);
                              }}
                              className="mono-tag"
                              style={{ fontSize: '0.64rem', color: 'var(--ink-ivory)' }}
                            >
                              JUMP TO RECORD ↗
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Systems */}
              {matchedProjects.length > 0 && (
                <div>
                  <div
                    className="mono-tag"
                    style={{ color: 'var(--ink-muted)', padding: '0.4rem 0.4rem 0.5rem' }}
                  >
                    INSPECT SHIPPED SYSTEMS
                  </div>
                  {matchedProjects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onInspectProject(p.id);
                        setCommandOpen(false);
                      }}
                      style={{
                        width: '100%',
                        padding: '0.65rem 0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        textAlign: 'left',
                        borderBottom: '1px solid var(--hairline-dark)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <Cpu size={14} color={accentHex} />
                        <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{p.title}</span>
                        <span className="hide-mobile" style={{ color: 'var(--ink-muted)', fontSize: '0.8rem' }}>
                          — {p.subtitle}
                        </span>
                      </div>
                      <span className="mono-tag" style={{ color: accentHex, fontSize: '0.64rem' }}>
                        INSPECT ↗
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

