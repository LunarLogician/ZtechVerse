import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Github,
  ShieldCheck,
} from 'lucide-react';
import {
  ARCHIVE_PROJECTS,
  FOCUS_FILTERS,
  FocusFilter,
  FlagshipProject,
  PROFILE,
  PROJECTS,
  SECURITY_CONTROLS,
} from '../data/ztechverseData';

gsap.registerPlugin(ScrollTrigger);

interface SystemsExhibitionSectionProps {
  activeFocus: FocusFilter;
  onSelectFocus: (focus: FocusFilter) => void;
  accentHex: string;
  xray: boolean;
  onInspectProject: (projectId: string) => void;
}

export const SystemsExhibitionSection: React.FC<SystemsExhibitionSectionProps> = ({
  activeFocus,
  onSelectFocus,
  accentHex,
  xray,
  onInspectProject,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [showArchive, setShowArchive] = useState<boolean>(false);

  const visibleProjects: FlagshipProject[] =
    activeFocus === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.focus.includes(activeFocus));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.case-exhibit-card').forEach((card, idx) => {
        gsap.from(card, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: (idx % 2) * 0.1,
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeFocus]);

  // Asymmetric 12-col cadence: 7 / 5 / 5 / 7 / 7 / 5
  const spans = ['span 7', 'span 5', 'span 5', 'span 7', 'span 7', 'span 5'];

  return (
    <section
      id="systems"
      ref={sectionRef}
      style={{
        position: 'relative',
        borderBottom: '1px solid var(--hairline-dark)',
        background: 'var(--bg-obsidian)',
      }}
    >
      <div className="arch-container">
        <div className="arch-frame">
          <div className="section-header-rail">
            <span>01 // SHIPPED SYSTEMS &amp; ENGINEERING CASE FILES</span>
            <span>
              SHOWING [{visibleProjects.length}] FLAGSHIPS + [{ARCHIVE_PROJECTS.length}] ARCHIVE BUILDS
            </span>
          </div>

          {/* Asymmetric Intro + Domain Filter Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.75rem',
              padding:
                'clamp(2.75rem, 5.5vw, 4.75rem) clamp(1.25rem, 2.5vw, 2.5rem) clamp(1.75rem, 3.5vw, 2.75rem)',
            }}
          >
            <div style={{ maxWidth: '680px' }}>
              <div className="mono-tag" style={{ color: accentHex, marginBottom: '0.75rem' }}>
                PRODUCTION &amp; RESEARCH PORTFOLIO
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 4.2vw, 3.85rem)',
                  fontWeight: 700,
                  lineHeight: 1.02,
                  letterSpacing: '-0.035em',
                }}
              >
                Selected engineering{' '}
                <span className="serif-accent" style={{ fontWeight: 400, fontSize: '1.12em' }}>
                  case files.
                </span>
              </h2>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {FOCUS_FILTERS.map((f) => {
                const active = f === activeFocus;
                return (
                  <button
                    key={f}
                    type="button"
                    data-cursor="FILTER"
                    onClick={() => onSelectFocus(f)}
                    className="mono-tag"
                    style={{
                      padding: '0.52rem 0.9rem',
                      border: active
                        ? `1px solid ${accentHex}`
                        : '1px solid var(--hairline-dark-strong)',
                      background: active ? 'var(--ink-ivory)' : 'rgba(244, 240, 232, 0.025)',
                      color: active ? 'var(--bg-obsidian)' : 'var(--ink-titanium)',
                      fontWeight: active ? 600 : 400,
                      transition: 'all 0.25s ease',
                    }}
                  >
                    {f}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric Flagship Exhibition Matrix */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
              borderTop: '1px solid var(--hairline-dark)',
            }}
          >
            {visibleProjects.map((project, i) => {
              const hasDedicatedRepo =
                project.links.github && project.links.github !== PROFILE.links.github;
              const secControls = SECURITY_CONTROLS[project.id] || [];
              const colSpan =
                visibleProjects.length === 1 ? 'span 12' : spans[i % spans.length];

              return (
                <article
                  key={project.id}
                  id={project.id}
                  className="case-exhibit-card"
                  style={{
                    gridColumn: colSpan,
                    padding: 'clamp(1.35rem, 2.4vw, 2.25rem)',
                    borderRight:
                      visibleProjects.length > 1 && i % 2 === 0
                        ? '1px solid var(--hairline-dark)'
                        : 'none',
                    borderBottom: '1px solid var(--hairline-dark)',
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.25rem',
                    background: xray ? 'rgba(255, 77, 28, 0.02)' : 'transparent',
                    transition: 'background-color 0.35s ease',
                  }}
                >
                  <span className="crosshair tl" />

                  <div>
                    {/* Top Telemetry Row */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                        marginBottom: '1rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        <span className="mono-tag" style={{ color: accentHex }}>
                          {project.index}
                        </span>
                        <span className="mono-tag" style={{ color: 'var(--ink-titanium)' }}>
                          // {project.focus.join(' · ')}
                        </span>
                      </div>
                      <span className="mono-tag" style={{ color: 'var(--ink-muted)' }}>
                        {project.status} · {project.year}
                      </span>
                    </div>

                    {/* Real Media Frame (Image or Autoplay Loop MP4 Video from ZtechVerse!) */}
                    <div
                      data-cursor="INSPECT"
                      onClick={() => onInspectProject(project.id)}
                      className="case-media-frame"
                      style={{
                        position: 'relative',
                        aspectRatio: '16 / 9.6',
                        overflow: 'hidden',
                        border: '1px solid var(--hairline-dark-strong)',
                        background: '#0A0A0E',
                        cursor: 'pointer',
                        marginBottom: '1.25rem',
                      }}
                    >
                      {project.video ? (
                        <video
                          src={project.video}
                          autoPlay
                          muted
                          loop
                          playsInline
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      ) : (
                        <img
                          src={project.image}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                        />
                      )}

                      {project.hasSimulator && (
                        <div
                          className="mono-tag"
                          style={{
                            position: 'absolute',
                            bottom: '0.75rem',
                            right: '0.75rem',
                            padding: '0.3rem 0.6rem',
                            background: 'rgba(8, 8, 10, 0.88)',
                            backdropFilter: 'blur(8px)',
                            border: `1px solid ${accentHex}`,
                            color: 'var(--ink-ivory)',
                            fontSize: '0.6rem',
                          }}
                        >
                          ● INTERACTIVE SIMULATOR READY
                        </div>
                      )}
                    </div>

                    {/* Title & Summary */}
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.35rem, 2vw, 1.75rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.025em',
                        lineHeight: 1.15,
                      }}
                    >
                      {project.title}{' '}
                      <span
                        className="serif-accent"
                        style={{
                          fontWeight: 400,
                          color: 'var(--ink-titanium)',
                          fontSize: '1.05em',
                        }}
                      >
                        — {project.subtitle}
                      </span>
                    </h3>

                    <p
                      style={{
                        color: 'var(--ink-titanium)',
                        fontSize: '0.92rem',
                        lineHeight: 1.62,
                        marginTop: '0.6rem',
                      }}
                    >
                      {project.summary}
                    </p>

                    {/* CEH X-Ray Security Controls Overlay */}
                    {xray && secControls.length > 0 && (
                      <div
                        style={{
                          marginTop: '0.95rem',
                          padding: '0.85rem 1rem',
                          border: `1px solid ${accentHex}66`,
                          background: 'rgba(255, 77, 28, 0.07)',
                        }}
                      >
                        <div
                          className="mono-tag"
                          style={{
                            color: accentHex,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            marginBottom: '0.45rem',
                            fontWeight: 600,
                          }}
                        >
                          <ShieldCheck size={13} />
                          <span>CEH SECURITY &amp; RELIABILITY CONTROLS</span>
                        </div>
                        <ul
                          style={{
                            listStyle: 'none',
                            display: 'grid',
                            gap: '0.3rem',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.72rem',
                            color: 'var(--ink-ivory)',
                          }}
                        >
                          {secControls.map((ctrl) => (
                            <li key={ctrl}>• {ctrl}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Engineering Highlights */}
                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'grid',
                        gap: '0.45rem',
                        marginTop: '0.95rem',
                      }}
                    >
                      {project.highlights.slice(0, 3).map((hl) => (
                        <li
                          key={hl}
                          style={{
                            display: 'flex',
                            gap: '0.6rem',
                            fontSize: '0.84rem',
                            lineHeight: 1.55,
                            color: 'var(--ink-titanium)',
                          }}
                        >
                          <span
                            style={{
                              width: '5px',
                              height: '5px',
                              background: accentHex,
                              marginTop: '0.5rem',
                              flexShrink: 0,
                            }}
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer: Tech Stack Tags + Action Triggers */}
                  <div
                    style={{
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--hairline-dark)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.85rem',
                    }}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="mono-tag"
                          style={{
                            padding: '0.22rem 0.5rem',
                            border: '1px solid var(--hairline-dark)',
                            background: '#0B0B0F',
                            color: 'var(--ink-titanium)',
                            fontSize: '0.63rem',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <button
                        type="button"
                        data-cursor="INSPECT"
                        onClick={() => onInspectProject(project.id)}
                        className="mono-tag"
                        style={{
                          padding: '0.42rem 0.75rem',
                          border: `1px solid ${accentHex}`,
                          color: 'var(--ink-ivory)',
                          background: 'rgba(244,240,232,0.04)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                        }}
                      >
                        <Cpu size={12} color={accentHex} />
                        <span>INSPECT SYSTEM ↗</span>
                      </button>

                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="LIVE"
                          className="mono-tag"
                          style={{
                            padding: '0.42rem 0.65rem',
                            border: '1px solid var(--hairline-dark-strong)',
                            color: 'var(--ink-ivory)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                          }}
                        >
                          <span>LIVE</span>
                          <ArrowUpRight size={12} />
                        </a>
                      )}

                      {hasDedicatedRepo && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="SOURCE"
                          className="mono-tag"
                          style={{
                            padding: '0.42rem 0.65rem',
                            border: '1px solid var(--hairline-dark-strong)',
                            color: 'var(--ink-ivory)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                          }}
                        >
                          <Github size={12} />
                          <span>SOURCE</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Expandable Additional Engineering Archive Ledger (8 Additional ZtechVerse Projects) */}
          <div>
            <button
              type="button"
              data-cursor="ARCHIVE"
              onClick={() => setShowArchive((v) => !v)}
              style={{
                width: '100%',
                padding: '1.25rem clamp(1.25rem, 2.5vw, 2.5rem)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(244, 240, 232, 0.025)',
                borderBottom: showArchive ? '1px solid var(--hairline-dark)' : 'none',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <span className="mono-tag" style={{ color: accentHex }}>
                  ENGINEERING ARCHIVE [08]
                </span>
                <span style={{ fontFamily: 'var(--font-subdisplay)', fontWeight: 600 }}>
                  {showArchive
                    ? 'Hide Early Systems, C++ Engines & Full-Stack Builds'
                    : 'View All 8 Additional Full-Stack, Web3, Socket & C++ Builds'}
                </span>
              </div>
              <ChevronDown
                size={18}
                style={{
                  transform: showArchive ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease',
                }}
              />
            </button>

            {showArchive && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                }}
              >
                {ARCHIVE_PROJECTS.map((arc, idx) => (
                  <div
                    key={arc.code}
                    style={{
                      padding: '1.5rem',
                      borderRight: '1px solid var(--hairline-dark)',
                      borderBottom:
                        idx < ARCHIVE_PROJECTS.length - 2
                          ? '1px solid var(--hairline-dark)'
                          : 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '1rem',
                    }}
                  >
                    <div>
                      <div
                        className="mono-tag"
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          color: accentHex,
                          marginBottom: '0.45rem',
                        }}
                      >
                        <span>{arc.code}</span>
                        <span style={{ color: 'var(--ink-muted)' }}>{arc.category}</span>
                      </div>
                      <h4
                        style={{
                          fontFamily: 'var(--font-subdisplay)',
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          marginBottom: '0.4rem',
                        }}
                      >
                        {arc.title}
                      </h4>
                      <p
                        style={{
                          color: 'var(--ink-titanium)',
                          fontSize: '0.85rem',
                          lineHeight: 1.58,
                        }}
                      >
                        {arc.description}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                      {arc.tech.map((t) => (
                        <span
                          key={t}
                          className="mono-tag"
                          style={{
                            fontSize: '0.6rem',
                            padding: '0.18rem 0.45rem',
                            border: '1px solid var(--hairline-dark)',
                            color: 'var(--ink-muted)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .case-exhibit-card:hover {
          background-color: rgba(244, 240, 232, 0.025) !important;
        }
        .case-exhibit-card:hover .case-media-frame img {
          transform: scale(1.045);
        }
        @media (max-width: 960px) {
          .case-exhibit-card {
            grid-column: span 12 !important;
            border-right: none !important;
          }
        }
      `}</style>
    </section>
  );
};

