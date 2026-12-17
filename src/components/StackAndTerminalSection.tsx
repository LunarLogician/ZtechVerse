import React, { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EXPERIENCE,
  FocusFilter,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILLS,
} from '../data/ztechverseData';

interface StackAndTerminalSectionProps {
  accentHex: string;
  onInspectProject: (projectId: string) => void;
  onSelectFocus: (focus: FocusFilter) => void;
  onNavigateSection: (sectionId: string) => void;
  onToggleXray: () => void;
}

const QUICK_CMDS = [
  'whoami',
  'ls projects',
  'inspect strata',
  'inspect tme-insight',
  'services',
  'xray',
  'help',
];

export const StackAndTerminalSection: React.FC<StackAndTerminalSectionProps> = ({
  accentHex,
  onInspectProject,
  onSelectFocus,
  onNavigateSection,
  onToggleXray,
}) => {
  const [history, setHistory] = useState<{ cmd: string; out: string[] }[]>([
    {
      cmd: 'whoami',
      out: [
        `${PROFILE.name} (${PROFILE.handle}) — ${PROFILE.role}`,
        `Location : ${PROFILE.location} (${PROFILE.timezone})`,
        `Agency   : ${PROFILE.agency.name} (${PROFILE.agency.url})`,
        `Focus    : ${PROFILE.focus.join(' · ')}`,
        `Status   : CEH Certified · Open to AI, Security & Backend engineering roles`,
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cmd === 'xray') {
      onToggleXray();
      setHistory((prev) => [
        ...prev,
        { cmd, out: ['[OK] Toggled CEH X-Ray defense-in-depth security audit overlay.'] },
      ]);
      return;
    }

    if (cmd.startsWith('inspect ')) {
      const target = cmd.replace('inspect ', '').trim();
      const match = PROJECTS.find(
        (p) =>
          p.id.toLowerCase().includes(target) || p.title.toLowerCase().includes(target)
      );
      if (match) {
        onInspectProject(match.id);
        setHistory((prev) => [
          ...prev,
          {
            cmd,
            out: [
              `Opening System Inspector for ${match.title} (${match.status})...`,
              `Stack: ${match.tech.join(', ')}`,
            ],
          },
        ]);
      } else {
        setHistory((prev) => [
          ...prev,
          {
            cmd,
            out: [
              `System not found: "${target}". Try: inspect tme-insight, inspect strata, inspect rag, inspect everlearn`,
            ],
          },
        ]);
      }
      return;
    }

    if (cmd.startsWith('lens ')) {
      const arg = cmd.replace('lens ', '').trim();
      const map: Record<string, FocusFilter> = {
        all: 'All',
        ai: 'AI / ML',
        ml: 'AI / ML',
        security: 'Security',
        sec: 'Security',
        cloud: 'Cloud & Networking',
        net: 'Cloud & Networking',
        backend: 'Backend',
      };
      const resolved = map[arg];
      if (resolved) {
        onSelectFocus(resolved);
        onNavigateSection('systems');
        setHistory((prev) => [
          ...prev,
          { cmd, out: [`Focus lens switched to [${resolved}]. Jumping to #systems.`] },
        ]);
      } else {
        setHistory((prev) => [
          ...prev,
          { cmd, out: [`Unknown lens "${arg}". Valid: all, ai, security, cloud, backend.`] },
        ]);
      }
      return;
    }

    const handlers: Record<string, () => string[]> = {
      help: () => [
        'Available ZTechVerse shell commands:',
        '  whoami                        — profile, handle & availability',
        '  ls projects                   — list all 6 flagship systems',
        '  inspect <system>              — open System Inspector (e.g. inspect strata)',
        '  lens <ai|security|cloud|all>  — filter systems by domain',
        '  xray                          — toggle CEH security audit overlay',
        '  experience                    — chronological engineering roles',
        '  certs                         — certifications & community reach',
        '  services                      — ZLab Services & freelance tiers',
        '  contact                       — email, phone, GitHub, LinkedIn, Upwork',
        '  clear                         — clear terminal buffer',
      ],
      whoami: () => [
        `${PROFILE.name} (${PROFILE.handle}) — ${PROFILE.role}`,
        `Location : ${PROFILE.location}`,
        `Focus    : ${PROFILE.focus.join(' · ')}`,
        `Status   : Open to AI, Security & Backend engineering roles`,
      ],
      'ls projects': () =>
        PROJECTS.map(
          (p, i) =>
            `  0${i + 1}  ${p.id.padEnd(18, ' ')} [${p.focus.join(', ')}]  (${p.year})`
        ),
      experience: () =>
        EXPERIENCE.map(
          (e) => `  ${e.period.padEnd(16, ' ')} ${e.role} @ ${e.company} (${e.location})`
        ),
      certs: () =>
        ACHIEVEMENTS.map((a) => `  • ${a.title} — ${a.metric} (${a.issuer})`),
      services: () =>
        SERVICES.map((s) => `  ${s.code}  ${s.title.padEnd(40, ' ')} ${s.price}`),
      contact: () => [
        `  Email    : ${PROFILE.email}`,
        `  Phone    : ${PROFILE.phone}`,
        `  GitHub   : ${PROFILE.links.github}`,
        `  LinkedIn : ${PROFILE.links.linkedin}`,
        `  Agency   : ${PROFILE.links.agency}`,
        `  Upwork   : ${PROFILE.links.upwork}`,
        `  Resume   : ${PROFILE.links.resume}`,
      ],
    };

    const fn = handlers[cmd];
    setHistory((prev) => [
      ...prev,
      {
        cmd,
        out: fn
          ? fn()
          : [`zsh: command not found: ${cmd}. Type "help" for available commands.`],
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section
      id="stack"
      style={{
        background: 'var(--bg-obsidian)',
        borderBottom: '1px solid var(--hairline-dark)',
        position: 'relative',
      }}
    >
      <div className="arch-container">
        <div className="arch-frame">
          <div className="section-header-rail">
            <span>04 // TECHNICAL STACK MATRIX &amp; INTERACTIVE CLI SHELL</span>
            <span>7 ENGINEERING DOMAINS // ZUBAIR@ISLAMABAD:~</span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
            }}
          >
            {/* Left 6 Columns: 7-Domain Contiguous Hairline Technical Stack */}
            <div
              className="stack-left"
              style={{
                gridColumn: 'span 6',
                borderRight: '1px solid var(--hairline-dark)',
                padding: 'clamp(1.75rem, 3.2vw, 2.75rem)',
              }}
            >
              <div className="mono-tag" style={{ color: accentHex, marginBottom: '0.65rem' }}>
                VERIFIED TOOLING &amp; INFRASTRUCTURE
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.8rem, 3vw, 2.55rem)',
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: '-0.03em',
                  marginBottom: '1.5rem',
                }}
              >
                Stack backed by{' '}
                <span className="serif-accent" style={{ fontWeight: 400, fontSize: '1.12em' }}>
                  shipped proof.
                </span>
              </h2>

              <div style={{ borderTop: '1px solid var(--hairline-dark)' }}>
                {SKILLS.map((row) => (
                  <div
                    key={row.code}
                    style={{
                      padding: '1rem 0',
                      borderBottom: '1px solid var(--hairline-dark)',
                      display: 'grid',
                      gridTemplateColumns: '145px 1fr',
                      gap: '1rem',
                      alignItems: 'baseline',
                    }}
                  >
                    <div>
                      <div className="mono-tag" style={{ color: accentHex, fontWeight: 600 }}>
                        {row.group}
                      </div>
                      {row.proof && row.proof.length > 0 && (
                        <div
                          className="mono-tag"
                          style={{
                            fontSize: '0.58rem',
                            color: 'var(--ink-muted)',
                            marginTop: '0.25rem',
                          }}
                        >
                          PROOF: {row.proof.join(' · ')}
                        </div>
                      )}
                    </div>
                    <div
                      style={{
                        color: 'var(--ink-titanium)',
                        fontSize: '0.88rem',
                        lineHeight: 1.6,
                      }}
                    >
                      {row.items.join('  ·  ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 6 Columns: Live Interactive zubair@islamabad:~ Terminal Inspector */}
            <div
              className="stack-right"
              style={{
                gridColumn: 'span 6',
                padding: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <div>
                <div className="mono-tag" style={{ color: accentHex, marginBottom: '0.65rem' }}>
                  DIRECT SHELL INSPECTION
                </div>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.8rem, 3vw, 2.55rem)',
                    fontWeight: 700,
                    lineHeight: 1.06,
                    letterSpacing: '-0.03em',
                    marginBottom: '1.5rem',
                  }}
                >
                  Query systems via{' '}
                  <span className="serif-accent" style={{ fontWeight: 400, fontSize: '1.12em' }}>
                    interactive CLI.
                  </span>
                </h2>

                <div
                  style={{
                    border: '1px solid var(--hairline-dark-strong)',
                    background: '#0A0A0E',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {/* Terminal Header & Quick Chips */}
                  <div
                    style={{
                      padding: '0.85rem 1.1rem',
                      borderBottom: '1px solid var(--hairline-dark)',
                      background: '#0E0E14',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.65rem',
                    }}
                  >
                    <div
                      className="mono-tag"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        color: 'var(--ink-ivory)',
                      }}
                    >
                      <Terminal size={13} color={accentHex} />
                      <span>zubair@islamabad:~</span>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {QUICK_CMDS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          data-cursor="EXEC"
                          onClick={() => runCommand(q)}
                          className="mono-tag"
                          style={{
                            padding: '0.2rem 0.48rem',
                            border: '1px solid var(--hairline-dark-strong)',
                            background: '#08080A',
                            color: 'var(--ink-titanium)',
                            fontSize: '0.6rem',
                          }}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Terminal Output Log */}
                  <div
                    ref={scrollRef}
                    style={{
                      height: '330px',
                      overflowY: 'auto',
                      padding: '1.15rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      lineHeight: 1.65,
                    }}
                  >
                    {history.map((entry, idx) => (
                      <div key={idx} style={{ marginBottom: '0.95rem' }}>
                        <div style={{ color: 'var(--ink-ivory)' }}>
                          <span style={{ color: accentHex, marginRight: '0.5rem' }}>$</span>
                          <span>{entry.cmd}</span>
                        </div>
                        <div
                          style={{
                            color: 'var(--ink-titanium)',
                            whiteSpace: 'pre-wrap',
                            marginTop: '0.25rem',
                          }}
                        >
                          {entry.out.map((line, li) => (
                            <div key={li}>{line}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Terminal Input Prompt */}
                  <form
                    onSubmit={handleSubmit}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      padding: '0.85rem 1.15rem',
                      borderTop: '1px solid var(--hairline-dark)',
                      background: '#07070A',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                    }}
                  >
                    <span style={{ color: accentHex }}>$</span>
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder='Type "inspect strata", "services", "certs", or "help"...'
                      aria-label="ZTechVerse CLI terminal input"
                      style={{
                        flex: 1,
                        background: 'transparent',
                        border: 'none',
                        outline: 'none',
                        color: 'var(--ink-ivory)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                      }}
                    />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .stack-left,
          .stack-right {
            grid-column: span 12 !important;
            border-right: none !important;
          }
          .stack-left {
            border-bottom: 1px solid var(--hairline-dark);
          }
        }
      `}</style>
    </section>
  );
};

