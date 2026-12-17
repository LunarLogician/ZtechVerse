import React, { useState } from 'react';
import { ArrowUpRight, Calendar, ChevronDown, Clock, Star, X } from 'lucide-react';
import {
  BLOG_POSTS,
  BlogPostItem,
  CLIENT_TESTIMONIAL,
  FAQS,
  FREELANCE_PLATFORMS,
  PROFILE,
  SERVICES,
} from '../data/ztechverseData';

interface ServicesAndWritingSectionProps {
  accentHex: string;
}

export const ServicesAndWritingSection: React.FC<ServicesAndWritingSectionProps> = ({
  accentHex,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeEssay, setActiveEssay] = useState<BlogPostItem | null>(null);

  return (
    <>
      {/* CHAPTER 05: ZLab Services, Upwork Top Rated Plus, Fiverr 5.0★ & Client Consultation */}
      <section
        id="services"
        style={{
          background: 'var(--bg-obsidian)',
          borderBottom: '1px solid var(--hairline-dark)',
          position: 'relative',
        }}
      >
        <div className="arch-container">
          <div className="arch-frame">
            <div className="section-header-rail">
              <span>05 // ZLAB SERVICES &amp; CLIENT COMMISSIONS</span>
              <span>UPWORK TOP RATED PLUS (100%) · FIVERR 5.0★</span>
            </div>

            {/* Lead Header */}
            <div
              style={{
                padding: 'clamp(2.75rem, 5vw, 4.5rem) clamp(1.25rem, 2.5vw, 2.5rem) 2.25rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
                gap: '2rem',
                alignItems: 'end',
              }}
            >
              <div className="srv-col-full" style={{ gridColumn: 'span 7' }}>
                <div className="mono-tag" style={{ color: accentHex, marginBottom: '0.75rem' }}>
                  COMMISSION PRODUCTION SYSTEMS
                </div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 4.1vw, 3.75rem)',
                    fontWeight: 700,
                    lineHeight: 1.04,
                    letterSpacing: '-0.035em',
                  }}
                >
                  Freelance &amp; agency execution{' '}
                  <span className="serif-accent" style={{ fontWeight: 400, fontSize: '1.12em' }}>
                    without friction.
                  </span>
                </h2>
              </div>

              <div className="srv-col-full" style={{ gridColumn: 'span 5' }}>
                <p style={{ color: 'var(--ink-titanium)', fontSize: '0.95rem', lineHeight: 1.62 }}>
                  Book a free technical consultation directly via{' '}
                  <a
                    href={PROFILE.links.agency}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--ink-ivory)', textDecoration: 'underline' }}
                  >
                    ZLab Services
                  </a>
                  , Upwork, or Fiverr. 40+ delivered client systems with 100% job success.
                </p>
              </div>
            </div>

            {/* Platform Credentials Split + Verified Client Testimonial */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
                borderTop: '1px solid var(--hairline-dark)',
                borderBottom: '1px solid var(--hairline-dark)',
              }}
            >
              {FREELANCE_PLATFORMS.map((plat, idx) => (
                <div
                  key={plat.name}
                  className="srv-plat-col"
                  style={{
                    gridColumn: 'span 4',
                    padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
                    borderRight: '1px solid var(--hairline-dark)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.35rem',
                  }}
                >
                  <div>
                    <div
                      className="mono-tag"
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        color: accentHex,
                        marginBottom: '0.5rem',
                      }}
                    >
                      <span>0{idx + 1} // {plat.name.toUpperCase()}</span>
                      <span>{plat.projects}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
                      {plat.name} — {plat.rating}
                    </h3>
                    <p
                      style={{
                        color: 'var(--ink-titanium)',
                        fontSize: '0.88rem',
                        lineHeight: 1.58,
                        marginTop: '0.4rem',
                      }}
                    >
                      {plat.description}
                    </p>

                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'grid',
                        gap: '0.35rem',
                        marginTop: '1rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: 'var(--ink-ivory)',
                      }}
                    >
                      {plat.features.map((feat) => (
                        <li key={feat}>✓ {feat}</li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={plat.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="BOOK"
                    className="mono-tag"
                    style={{
                      padding: '0.75rem 1.1rem',
                      border: `1px solid ${accentHex}`,
                      color: 'var(--ink-ivory)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>BOOK ON {plat.name.toUpperCase()}</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              ))}

              {/* Verified Client Voice + ZLab Agency Direct */}
              <div
                className="srv-plat-col"
                style={{
                  gridColumn: 'span 4',
                  padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.35rem',
                  background: 'rgba(244, 240, 232, 0.02)',
                }}
              >
                <div>
                  <div
                    className="mono-tag"
                    style={{
                      color: accentHex,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <span>CLIENT PROVENANCE</span>
                    <span style={{ display: 'inline-flex', gap: '2px' }}>
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} size={12} fill={accentHex} color={accentHex} />
                      ))}
                    </span>
                  </div>

                  <blockquote
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.48rem',
                      lineHeight: 1.32,
                      color: 'var(--ink-ivory)',
                    }}
                  >
                    “{CLIENT_TESTIMONIAL.comment}”
                  </blockquote>

                  <div style={{ marginTop: '1rem' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                      {CLIENT_TESTIMONIAL.name}
                    </div>
                    <div className="mono-tag" style={{ color: 'var(--ink-muted)', fontSize: '0.62rem' }}>
                      {CLIENT_TESTIMONIAL.platform} · {CLIENT_TESTIMONIAL.rating}
                    </div>
                  </div>
                </div>

                <a
                  href={PROFILE.links.agency}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="AGENCY"
                  className="mono-tag"
                  style={{
                    padding: '0.75rem 1.1rem',
                    background: 'var(--ink-ivory)',
                    color: 'var(--bg-obsidian)',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>VISIT ZLABSERVICES.SITE</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* 5 Service Architecture Tiers + Interactive FAQ */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
              }}
            >
              <div
                className="srv-col-full"
                style={{
                  gridColumn: 'span 7',
                  borderRight: '1px solid var(--hairline-dark)',
                  padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                }}
              >
                <div className="mono-tag" style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
                  SERVICE ARCHITECTURE &amp; TRANSPARENT SCOPES [05]
                </div>

                <div style={{ borderTop: '1px solid var(--hairline-dark)' }}>
                  {SERVICES.map((srv) => (
                    <div
                      key={srv.code}
                      style={{
                        padding: '1.15rem 0',
                        borderBottom: '1px solid var(--hairline-dark)',
                        display: 'flex',
                        alignItems: 'baseline',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.75rem',
                      }}
                    >
                      <div style={{ maxWidth: '48ch' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <span className="mono-tag" style={{ color: accentHex }}>
                            {srv.code}
                          </span>
                          <h4 style={{ fontFamily: 'var(--font-subdisplay)', fontWeight: 700 }}>
                            {srv.title}
                          </h4>
                        </div>
                        <p
                          style={{
                            color: 'var(--ink-titanium)',
                            fontSize: '0.86rem',
                            lineHeight: 1.55,
                            marginTop: '0.3rem',
                          }}
                        >
                          {srv.description}
                        </p>
                      </div>
                      <span
                        className="mono-tag"
                        style={{
                          color: accentHex,
                          padding: '0.28rem 0.6rem',
                          border: '1px solid var(--hairline-dark-strong)',
                          flexShrink: 0,
                        }}
                      >
                        {srv.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Frequently Asked Questions */}
              <div
                className="srv-col-full"
                style={{
                  gridColumn: 'span 5',
                  padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                }}
              >
                <div className="mono-tag" style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
                  ENGAGEMENT FAQ [03]
                </div>
                <div style={{ borderTop: '1px solid var(--hairline-dark)' }}>
                  {FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={faq.question}
                        style={{ borderBottom: '1px solid var(--hairline-dark)' }}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          style={{
                            width: '100%',
                            padding: '1.15rem 0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem',
                            textAlign: 'left',
                            fontWeight: 600,
                            fontSize: '0.95rem',
                          }}
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            size={16}
                            style={{
                              flexShrink: 0,
                              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.25s ease',
                            }}
                          />
                        </button>
                        {isOpen && (
                          <p
                            style={{
                              paddingBottom: '1.15rem',
                              color: 'var(--ink-titanium)',
                              fontSize: '0.88rem',
                              lineHeight: 1.62,
                            }}
                          >
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 06: Engineering & Business Insights Monograph (6 Blog Essays) */}
      <section
        id="writing"
        style={{
          background: 'var(--bg-obsidian)',
          borderBottom: '1px solid var(--hairline-dark)',
          position: 'relative',
        }}
      >
        <div className="arch-container">
          <div className="arch-frame">
            <div className="section-header-rail">
              <span>06 // ENGINEERING &amp; BUSINESS INSIGHTS MONOGRAPH</span>
              <span>6 TECHNICAL &amp; STRATEGY ESSAYS</span>
            </div>

            <div
              style={{
                padding: 'clamp(2.5rem, 4.5vw, 4rem) clamp(1.25rem, 2.5vw, 2.5rem) 2rem',
              }}
            >
              <div className="mono-tag" style={{ color: accentHex, marginBottom: '0.65rem' }}>
                NOTES FROM PRODUCTION
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.9rem, 3.8vw, 3.35rem)',
                  fontWeight: 700,
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                }}
              >
                Performance, security &amp;{' '}
                <span className="serif-accent" style={{ fontWeight: 400, fontSize: '1.12em' }}>
                  durable systems.
                </span>
              </h2>
            </div>

            <div
              className="essays-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                borderTop: '1px solid var(--hairline-dark)',
              }}
            >
              {BLOG_POSTS.map((post, idx) => (
                <article
                  key={post.id}
                  data-cursor="READ ESSAY"
                  onClick={() => setActiveEssay(post)}
                  style={{
                    padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
                    borderRight:
                      (idx + 1) % 3 !== 0 ? '1px solid var(--hairline-dark)' : 'none',
                    borderBottom: idx < 3 ? '1px solid var(--hairline-dark)' : 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.25rem',
                    transition: 'background-color 0.25s ease',
                  }}
                  className="essay-card"
                >
                  <div>
                    <div
                      className="mono-tag"
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '0.75rem',
                        color: accentHex,
                        marginBottom: '0.75rem',
                      }}
                    >
                      <span>
                        {post.code} · {post.category}
                      </span>
                      <span style={{ color: 'var(--ink-muted)', flexShrink: 0, whiteSpace: 'nowrap' }}>
                        {post.readTime}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-subdisplay)',
                        fontSize: '1.18rem',
                        fontWeight: 700,
                        lineHeight: 1.32,
                        marginBottom: '0.6rem',
                      }}
                    >
                      {post.title}
                    </h3>

                    <p
                      style={{
                        color: 'var(--ink-titanium)',
                        fontSize: '0.88rem',
                        lineHeight: 1.6,
                      }}
                    >
                      {post.excerpt}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '0.85rem',
                      borderTop: '1px solid var(--hairline-dark)',
                    }}
                    className="mono-tag"
                  >
                    <span style={{ color: 'var(--ink-muted)' }}>{post.date}</span>
                    <span style={{ color: 'var(--ink-ivory)' }}>READ MONOGRAPH ↗</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Essay Reader Modal */}
      {activeEssay && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeEssay.title}
          onClick={() => setActiveEssay(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1300,
            background: 'rgba(5, 5, 7, 0.88)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '740px',
              background: '#0E0E13',
              border: '1px solid var(--hairline-dark-strong)',
              padding: 'clamp(1.75rem, 3.8vw, 2.75rem)',
              maxHeight: '88vh',
              overflowY: 'auto',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: '1rem',
                marginBottom: '1.5rem',
                borderBottom: '1px solid var(--hairline-dark)',
              }}
            >
              <span className="mono-tag" style={{ color: accentHex }}>
                {activeEssay.code} // {activeEssay.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveEssay(null)}
                aria-label="Close essay"
                style={{ color: 'var(--ink-titanium)' }}
              >
                <X size={18} />
              </button>
            </div>

            <div
              className="mono-tag"
              style={{
                display: 'flex',
                gap: '1.25rem',
                color: 'var(--ink-muted)',
                marginBottom: '1rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={12} /> {activeEssay.date}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <Clock size={12} /> {activeEssay.readTime}
              </span>
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)',
                fontWeight: 700,
                lineHeight: 1.18,
                marginBottom: '1.35rem',
              }}
            >
              {activeEssay.title}
            </h3>

            <p
              style={{
                color: 'var(--ink-ivory)',
                fontSize: '1.04rem',
                lineHeight: 1.78,
                opacity: 0.92,
                marginBottom: '1.75rem',
              }}
            >
              {activeEssay.fullContent}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {activeEssay.tags.map((tag) => (
                <span
                  key={tag}
                  className="mono-tag"
                  style={{
                    padding: '0.3rem 0.65rem',
                    border: `1px solid ${accentHex}`,
                    color: accentHex,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .essay-card:hover {
          background-color: rgba(244, 240, 232, 0.03);
        }
        @media (max-width: 960px) {
          .srv-col-full,
          .srv-plat-col {
            grid-column: span 12 !important;
            border-right: none !important;
          }
          .srv-plat-col {
            border-bottom: 1px solid var(--hairline-dark);
          }
          .essays-grid {
            grid-template-columns: 1fr !important;
          }
          .essay-card {
            border-right: none !important;
            border-bottom: 1px solid var(--hairline-dark) !important;
          }
        }
      `}</style>
    </>
  );
};
