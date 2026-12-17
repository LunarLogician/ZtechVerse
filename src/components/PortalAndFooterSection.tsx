import React, { useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Phone,
} from 'lucide-react';
import { FOCUS_FILTERS, FocusFilter, PROFILE } from '../data/ztechverseData';

interface PortalAndFooterSectionProps {
  accentHex: string;
  activeFocus: FocusFilter;
  onSelectFocus: (focus: FocusFilter) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const PortalAndFooterSection: React.FC<PortalAndFooterSectionProps> = ({
  accentHex,
  activeFocus,
  onSelectFocus,
  onNavigateSection,
}) => {
  const portalRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [copied, setCopied] = useState(false);

  const handlePortalMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = portalRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      {/* CHAPTER 07: Cursor-Reactive Optical Aperture Contact & Hiring Portal */}
      <section
        id="contact"
        style={{
          background: 'var(--bg-obsidian)',
          borderBottom: '1px solid var(--hairline-dark)',
          position: 'relative',
        }}
      >
        <div className="arch-container">
          <div
            ref={portalRef}
            onMouseMove={handlePortalMove}
            className="arch-frame"
            style={{
              position: 'relative',
              overflow: 'hidden',
              background: `radial-gradient(650px circle at ${spot.x}% ${spot.y}%, ${accentHex}24, rgba(8,8,10,0) 68%)`,
            }}
          >
            <div className="section-header-rail">
              <span>07 // INITIATE COLLABORATION OR ENGINEERING ROLE</span>
              <span>ISLAMABAD, PK · REMOTE WORLDWIDE</span>
            </div>

            <div
              style={{
                padding: 'clamp(4rem, 9vw, 7.5rem) clamp(1.5rem, 4vw, 3.75rem)',
                display: 'grid',
                gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
                gap: '2.5rem',
                alignItems: 'end',
                position: 'relative',
              }}
            >
              <span className="crosshair tl" />
              <span className="crosshair tr" />
              <span className="crosshair bl" />
              <span className="crosshair br" />

              <div className="portal-col" style={{ gridColumn: 'span 7' }}>
                <div className="mono-tag" style={{ color: accentHex, marginBottom: '1rem' }}>
                  DIRECT CHANNEL // {PROFILE.name.toUpperCase()} ({PROFILE.handle})
                </div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.3rem, 5.2vw, 4.9rem)',
                    fontWeight: 700,
                    lineHeight: 0.98,
                    letterSpacing: '-0.038em',
                  }}
                >
                  Hiring for AI, security, or{' '}
                  <span
                    className="serif-accent"
                    style={{ fontWeight: 400, fontSize: '1.12em', color: accentHex }}
                  >
                    resilient
                  </span>{' '}
                  backend systems?
                </h2>
              </div>

              <div
                className="portal-col"
                style={{
                  gridColumn: 'span 5',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.15rem',
                }}
              >
                <p style={{ color: 'var(--ink-titanium)', fontSize: '0.96rem', lineHeight: 1.65 }}>
                  Available for full-time engineering roles and high-impact client architectures via{' '}
                  <strong style={{ color: 'var(--ink-ivory)' }}>{PROFILE.agency.name}</strong>.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    data-cursor="EMAIL"
                    className="mag-btn mag-btn-primary"
                  >
                    <span className="mag-btn-inner">
                      <Mail size={16} />
                      <span>Email Zubair</span>
                    </span>
                  </a>

                  <a
                    href={PROFILE.links.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="PDF"
                    className="mag-btn mag-btn-secondary"
                  >
                    <span className="mag-btn-inner">
                      <FileText size={16} />
                      <span>Résumé PDF</span>
                    </span>
                  </a>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    paddingTop: '0.5rem',
                  }}
                  className="mono-tag"
                >
                  <button
                    type="button"
                    onClick={copyEmail}
                    style={{
                      color: copied ? accentHex : 'var(--ink-titanium)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied ? 'COPIED TO CLIPBOARD' : PROFILE.email}</span>
                  </button>

                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    style={{
                      color: 'var(--ink-titanium)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                    }}
                  >
                    <Phone size={12} />
                    <span>{PROFILE.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monumental Architectural Colophon Footer */}
      <footer
        role="contentinfo"
        style={{
          background: '#060608',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="arch-container">
          <div className="arch-frame">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
                borderBottom: '1px solid var(--hairline-dark)',
              }}
            >
              {/* Col 1: Identity & Thesis */}
              <div
                className="footer-col"
                style={{
                  gridColumn: 'span 5',
                  padding: 'clamp(2rem, 3.5vw, 3rem)',
                  borderRight: '1px solid var(--hairline-dark)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.75rem',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      letterSpacing: '0.1em',
                      marginBottom: '0.8rem',
                    }}
                  >
                    <span
                      style={{
                        width: '10px',
                        height: '10px',
                        background: accentHex,
                        transform: 'rotate(45deg)',
                        display: 'inline-block',
                      }}
                    />
                    <span>{PROFILE.name.toUpperCase()} // ZTECHVERSE®</span>
                  </div>
                  <p
                    style={{
                      color: 'var(--ink-titanium)',
                      fontSize: '0.88rem',
                      lineHeight: 1.65,
                      maxWidth: '42ch',
                    }}
                  >
                    {PROFILE.summary}
                  </p>
                </div>

                <div className="mono-tag" style={{ color: 'var(--ink-muted)' }}>
                  33.6844° N, 73.0479° E // ISLAMABAD, PAKISTAN · ASIA/KARACHI
                </div>
              </div>

              {/* Col 2: Navigation Directory */}
              <div
                className="footer-col"
                style={{
                  gridColumn: 'span 3',
                  padding: 'clamp(2rem, 3.5vw, 3rem)',
                  borderRight: '1px solid var(--hairline-dark)',
                }}
              >
                <div className="mono-tag" style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
                  PORTFOLIO INDEX
                </div>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
                  {[
                    { id: 'hero', label: '00 / Identity & Topology' },
                    { id: 'systems', label: '01 / Flagship Systems' },
                    { id: 'simulators', label: '02 / Live Simulators' },
                    { id: 'experience', label: '03 / Track Record & BS CS' },
                    { id: 'stack', label: '04 / Technical Stack & CLI' },
                    { id: 'services', label: '05 / ZLab & Freelance' },
                    { id: 'writing', label: '06 / Engineering Essays' },
                  ].map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onNavigateSection(item.id)}
                        style={{ fontSize: '0.88rem', color: 'var(--ink-titanium)' }}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 3: Verified External Channels & Focus Lenses */}
              <div
                className="footer-col"
                style={{
                  gridColumn: 'span 4',
                  padding: 'clamp(2rem, 3.5vw, 3rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.5rem',
                }}
              >
                <div>
                  <div className="mono-tag" style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
                    EXTERNAL CHANNELS
                  </div>
                  <ul style={{ listStyle: 'none', display: 'grid', gap: '0.55rem' }}>
                    {[
                      { label: 'GitHub — @LunarLogician', url: PROFILE.links.github },
                      { label: 'LinkedIn — Muhammad Zubair', url: PROFILE.links.linkedin },
                      { label: 'ZLab Services — Agency', url: PROFILE.links.agency },
                      { label: 'Upwork — Top Rated Plus (100%)', url: PROFILE.links.upwork },
                      { label: 'Fiverr — 5.0★ Seller', url: PROFILE.links.fiverr },
                      { label: 'Download Résumé (PDF)', url: PROFILE.links.resume },
                    ].map((ext) => (
                      <li key={ext.label}>
                        <a
                          href={ext.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: '0.88rem',
                            color: 'var(--ink-titanium)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                          }}
                        >
                          <span>{ext.label}</span>
                          <ArrowUpRight size={13} color={accentHex} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                    {FOCUS_FILTERS.slice(0, 3).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => {
                          onSelectFocus(f);
                          onNavigateSection('systems');
                        }}
                        className="mono-tag"
                        style={{
                          padding: '0.25rem 0.5rem',
                          border:
                            activeFocus === f
                              ? `1px solid ${accentHex}`
                              : '1px solid var(--hairline-dark)',
                          fontSize: '0.58rem',
                          color: activeFocus === f ? accentHex : 'var(--ink-muted)',
                        }}
                      >
                        {f}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    data-cursor="APEX"
                    onClick={() => onNavigateSection('hero')}
                    className="mono-tag"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.6rem 0.95rem',
                      border: '1px solid var(--hairline-dark-strong)',
                      color: 'var(--ink-ivory)',
                    }}
                  >
                    <span>APEX</span>
                    <ArrowUp size={13} />
                  </button>
                </div>
              </div>
            </div>

            {/* Monumental Edge-to-Edge Sculptural Wordmark */}
            <div
              style={{
                padding: 'clamp(1.5rem, 3vw, 2.25rem) clamp(1rem, 2.5vw, 2rem) 1rem',
                overflow: 'hidden',
              }}
            >
              <svg
                viewBox="0 0 1320 190"
                style={{ width: '100%', height: 'auto', display: 'block' }}
                aria-label="ZTECHVERSE Monumental Wordmark"
              >
                <text
                  x="50%"
                  y="156"
                  textAnchor="middle"
                  fill="none"
                  stroke="rgba(244, 240, 232, 0.2)"
                  strokeWidth="1.75"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '164px',
                    letterSpacing: '0.11em',
                  }}
                >
                  ZTECHVERSE®
                </text>
              </svg>

              <div
                className="mono-tag"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--hairline-dark)',
                  color: 'var(--ink-muted)',
                  fontSize: '0.64rem',
                }}
              >
                <span>© {new Date().getFullYear()} MUHAMMAD ZUBAIR (ZUBIFIED) · ALL RIGHTS RESERVED</span>
                <span>CEH CERTIFIED · AI, SECURITY &amp; CLOUD SYSTEMS ARCHITECTURE</span>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 960px) {
            .portal-col,
            .footer-col {
              grid-column: span 12 !important;
              border-right: none !important;
            }
            .footer-col {
              border-bottom: 1px solid var(--hairline-dark);
            }
          }
        `}</style>
      </footer>
    </>
  );
};

