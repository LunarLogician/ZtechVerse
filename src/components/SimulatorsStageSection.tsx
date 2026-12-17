import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Github,
  Moon,
  ShieldAlert,
  ShieldCheck,
  Sun,
  X,
  XCircle,
} from 'lucide-react';
import { FlagshipProject, PROFILE, SECURITY_CONTROLS } from '../data/ztechverseData';

/* ------------------------------------------------------------------ */
/* 1. TME-Insight Clinical Safety & Abstention Gate Simulator          */
/* ------------------------------------------------------------------ */
export const TmeClinicalSimulator: React.FC<{ isLight?: boolean; accentHex: string }> = ({
  isLight = false,
  accentHex,
}) => {
  const [pathologistConfirmed, setPathologistConfirmed] = useState(true);
  const [distanceUm, setDistanceUm] = useState(18);
  const [confidence, setConfidence] = useState(0.97);

  const abstained = confidence < 0.95;
  let decision = 'INDETERMINATE';
  let statusColor = '#EBA84A';
  let reason = '';

  if (!pathologistConfirmed) {
    decision = 'NUCLEI REVIEW ONLY — SPATIAL SCORING LOCKED';
    statusColor = '#EBA84A';
    reason =
      'Pathologist tumor-context gate is OFF. Spatial TME scoring is blocked until a clinician confirms tumor context.';
  } else if (abstained) {
    decision = 'ABSTAINED → FLAGGED FOR PATHOLOGIST REVIEW';
    statusColor = '#FF4D1C';
    reason = `Neoplastic confidence (${confidence.toFixed(
      2
    )}) fell below the 0.95 safety threshold. Cells are flagged as uncertain instead of forcing a diagnosis.`;
  } else if (distanceUm < 20) {
    decision = 'HOT — HIGH INTRATUMORAL INFILTRATION';
    statusColor = isLight ? '#157A3E' : '#38E584';
    reason = `Mean neoplastic-to-immune nearest-neighbour distance (${distanceUm} µm) is < 20 µm at calibrated 0.25 µm/px scale.`;
  } else if (distanceUm <= 60) {
    decision = 'EXCLUDED — STROMAL IMMUNE TRAPPING';
    statusColor = '#EBA84A';
    reason = `Mean distance (${distanceUm} µm) falls in the 20–60 µm stromal exclusion band.`;
  } else {
    decision = 'COLD — IMMUNE DESERT';
    statusColor = isLight ? '#1E62B5' : '#5AB0FF';
    reason = `Mean distance (${distanceUm} µm) exceeds 60 µm infiltration threshold.`;
  }

  const borderCol = isLight ? 'rgba(18,18,16,0.16)' : 'rgba(244,240,232,0.14)';
  const cardBg = isLight ? 'rgba(18,18,16,0.035)' : 'rgba(244,240,232,0.025)';

  return (
    <div style={{ display: 'grid', gap: '1.15rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem',
          padding: '0.95rem 1.15rem',
          border: `1px solid ${borderCol}`,
          background: cardBg,
        }}
      >
        <div>
          <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
            Pathologist Confirmed Tumor Context
          </div>
          <div className="mono-tag" style={{ fontSize: '0.62rem', opacity: 0.72, marginTop: '0.18rem' }}>
            REQUIRED HUMAN-IN-THE-LOOP GATE BEFORE TME COMPUTATION (0.25 µM/PX)
          </div>
        </div>

        <button
          type="button"
          data-cursor="TOGGLE GATE"
          onClick={() => setPathologistConfirmed((v) => !v)}
          className="mono-tag"
          style={{
            padding: '0.5rem 0.9rem',
            background: pathologistConfirmed ? accentHex : 'transparent',
            color: pathologistConfirmed ? '#08080A' : 'inherit',
            border: `1px solid ${pathologistConfirmed ? accentHex : borderCol}`,
            fontWeight: 600,
          }}
        >
          {pathologistConfirmed ? 'CONFIRMED ●' : 'UNCONFIRMED ○'}
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.1rem',
        }}
      >
        <label
          style={{
            padding: '1rem 1.15rem',
            border: `1px solid ${borderCol}`,
            background: cardBg,
            display: 'grid',
            gap: '0.55rem',
          }}
        >
          <div className="mono-tag" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>NEO → IMMUNE DISTANCE</span>
            <span style={{ color: accentHex, fontWeight: 600 }}>{distanceUm} µm</span>
          </div>
          <input
            type="range"
            min={5}
            max={90}
            value={distanceUm}
            onChange={(e) => setDistanceUm(Number(e.target.value))}
            style={{ accentColor: accentHex, width: '100%' }}
          />
          <div
            className="mono-tag"
            style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.58rem', opacity: 0.65 }}
          >
            <span>HOT &lt;20µm</span>
            <span>EXCLUDED 20–60µm</span>
            <span>COLD &gt;60µm</span>
          </div>
        </label>

        <label
          style={{
            padding: '1rem 1.15rem',
            border: `1px solid ${borderCol}`,
            background: cardBg,
            display: 'grid',
            gap: '0.55rem',
          }}
        >
          <div className="mono-tag" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>NEOPLASTIC CONFIDENCE</span>
            <span style={{ color: abstained ? '#FF4D1C' : accentHex, fontWeight: 600 }}>
              {confidence.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            min={0.6}
            max={0.99}
            step={0.01}
            value={confidence}
            onChange={(e) => setConfidence(Number(e.target.value))}
            style={{ accentColor: accentHex, width: '100%' }}
          />
          <div
            className="mono-tag"
            style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.58rem', opacity: 0.65 }}
          >
            <span>0.60</span>
            <span>SAFETY GATE ≥ 0.95</span>
            <span>0.99</span>
          </div>
        </label>
      </div>

      <div
        style={{
          padding: '1.1rem 1.25rem',
          border: `1px solid ${statusColor}`,
          background: `${statusColor}14`,
        }}
      >
        <div className="mono-tag" style={{ color: statusColor, fontWeight: 700 }}>
          VERDICT // {decision}
        </div>
        <p style={{ fontSize: '0.88rem', lineHeight: 1.55, marginTop: '0.35rem', opacity: 0.92 }}>
          {reason}
        </p>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 2. Strata Self-Hosted PaaS Release Guardian Simulator               */
/* ------------------------------------------------------------------ */
const STRATA_SCENARIOS = {
  missingDb: {
    label: 'Simulate missing DATABASE_URL',
    stages: [
      { name: 'Resource Gate', status: 'pass', detail: 'RAM 46% (<85%) · Disk 32% (<90%)' },
      { name: 'Git Clone', status: 'pass', detail: 'Cloned main (OAuth token masked)' },
      { name: 'Security Inspector', status: 'pass', detail: 'Passed static .env & socket checks' },
      { name: 'Docker Build', status: 'pass', detail: 'Built candidate v4 (512MB / 1CPU cap)' },
      {
        name: 'HTTP Health Probe',
        status: 'fail',
        detail: 'Exited: ReferenceError: DATABASE_URL is not defined',
      },
    ],
    verdict:
      'AUTO-ROLLED BACK (0s DOWNTIME) — DeepSeek AI Doctor (95% confidence): Missing DATABASE_URL in Environment Variables.',
    color: '#EBA84A',
  },
  healthy: {
    label: 'Healthy Zero-Downtime Deploy',
    stages: [
      { name: 'Resource Gate', status: 'pass', detail: 'RAM 42% (<85%) · Disk 31% (<90%)' },
      { name: 'Git Clone', status: 'pass', detail: 'Cloned main (OAuth token masked)' },
      { name: 'Security Inspector', status: 'pass', detail: 'No .env or docker.sock mounts found' },
      { name: 'Docker Build', status: 'pass', detail: 'Next.js detected · multi-stage image built' },
      { name: 'HTTP Health Probe', status: 'pass', detail: 'GET 127.0.0.1:3001/health → 200 OK' },
    ],
    verdict: 'PROMOTED — Release v3 is live behind Nginx reverse proxy with zero dropped requests.',
    color: '#38E584',
  },
  envLeak: {
    label: 'Simulate committed .env leak',
    stages: [
      { name: 'Resource Gate', status: 'pass', detail: 'RAM 44% · Disk 31%' },
      { name: 'Git Clone', status: 'pass', detail: 'Cloned feature/payments' },
      {
        name: 'Security Inspector',
        status: 'fail',
        detail: 'BLOCKED: Committed .env file detected in repository root',
      },
      { name: 'Docker Build', status: 'skip', detail: 'Aborted prior to image build' },
      { name: 'HTTP Health Probe', status: 'skip', detail: 'Active container remains untouched' },
    ],
    verdict: 'BLOCKED BY SECURITY INSPECTOR — Plaintext secrets never baked into Docker layer.',
    color: '#FF4D1C',
  },
  dockerSock: {
    label: 'Simulate docker.sock escape',
    stages: [
      { name: 'Resource Gate', status: 'pass', detail: 'RAM 41% · Disk 31%' },
      { name: 'Git Clone', status: 'pass', detail: 'Cloned untrusted-branch' },
      {
        name: 'Security Inspector',
        status: 'fail',
        detail: 'BLOCKED: Reference to /var/run/docker.sock (container escape vector)',
      },
      { name: 'Docker Build', status: 'skip', detail: 'Aborted prior to image build' },
      { name: 'HTTP Health Probe', status: 'skip', detail: 'Host Docker daemon isolated' },
    ],
    verdict: 'BLOCKED BY SECURITY INSPECTOR — Prevented host root privilege escalation.',
    color: '#FF4D1C',
  },
} as const;

type StrataScenarioKey = keyof typeof STRATA_SCENARIOS;

export const StrataGuardianSimulator: React.FC<{ isLight?: boolean; accentHex: string }> = ({
  isLight = false,
  accentHex,
}) => {
  const [scenarioKey, setScenarioKey] = useState<StrataScenarioKey>('missingDb');
  const scenario = STRATA_SCENARIOS[scenarioKey];
  const borderCol = isLight ? 'rgba(18,18,16,0.16)' : 'rgba(244,240,232,0.14)';

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        {(Object.keys(STRATA_SCENARIOS) as StrataScenarioKey[]).map((key) => {
          const active = key === scenarioKey;
          return (
            <button
              key={key}
              type="button"
              data-cursor="SIMULATE"
              onClick={() => setScenarioKey(key)}
              className="mono-tag"
              style={{
                padding: '0.48rem 0.8rem',
                border: active ? `1px solid ${accentHex}` : `1px solid ${borderCol}`,
                background: active
                  ? isLight
                    ? '#121210'
                    : '#F4F0E8'
                  : 'transparent',
                color: active
                  ? isLight
                    ? '#F2EDE3'
                    : '#08080A'
                  : 'inherit',
                fontWeight: active ? 600 : 400,
              }}
            >
              {STRATA_SCENARIOS[key].label}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gap: '0.45rem' }}>
        {scenario.stages.map((st) => (
          <div
            key={st.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
              padding: '0.7rem 0.95rem',
              border: `1px solid ${borderCol}`,
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              {st.status === 'pass' && <CheckCircle2 size={14} color="#38E584" />}
              {st.status === 'fail' && <XCircle size={14} color="#FF4D1C" />}
              {st.status === 'skip' && <AlertTriangle size={14} opacity={0.45} />}
              <span style={{ fontWeight: 600 }}>{st.name}</span>
            </div>
            <span style={{ opacity: 0.78, fontSize: '0.7rem' }}>{st.detail}</span>
          </div>
        ))}
      </div>

      <div
        style={{
          padding: '1rem 1.15rem',
          border: `1px solid ${scenario.color}`,
          background: `${scenario.color}16`,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.76rem',
          lineHeight: 1.55,
        }}
      >
        <strong style={{ color: isLight && scenario.color === '#38E584' ? '#127338' : scenario.color }}>
          {scenario.verdict}
        </strong>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 3. ClimateBERT + FinBERT ESG RAG Citation Simulator                 */
/* ------------------------------------------------------------------ */
const ESG_QUERIES = [
  {
    q: 'Scope 3 supply-chain emissions disclosure',
    scores: { Environmental: 84, Social: 79, Governance: 91 },
    answer:
      'ClimateBERT flagged concrete 2030 Scope 3 reduction milestones (−42% baseline) with verified supplier audit coverage across Tier-1 logistics partners.',
    citations: ['[p. 14 · Climate Disclosure]', '[p. 28 · Supply Chain Table]'],
  },
  {
    q: 'Board oversight & executive ESG incentives',
    scores: { Environmental: 80, Social: 82, Governance: 94 },
    answer:
      'FinBERT identified a dedicated Sustainability Committee reporting quarterly to the Audit Board, with 15% of executive bonuses linked to decarbonization KPIs.',
    citations: ['[p. 43 · Board Oversight]', '[p. 47 · Compensation Policy]'],
  },
  {
    q: 'Physical & transition climate risk exposure',
    scores: { Environmental: 76, Social: 79, Governance: 89 },
    answer:
      'Document-aware RAG surfaced carbon-pricing sensitivity under a 2°C scenario alongside capex hedges for coastal warehousing facilities.',
    citations: ['[p. 62 · TCFD Risk Matrix]', '[p. 65 · Financial Notes]'],
  },
];

export const RagEsgSimulator: React.FC<{ isLight?: boolean; accentHex: string }> = ({
  isLight = false,
  accentHex,
}) => {
  const [idx, setIdx] = useState(0);
  const current = ESG_QUERIES[idx];
  const borderCol = isLight ? 'rgba(18,18,16,0.16)' : 'rgba(244,240,232,0.14)';

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
        {ESG_QUERIES.map((item, i) => {
          const active = i === idx;
          return (
            <button
              key={item.q}
              type="button"
              onClick={() => setIdx(i)}
              className="mono-tag"
              style={{
                padding: '0.48rem 0.8rem',
                border: active ? `1px solid ${accentHex}` : `1px solid ${borderCol}`,
                background: active ? (isLight ? '#121210' : '#F4F0E8') : 'transparent',
                color: active ? (isLight ? '#F2EDE3' : '#08080A') : 'inherit',
                fontWeight: active ? 600 : 400,
              }}
            >
              {item.q}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
        {Object.entries(current.scores).map(([label, score]) => (
          <div
            key={label}
            style={{
              padding: '0.9rem',
              border: `1px solid ${borderCol}`,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.65rem',
                fontWeight: 700,
                color: accentHex,
              }}
            >
              {score}
            </div>
            <div className="mono-tag" style={{ fontSize: '0.62rem', opacity: 0.75 }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: '1.1rem 1.25rem', border: `1px solid ${borderCol}` }}>
        <p style={{ fontSize: '0.92rem', lineHeight: 1.6 }}>{current.answer}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.75rem' }}>
          {current.citations.map((cit) => (
            <span
              key={cit}
              className="mono-tag"
              style={{
                padding: '0.22rem 0.55rem',
                border: `1px solid ${accentHex}`,
                color: accentHex,
                fontSize: '0.63rem',
              }}
            >
              {cit}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Main On-Page Interactive Simulators Stage (Chapter 02)              */
/* ------------------------------------------------------------------ */
export const SimulatorsStageSection: React.FC<{
  accentHex: string;
  onInspectProject: (id: string) => void;
}> = ({ accentHex, onInspectProject }) => {
  const [activeTab, setActiveTab] = useState<'tme-insight' | 'strata' | 'rag-esg-platform'>(
    'strata'
  );
  const [stagePolarity, setStagePolarity] = useState<'obsidian' | 'paper'>('obsidian');

  const isLight = stagePolarity === 'paper';
  const stageBg = isLight ? '#F2EDE3' : '#0D0D12';
  const stageInk = isLight ? '#121210' : '#F4F0E8';
  const stageBorder = isLight ? 'rgba(18,18,16,0.18)' : 'var(--hairline-dark-strong)';

  const tabs = [
    {
      id: 'strata' as const,
      code: 'SIM // 01',
      name: 'Strata Release Guardian',
      meta: 'AWS EC2 · Docker · Zero-Downtime Rollback',
      image: '/media/strata.jpg',
    },
    {
      id: 'tme-insight' as const,
      code: 'SIM // 02',
      name: 'TME-Insight Safety Gates',
      meta: 'PyTorch HoVer-Net · 3-Gate Clinical Abstention',
      image: '/media/tme-insight.jpg',
    },
    {
      id: 'rag-esg-platform' as const,
      code: 'SIM // 03',
      name: 'ClimateBERT + FinBERT RAG',
      meta: 'FastAPI · Document-Aware ESG Citations',
      image: '/media/rag-esg-platform.jpg',
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section
      id="simulators"
      style={{
        background: 'var(--bg-obsidian)',
        borderBottom: '1px solid var(--hairline-dark)',
        position: 'relative',
      }}
    >
      <div className="arch-container">
        <div className="arch-frame">
          <div className="section-header-rail">
            <span>02 // INTERACTIVE ENGINEERING SIMULATORS</span>
            <span>LIVE SYSTEM LOGIC — TEST FAILURES &amp; SAFETY GATES</span>
          </div>

          <div
            style={{
              padding: 'clamp(2.75rem, 5vw, 4.5rem) clamp(1.25rem, 2.5vw, 2.5rem) 2rem',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            <div style={{ maxWidth: '680px' }}>
              <div className="mono-tag" style={{ color: accentHex, marginBottom: '0.75rem' }}>
                PROACTIVE RELIABILITY &amp; AI CALIBRATION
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
                Don’t read static bullet points.{' '}
                <span className="serif-accent" style={{ fontWeight: 400, fontSize: '1.12em' }}>
                  Execute the architecture.
                </span>
              </h2>
            </div>

            <button
              type="button"
              data-cursor="POLARITY"
              onClick={() => setStagePolarity((p) => (p === 'obsidian' ? 'paper' : 'obsidian'))}
              className="mono-tag"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.6rem 0.95rem',
                border: '1px solid var(--hairline-dark-strong)',
                background: isLight ? '#F2EDE3' : 'rgba(244, 240, 232, 0.05)',
                color: isLight ? '#121210' : 'var(--ink-ivory)',
              }}
            >
              {isLight ? <Sun size={13} /> : <Moon size={13} />}
              <span>STAGE: {isLight ? 'ALABASTER' : 'OBSIDIAN'}</span>
            </button>
          </div>

          {/* 3 Simulator Tabs */}
          <div
            role="tablist"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              borderTop: '1px solid var(--hairline-dark)',
              borderBottom: '1px solid var(--hairline-dark)',
            }}
          >
            {tabs.map((tab, idx) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  data-cursor="LOAD SIM"
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    padding: '1.15rem 1.4rem',
                    textAlign: 'left',
                    borderRight: idx < tabs.length - 1 ? '1px solid var(--hairline-dark)' : 'none',
                    background: selected ? 'rgba(244, 240, 232, 0.07)' : 'transparent',
                    borderBottom: selected ? `2px solid ${accentHex}` : '2px solid transparent',
                  }}
                >
                  <div
                    className="mono-tag"
                    style={{ color: selected ? accentHex : 'var(--ink-muted)', marginBottom: '0.3rem' }}
                  >
                    {tab.code}
                  </div>
                  <div style={{ fontFamily: 'var(--font-subdisplay)', fontWeight: 700 }}>
                    {tab.name}
                  </div>
                  <div className="mono-tag" style={{ fontSize: '0.6rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                    {tab.meta}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Simulator Stage */}
          <div style={{ padding: 'clamp(1.25rem, 2.5vw, 2.5rem)' }}>
            <div
              style={{
                background: stageBg,
                color: stageInk,
                border: `1px solid ${stageBorder}`,
                transition: 'background-color 0.4s ease, color 0.4s ease',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
                }}
              >
                <div
                  className="sim-left"
                  style={{
                    gridColumn: 'span 7',
                    padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                    borderRight: `1px solid ${stageBorder}`,
                  }}
                >
                  {activeTab === 'tme-insight' && (
                    <TmeClinicalSimulator isLight={isLight} accentHex={accentHex} />
                  )}
                  {activeTab === 'strata' && (
                    <StrataGuardianSimulator isLight={isLight} accentHex={accentHex} />
                  )}
                  {activeTab === 'rag-esg-platform' && (
                    <RagEsgSimulator isLight={isLight} accentHex={accentHex} />
                  )}
                </div>

                <div
                  className="sim-right"
                  style={{
                    gridColumn: 'span 5',
                    padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '1.25rem',
                  }}
                >
                  <div>
                    <div
                      style={{
                        aspectRatio: '16 / 10',
                        overflow: 'hidden',
                        border: `1px solid ${stageBorder}`,
                        marginBottom: '1rem',
                      }}
                    >
                      <img
                        src={currentTab.image}
                        alt={currentTab.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div className="mono-tag" style={{ color: accentHex, marginBottom: '0.4rem' }}>
                      DEFENSE-IN-DEPTH POSTURE
                    </div>
                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'grid',
                        gap: '0.4rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        opacity: 0.86,
                      }}
                    >
                      {(SECURITY_CONTROLS[activeTab] || []).map((c) => (
                        <li key={c}>• {c}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    data-cursor="DOSSIER"
                    onClick={() => onInspectProject(activeTab)}
                    className="mono-tag"
                    style={{
                      alignSelf: 'flex-start',
                      padding: '0.75rem 1.15rem',
                      background: stageInk,
                      color: stageBg,
                      fontWeight: 600,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                    }}
                  >
                    <span>OPEN FULL SYSTEM DOSSIER</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .sim-left,
          .sim-right {
            grid-column: span 12 !important;
            border-right: none !important;
          }
          .sim-left {
            border-bottom: 1px solid rgba(244, 240, 232, 0.14);
          }
        }
      `}</style>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Slide-Over System Inspector Drawer (Triggered from any Case File)   */
/* ------------------------------------------------------------------ */
export const SystemInspectorDrawer: React.FC<{
  project: FlagshipProject | null;
  onClose: () => void;
  accentHex: string;
}> = ({ project, onClose, accentHex }) => {
  if (!project) return null;

  const hasDedicatedRepo =
    project.links.github && project.links.github !== PROFILE.links.github;
  const controls = SECURITY_CONTROLS[project.id] || [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`System Inspector: ${project.title}`}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1250,
        background: 'rgba(5, 5, 7, 0.84)',
        backdropFilter: 'blur(14px)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '720px',
          height: '100%',
          background: '#0D0D12',
          borderLeft: '1px solid var(--hairline-dark-strong)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            padding: '1.25rem 1.75rem',
            borderBottom: '1px solid var(--hairline-dark)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div className="mono-tag" style={{ color: accentHex }}>
              SYSTEM INSPECTOR // {project.focus.join(' · ')}
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginTop: '0.2rem' }}>
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close System Inspector"
            style={{
              padding: '0.45rem',
              border: '1px solid var(--hairline-dark-strong)',
              color: 'var(--ink-titanium)',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1.75rem',
            display: 'grid',
            gap: '1.5rem',
          }}
        >
          {/* Media */}
          <div
            style={{
              aspectRatio: '16 / 9',
              overflow: 'hidden',
              border: '1px solid var(--hairline-dark-strong)',
              background: '#07070A',
            }}
          >
            {project.video ? (
              <video
                src={project.video}
                autoPlay
                muted
                loop
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <img
                src={project.image}
                alt={project.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
          </div>

          <p style={{ color: 'var(--ink-titanium)', lineHeight: 1.65, fontSize: '0.96rem' }}>
            {project.summary}
          </p>

          {/* Interactive Simulator if supported */}
          {project.id === 'tme-insight' && <TmeClinicalSimulator accentHex={accentHex} />}
          {project.id === 'strata' && <StrataGuardianSimulator accentHex={accentHex} />}
          {project.id === 'rag-esg-platform' && <RagEsgSimulator accentHex={accentHex} />}

          {/* Architecture Highlights */}
          <div>
            <div
              className="mono-tag"
              style={{
                color: 'var(--ink-ivory)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                marginBottom: '0.75rem',
              }}
            >
              <Cpu size={14} color={accentHex} />
              <span>ARCHITECTURE &amp; PRODUCTION HIGHLIGHTS</span>
            </div>
            <ul style={{ listStyle: 'none', display: 'grid', gap: '0.55rem' }}>
              {project.highlights.map((h) => (
                <li
                  key={h}
                  style={{
                    display: 'flex',
                    gap: '0.65rem',
                    color: 'var(--ink-titanium)',
                    fontSize: '0.9rem',
                    lineHeight: 1.58,
                  }}
                >
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      background: accentHex,
                      marginTop: '0.48rem',
                      flexShrink: 0,
                    }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Security Controls */}
          {controls.length > 0 && (
            <div
              style={{
                padding: '1.15rem',
                border: '1px solid var(--hairline-dark-strong)',
                background: '#09090C',
              }}
            >
              <div
                className="mono-tag"
                style={{
                  color: accentHex,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  marginBottom: '0.65rem',
                }}
              >
                <ShieldCheck size={14} />
                <span>SECURITY &amp; RELIABILITY CONTROLS</span>
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  display: 'grid',
                  gap: '0.4rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  color: 'var(--ink-titanium)',
                }}
              >
                {controls.map((c) => (
                  <li key={c} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <ShieldAlert size={13} color={accentHex} style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div
          style={{
            padding: '1rem 1.75rem',
            borderTop: '1px solid var(--hairline-dark)',
            background: '#09090C',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
          }}
          className="mono-tag"
        >
          <span style={{ color: 'var(--ink-muted)' }}>
            {project.status} · {project.year}
          </span>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: accentHex, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                <span>LIVE DEPLOYMENT</span>
                <ArrowUpRight size={13} />
              </a>
            )}
            {hasDedicatedRepo && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--ink-ivory)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <Github size={13} />
                <span>SOURCE REPO</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

