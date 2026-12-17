import React from 'react';
import { ArrowUpRight, Award, GraduationCap } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
} from '../data/ztechverseData';

export const ExperienceAndCredentialsSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="paper-chapter"
      style={{
        background: 'var(--bg-paper)',
        color: 'var(--ink-charcoal)',
        borderBottom: '1px solid var(--hairline-light)',
        position: 'relative',
      }}
    >
      <div className="arch-container">
        <div className="arch-frame">
          <div className="section-header-rail">
            <span>03 // PRODUCTION TRACK RECORD, EDUCATION &amp; CREDENTIALS</span>
            <span>ARCHIVAL ALABASTER // #F2EDE3</span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
              position: 'relative',
            }}
          >
            {/* Left 5 Columns: Sticky Education, Credentials & Reach */}
            <div
              className="exp-left"
              style={{
                gridColumn: 'span 5',
                borderRight: '1px solid var(--hairline-light)',
                padding: 'clamp(2rem, 3.8vw, 3.25rem)',
              }}
            >
              <div style={{ position: 'sticky', top: '92px', display: 'grid', gap: '1.75rem' }}>
                <div>
                  <div
                    className="mono-tag"
                    style={{ color: '#C8370D', fontWeight: 600, marginBottom: '0.65rem' }}
                  >
                    VERIFIED PROVENANCE
                  </div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.9rem, 3.1vw, 2.85rem)',
                      fontWeight: 700,
                      lineHeight: 1.04,
                      letterSpacing: '-0.035em',
                    }}
                  >
                    Production rigor &amp;{' '}
                    <span className="serif-accent" style={{ fontWeight: 400, fontSize: '1.14em' }}>
                      certified security.
                    </span>
                  </h2>
                </div>

                {/* Education Block */}
                <div
                  style={{
                    padding: '1.35rem',
                    border: '1px solid var(--hairline-light-strong)',
                    background: 'var(--bg-paper-elevated)',
                  }}
                >
                  <div
                    className="mono-tag"
                    style={{
                      color: '#C8370D',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      marginBottom: '0.55rem',
                    }}
                  >
                    <GraduationCap size={14} />
                    <span>ACADEMIC FOUNDATION</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', fontWeight: 700 }}>
                    {EDUCATION.degree}
                  </h3>
                  <div style={{ color: 'var(--ink-charcoal-secondary)', fontSize: '0.92rem', marginTop: '0.15rem' }}>
                    {EDUCATION.institution}
                  </div>
                  <div className="mono-tag" style={{ color: 'var(--ink-charcoal-muted)', marginTop: '0.25rem' }}>
                    {EDUCATION.period}
                  </div>
                  <p
                    style={{
                      fontSize: '0.84rem',
                      lineHeight: 1.58,
                      color: 'var(--ink-charcoal-secondary)',
                      marginTop: '0.85rem',
                    }}
                  >
                    <strong>Final Year Project:</strong> {EDUCATION.fyp}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.85rem' }}>
                    {EDUCATION.coursework.map((cw) => (
                      <span
                        key={cw}
                        className="mono-tag"
                        style={{
                          fontSize: '0.6rem',
                          padding: '0.2rem 0.48rem',
                          border: '1px solid var(--hairline-light-strong)',
                          color: 'var(--ink-charcoal-secondary)',
                        }}
                      >
                        {cw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 4 Signature Credentials & Reach */}
                <div
                  style={{
                    padding: '1.35rem',
                    border: '1px solid var(--hairline-light-strong)',
                    background: 'var(--bg-paper)',
                  }}
                >
                  <div
                    className="mono-tag"
                    style={{
                      color: '#C8370D',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <Award size={14} />
                    <span>CREDENTIALS &amp; COMMUNITY REACH</span>
                  </div>
                  <div style={{ display: 'grid', gap: '0.7rem' }}>
                    {ACHIEVEMENTS.map((ach, idx) => (
                      <div
                        key={ach.title}
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          justifyContent: 'space-between',
                          gap: '0.75rem',
                          paddingBottom: idx < ACHIEVEMENTS.length - 1 ? '0.7rem' : 0,
                          borderBottom:
                            idx < ACHIEVEMENTS.length - 1
                              ? '1px solid var(--hairline-light)'
                              : 'none',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{ach.title}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--ink-charcoal-muted)' }}>
                            {ach.issuer}
                          </div>
                        </div>
                        <span
                          className="mono-tag"
                          style={{ color: '#C8370D', fontWeight: 700, flexShrink: 0 }}
                        >
                          {ach.metric}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Production Experience Ledger + Verified Certifications Grid */}
            <div
              className="exp-right"
              style={{
                gridColumn: 'span 7',
                padding: 'clamp(2rem, 4.2vw, 3.75rem)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2.5rem',
              }}
            >
              <div>
                <div
                  className="mono-tag"
                  style={{ color: 'var(--ink-charcoal-muted)', marginBottom: '1rem' }}
                >
                  CHRONOLOGICAL ENGINEERING ROLES [06]
                </div>

                <div style={{ borderTop: '1px solid var(--hairline-light-strong)' }}>
                  {EXPERIENCE.map((exp, idx) => (
                    <article
                      key={`${exp.company}-${exp.period}`}
                      style={{
                        padding: '1.6rem 0',
                        borderBottom: '1px solid var(--hairline-light)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'baseline',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          gap: '0.5rem',
                          marginBottom: '0.65rem',
                        }}
                      >
                        <h3
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.22rem',
                            fontWeight: 700,
                          }}
                        >
                          <span className="mono-tag" style={{ color: '#C8370D', marginRight: '0.55rem' }}>
                            0{idx + 1}
                          </span>
                          {exp.role}{' '}
                          <span style={{ fontWeight: 400, color: 'var(--ink-charcoal-muted)' }}>@</span>{' '}
                          {exp.url ? (
                            <a
                              href={exp.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="VISIT"
                              style={{
                                color: '#C8370D',
                                textDecoration: 'underline',
                                textUnderlineOffset: '3px',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.2rem',
                              }}
                            >
                              <span>{exp.company}</span>
                              <ArrowUpRight size={14} />
                            </a>
                          ) : (
                            <span style={{ color: '#C8370D' }}>{exp.company}</span>
                          )}
                        </h3>

                        <span className="mono-tag" style={{ color: 'var(--ink-charcoal-muted)' }}>
                          {exp.period} · {exp.location}
                        </span>
                      </div>

                      <ul
                        style={{
                          listStyle: 'none',
                          display: 'grid',
                          gap: '0.45rem',
                          marginBottom: '0.85rem',
                        }}
                      >
                        {exp.highlights.map((h) => (
                          <li
                            key={h}
                            style={{
                              display: 'flex',
                              gap: '0.6rem',
                              fontSize: '0.93rem',
                              lineHeight: 1.6,
                              color: 'var(--ink-charcoal-secondary)',
                            }}
                          >
                            <span
                              style={{
                                width: '5px',
                                height: '5px',
                                background: '#C8370D',
                                marginTop: '0.55rem',
                                flexShrink: 0,
                              }}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {exp.tech.map((t) => (
                          <span
                            key={t}
                            className="mono-tag"
                            style={{
                              fontSize: '0.62rem',
                              padding: '0.2rem 0.5rem',
                              border: '1px solid var(--hairline-light-strong)',
                              background: 'var(--bg-paper-elevated)',
                              color: 'var(--ink-charcoal)',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Verified Certifications Vault */}
              <div>
                <div
                  className="mono-tag"
                  style={{ color: '#C8370D', fontWeight: 600, marginBottom: '0.95rem' }}
                >
                  CERTIFICATIONS &amp; TECHNICAL HONORS VAULT
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))',
                    borderTop: '1px solid var(--hairline-light-strong)',
                    borderLeft: '1px solid var(--hairline-light-strong)',
                  }}
                >
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      style={{
                        padding: '1.05rem 1.15rem',
                        borderRight: '1px solid var(--hairline-light-strong)',
                        borderBottom: '1px solid var(--hairline-light-strong)',
                        background: 'var(--bg-paper-elevated)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.6rem',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.35 }}>
                          {cert.title}
                        </div>
                        <div
                          style={{
                            fontSize: '0.8rem',
                            color: 'var(--ink-charcoal-secondary)',
                            marginTop: '0.25rem',
                          }}
                        >
                          {cert.issuer}
                        </div>
                      </div>
                      <div
                        className="mono-tag"
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.6rem',
                          color: 'var(--ink-charcoal-muted)',
                        }}
                      >
                        <span style={{ color: '#C8370D', fontWeight: 600 }}>{cert.level}</span>
                        <span>{cert.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .exp-left,
          .exp-right {
            grid-column: span 12 !important;
            border-right: none !important;
          }
          .exp-left {
            border-bottom: 1px solid var(--hairline-light);
          }
        }
      `}</style>
    </section>
  );
};

