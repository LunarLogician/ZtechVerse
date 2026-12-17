import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowDownRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  FOCUS_ACCENTS,
  FOCUS_FILTERS,
  FocusFilter,
  PROFILE,
  TOPOLOGY_EDGES,
  TOPOLOGY_NODES,
} from '../data/ztechverseData';
import { RefractiveShaderCanvas } from './RefractiveShaderCanvas';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  activeFocus: FocusFilter;
  onSelectFocus: (focus: FocusFilter) => void;
  onNavigateSection: (sectionId: string) => void;
  onInspectProject: (projectId: string) => void;
}

const nodeById = Object.fromEntries(TOPOLOGY_NODES.map((n) => [n.id, n]));

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeFocus,
  onSelectFocus,
  onNavigateSection,
  onInspectProject,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const accent = FOCUS_ACCENTS[activeFocus];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger-line', {
        yPercent: 108,
        opacity: 0,
        duration: 1.1,
        stagger: 0.08,
        ease: 'power4.out',
        delay: 0.08,
      });

      gsap.from('.hero-meta-fade', {
        y: 16,
        opacity: 0,
        duration: 0.85,
        stagger: 0.07,
        ease: 'power3.out',
        delay: 0.35,
      });

      gsap.from('.hero-prism-plate', {
        scale: 0.95,
        opacity: 0,
        duration: 1.15,
        ease: 'expo.out',
        delay: 0.22,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const isEdgeLinked = (a: string, b: string) =>
    Boolean(hoveredNode && (a === hoveredNode || b === hoveredNode));

  const isNodeActive = (id: string) =>
    !hoveredNode ||
    id === hoveredNode ||
    TOPOLOGY_EDGES.some(
      ([a, b]) => (a === hoveredNode && b === id) || (b === hoveredNode && a === id)
    );

  return (
    <section
      id="hero"
      ref={heroRef}
      style={{
        position: 'relative',
        minHeight: 'min(100vh, 980px)',
        paddingTop: '64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--hairline-dark)',
        overflow: 'hidden',
      }}
    >
      {/* Real-time WebGL Fluted Glass & Caustic Light-Field */}
      <RefractiveShaderCanvas accentRgb={accent.rgb} />

      <div
        className="arch-container"
        style={{ position: 'relative', zIndex: 2, flex: 1, display: 'flex', flexDirection: 'column' }}
      >
        <div
          className="arch-frame"
          style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
        >
          {/* Top Status & Domain Filter Lens Ribbon */}
          <div
            className="hero-meta-fade"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.65rem',
              padding: '0.78rem 1.25rem',
              borderBottom: '1px solid var(--hairline-dark)',
              background: 'rgba(8, 8, 10, 0.54)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minWidth: 0 }}>
              <span
                className="status-dot"
                style={{
                  background: accent.hex,
                  boxShadow: `0 0 12px ${accent.hex}`,
                  flexShrink: 0,
                }}
              />
              <span className="mono-tag" style={{ color: 'var(--ink-ivory)' }}>
                {PROFILE.handle} // CEH CERTIFIED · OPEN TO ROLES
              </span>
            </div>

            <div role="tablist" aria-label="Domain Focus Lens" className="lens-ribbon">
              <span
                className="mono-tag hide-mobile"
                style={{ color: 'var(--ink-muted)', marginRight: '0.35rem' }}
              >
                FOCUS LENS:
              </span>
              {FOCUS_FILTERS.map((f, idx) => {
                const active = f === activeFocus;
                const fHex = FOCUS_ACCENTS[f].hex;
                return (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    data-cursor="FILTER"
                    onClick={() => onSelectFocus(f)}
                    style={{
                      padding: '0.3rem 0.62rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      border: active ? `1px solid ${fHex}` : '1px solid var(--hairline-dark)',
                      background: active ? 'rgba(244, 240, 232, 0.1)' : 'rgba(8, 8, 10, 0.45)',
                      color: active ? 'var(--ink-ivory)' : 'var(--ink-titanium)',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    <span style={{ color: fHex, marginRight: '0.28rem' }}>0{idx + 1}</span>
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric 7 / 5 Architectural Hero Spread */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
              gap: 'clamp(1.35rem, 2.4vw, 2.5rem)',
              padding: 'clamp(1.65rem, 3.4vh, 3rem) clamp(1.15rem, 2.4vw, 2.5rem)',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            <span className="crosshair tl" />
            <span className="crosshair tr" />

            {/* Left 7 Columns: Identity Badge + Monumental Asymmetric Typography + Direct Channels */}
            <div className="hero-col-copy" style={{ gridColumn: 'span 7' }}>
              <div
                className="hero-meta-fade"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  marginBottom: '1.15rem',
                }}
              >
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.name}
                  style={{
                    width: '52px',
                    height: '52px',
                    objectFit: 'cover',
                    border: `1px solid ${accent.hex}`,
                    padding: '2px',
                    background: '#0B0B0F',
                  }}
                />
                <div>
                  <div
                    className="mono-tag"
                    style={{
                      color: accent.hex,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <ShieldCheck size={13} />
                    <span>{accent.tagline}</span>
                  </div>
                  <div
                    className="mono-tag"
                    style={{
                      color: 'var(--ink-titanium)',
                      marginTop: '0.22rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.65rem',
                    }}
                  >
                    <MapPin size={11} />
                    <span>
                      {PROFILE.location} · Founder @ {PROFILE.agency.name}
                    </span>
                  </div>
                </div>
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: 'clamp(2.35rem, 5.2vw, 5.15rem)',
                  lineHeight: 0.96,
                  letterSpacing: '-0.04em',
                  color: 'var(--ink-ivory)',
                  marginBottom: '1.25rem',
                }}
              >
                <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.05em' }}>
                  <span className="hero-stagger-line" style={{ display: 'block' }}>
                    MUHAMMAD
                  </span>
                </span>
                <span
                  style={{
                    display: 'block',
                    overflow: 'hidden',
                    paddingBottom: '0.07em',
                    paddingLeft: 'clamp(0rem, 2.6vw, 3rem)',
                  }}
                >
                  <span className="hero-stagger-line" style={{ display: 'block' }}>
                    <span
                      className="serif-accent"
                      style={{
                        fontWeight: 400,
                        fontSize: '1.08em',
                        color: 'var(--ink-titanium)',
                        marginRight: '0.24em',
                      }}
                    >
                      Zubair —
                    </span>
                    AI, SECURITY
                  </span>
                </span>
                <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.05em' }}>
                  <span
                    className="hero-stagger-line"
                    style={{ display: 'flex', alignItems: 'baseline', gap: '0.28em', flexWrap: 'wrap' }}
                  >
                    <span>&amp; BACKEND</span>
                    <span
                      className="serif-accent"
                      style={{
                        color: accent.hex,
                        fontSize: '1.12em',
                        transition: 'color 0.4s ease',
                      }}
                    >
                      systems.
                    </span>
                  </span>
                </span>
              </h1>

              <p
                className="hero-meta-fade"
                style={{
                  fontSize: 'clamp(0.96rem, 1.15vw, 1.08rem)',
                  lineHeight: 1.65,
                  color: 'var(--ink-titanium)',
                  maxWidth: '56ch',
                  marginBottom: '1.65rem',
                }}
              >
                {PROFILE.heroThesis}
              </p>

              {/* Primary & Secondary CTAs + Social / Copy Email */}
              <div
                className="hero-meta-fade"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                <a
                  href={PROFILE.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN PDF"
                  className="mag-btn mag-btn-primary"
                >
                  <span className="mag-btn-inner">
                    <FileText size={16} />
                    <span>View Résumé</span>
                  </span>
                </a>

                <MagneticButton
                  variant="secondary"
                  cursorLabel="EXPLORE"
                  onClick={() => onNavigateSection('systems')}
                >
                  <span>Case Files [06]</span>
                  <ArrowDownRight size={16} />
                </MagneticButton>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GITHUB"
                  aria-label="GitHub LunarLogician"
                  style={{
                    padding: '0.92rem 1rem',
                    border: '1px solid var(--hairline-dark-strong)',
                    background: 'rgba(244,240,232,0.03)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                  className="mono-tag"
                >
                  <Github size={14} />
                  <span className="hide-mobile">GitHub</span>
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="LINKEDIN"
                  aria-label="LinkedIn Muhammad Zubair"
                  style={{
                    padding: '0.92rem 1rem',
                    border: '1px solid var(--hairline-dark-strong)',
                    background: 'rgba(244,240,232,0.03)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                  className="mono-tag"
                >
                  <Linkedin size={14} />
                  <span className="hide-mobile">LinkedIn</span>
                </a>

                <button
                  type="button"
                  data-cursor="COPY"
                  onClick={copyEmail}
                  className="mono-tag"
                  style={{
                    padding: '0.92rem 1rem',
                    border: '1px solid var(--hairline-dark)',
                    background: 'rgba(244,240,232,0.02)',
                    color: copied ? accent.hex : 'var(--ink-titanium)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? 'COPIED' : PROFILE.email}</span>
                </button>
              </div>
            </div>

            {/* Right 5 Columns: Interactive Live Packet Topology Map inside Architectural Plate */}
            <div className="hero-col-visual" style={{ gridColumn: 'span 5' }}>
              <div
                className="hero-prism-plate"
                style={{
                  position: 'relative',
                  border: '1px solid var(--hairline-dark-strong)',
                  background: 'rgba(11, 11, 15, 0.9)',
                  backdropFilter: 'blur(10px)',
                  padding: '0.9rem',
                }}
              >
                <span className="crosshair tl" />
                <span className="crosshair tr" />
                <span className="crosshair bl" />
                <span className="crosshair br" />

                <div
                  className="mono-tag"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    color: 'var(--ink-titanium)',
                    paddingBottom: '0.6rem',
                    marginBottom: '0.5rem',
                    borderBottom: '1px solid var(--hairline-dark)',
                    fontSize: '0.62rem',
                  }}
                >
                  <span>TOPOLOGY // SYSTEMS &amp; CREDENTIALS</span>
                  <span style={{ color: accent.hex }}>CLICK NODE TO INSPECT ↗</span>
                </div>

                {/* Live Interactive SVG Topology Map from ZtechVerse */}
                <div style={{ background: '#07070A', border: '1px solid var(--hairline-dark)' }}>
                  <svg
                    viewBox="0 0 600 560"
                    style={{ width: '100%', height: 'auto', display: 'block', userSelect: 'none' }}
                    role="img"
                    aria-label="Interactive network topology connecting Muhammad Zubair's AI/ML, Security, and Cloud systems"
                  >
                    {/* Edges */}
                    {TOPOLOGY_EDGES.map(([a, b], i) => {
                      const A = nodeById[a];
                      const B = nodeById[b];
                      const linked = isEdgeLinked(a, b);
                      const dashed =
                        (a === 'ai' && b === 'sec') || (a === 'strata' && b === 'net');
                      return (
                        <line
                          key={`edge-${i}`}
                          x1={A.x}
                          y1={A.y}
                          x2={B.x}
                          y2={B.y}
                          stroke={linked ? accent.hex : 'rgba(244,240,232,0.18)'}
                          strokeWidth={linked ? 1.8 : 1}
                          strokeDasharray={dashed ? '4 5' : undefined}
                          opacity={hoveredNode && !linked ? 0.3 : 1}
                        />
                      );
                    })}

                    {/* Live Animated Data Packets */}
                    {TOPOLOGY_EDGES.map(([a, b], i) => {
                      const A = nodeById[a];
                      const B = nodeById[b];
                      const path =
                        i % 2 === 0
                          ? `M${A.x},${A.y} L${B.x},${B.y}`
                          : `M${B.x},${B.y} L${A.x},${A.y}`;
                      return (
                        <circle key={`pkt-${i}`} r="2.4" fill={accent.hex}>
                          <animateMotion
                            dur={`${2.5 + (i % 5) * 0.55}s`}
                            begin={`${(i * 0.37) % 2.4}s`}
                            repeatCount="indefinite"
                            path={path}
                          />
                        </circle>
                      );
                    })}

                    {/* Nodes */}
                    {TOPOLOGY_NODES.map((n) => {
                      const active = isNodeActive(n.id);
                      const isHover = hoveredNode === n.id;

                      return (
                        <g
                          key={n.id}
                          data-cursor={n.projectId ? 'INSPECT' : n.focus ? 'FILTER' : 'NODE'}
                          onMouseEnter={() => setHoveredNode(n.id)}
                          onMouseLeave={() => setHoveredNode(null)}
                          onClick={() => {
                            if (n.focus) {
                              onSelectFocus(n.focus);
                              onNavigateSection('systems');
                            } else if (n.projectId) {
                              onInspectProject(n.projectId);
                            } else if (n.sectionId) {
                              onNavigateSection(n.sectionId);
                            }
                          }}
                          opacity={active ? 1 : 0.28}
                          style={{
                            transition: 'opacity 0.2s ease',
                            cursor: n.focus || n.projectId || n.sectionId ? 'pointer' : 'default',
                          }}
                        >
                          <circle
                            cx={n.x}
                            cy={n.y}
                            r={n.type === 'core' ? 42 : 24}
                            fill="transparent"
                          />
                          {n.type === 'core' ? (
                            <>
                              <circle
                                cx={n.x}
                                cy={n.y}
                                r="38"
                                fill="#101016"
                                stroke={accent.hex}
                                strokeWidth="1.6"
                              />
                              <text
                                x={n.x}
                                y={n.y + 4}
                                textAnchor="middle"
                                fill="#F4F0E8"
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '12px',
                                  fontWeight: 600,
                                  letterSpacing: '2px',
                                }}
                              >
                                {n.label}
                              </text>
                            </>
                          ) : n.type === 'hub' ? (
                            <>
                              <circle cx={n.x} cy={n.y} r={isHover ? 9 : 7} fill={accent.hex} />
                              <circle
                                cx={n.x}
                                cy={n.y}
                                r="15"
                                fill="none"
                                stroke={accent.hex}
                                opacity="0.38"
                              />
                              <text
                                x={n.x}
                                y={n.y - 22}
                                textAnchor="middle"
                                fill="#F4F0E8"
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '11px',
                                  fontWeight: 600,
                                  letterSpacing: '1.5px',
                                }}
                              >
                                {n.label}
                              </text>
                            </>
                          ) : (
                            <>
                              <circle
                                cx={n.x}
                                cy={n.y}
                                r={isHover ? 6 : 4.2}
                                fill={isHover ? accent.hex : '#08080A'}
                                stroke={isHover ? accent.hex : '#A09D95'}
                                strokeWidth="1.5"
                              />
                              <text
                                x={n.x}
                                y={n.y + 20}
                                textAnchor="middle"
                                fill={isHover ? '#F4F0E8' : '#A09D95'}
                                style={{
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: '11px',
                                }}
                              >
                                {n.label}
                              </text>
                            </>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* 4 Verified Career Telemetry Stats Footer */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    marginTop: '0.7rem',
                    paddingTop: '0.7rem',
                    borderTop: '1px solid var(--hairline-dark)',
                    gap: '0.45rem',
                  }}
                >
                  {PROFILE.stats.map((st) => (
                    <div key={st.label}>
                      <div
                        className="mono-tag"
                        style={{ fontSize: '0.54rem', color: 'var(--ink-muted)' }}
                      >
                        {st.label}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-subdisplay)',
                          fontWeight: 700,
                          fontSize: '0.92rem',
                          color: 'var(--ink-ivory)',
                          marginTop: '0.12rem',
                        }}
                      >
                        {st.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Architectural Telemetry Marquee */}
          <div
            style={{
              borderTop: '1px solid var(--hairline-dark)',
              background: 'rgba(8, 8, 10, 0.75)',
              overflow: 'hidden',
              padding: '0.8rem 0',
            }}
          >
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2.75rem',
                    paddingRight: '2.75rem',
                  }}
                >
                  {[
                    'CERTIFIED ETHICAL HACKER (CEH)',
                    'PYTORCH & HOVER-NET HISTOPATHOLOGY (90.9% F1)',
                    'SELF-HOSTED PAAS & ZERO-DOWNTIME RELEASE GUARDIAN',
                    'CLIMATEBERT + FINBERT DOCUMENT RAG',
                    'SPRING BOOT & APACHE KAFKA FINTECH APIS',
                    'SUPABASE POSTGRESQL ROW-LEVEL SECURITY',
                    '10,000+ VS CODE MARKETPLACE INSTALLS',
                    '1M+ ENGINEERING VIEWS (@ZUBIFIED)',
                  ].map((item) => (
                    <span
                      key={`${dup}-${item}`}
                      className="mono-tag"
                      style={{
                        color: 'var(--ink-titanium)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.85rem',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <span
                        style={{
                          width: '5px',
                          height: '5px',
                          background: accent.hex,
                          display: 'inline-block',
                        }}
                      />
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .hero-col-copy,
          .hero-col-visual {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </section>
  );
};
