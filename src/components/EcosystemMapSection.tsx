import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface EcosystemNode {
  id: string;
  label: string;
  short: string;
  role: string;
  detail: string;
  connections: string[];
  x: number;
  y: number;
  color: string;
}

const NODES: EcosystemNode[] = [
  {
    id: 'students',
    label: 'Core Students',
    short: 'Students',
    role: 'Foundational campus builders',
    detail: 'Joining Core Student Community, Fluency Sessions, debates, and mock interviews to build lasting confidence.',
    connections: ['colleges', 'voice', 'impact'],
    x: 22,
    y: 28,
    color: '#22d3ee',
  },
  {
    id: 'voice',
    label: 'Voice & Stage',
    short: 'Voice',
    role: 'Speaking, theatre & expression',
    detail: 'Powered by the 30-Second Speaker Booth, Weekend Fluency Sessions, Theatre Group, and InspireTalk dialogues.',
    connections: ['students', 'startups', 'global'],
    x: 50,
    y: 16,
    color: '#8b5cf6',
  },
  {
    id: 'colleges',
    label: 'Campus Chapters',
    short: '45+ Campuses',
    role: 'University immersion & delegations',
    detail: 'Partnering across institutions (45+ campus reach per interactup.in) on debates, leadership circles, and immersion camps.',
    connections: ['students', 'projects', 'impact'],
    x: 18,
    y: 66,
    color: '#3b82f6',
  },
  {
    id: 'startups',
    label: 'Start-Up & Innovation',
    short: 'Start-Ups',
    role: 'Blueprint Syndicate & Mind Nutrients',
    detail: 'Timed hard-skill learning rooms, business model prototyping, and founder sprints turning sparks into tested ideas.',
    connections: ['voice', 'projects', 'global'],
    x: 50,
    y: 50,
    color: '#a78bfa',
  },
  {
    id: 'projects',
    label: 'Corporate & Live Projects',
    short: 'Live Projects',
    role: 'Pan-India execution & audits',
    detail: 'Mystery audits, stock & fixed asset audits, youth research, campus activations, and corporate collaborations.',
    connections: ['colleges', 'startups', 'global'],
    x: 80,
    y: 34,
    color: '#60a5fa',
  },
  {
    id: 'impact',
    label: 'Connect & Social',
    short: 'Community',
    role: 'Belonging, wellness & civic care',
    detail: 'Connect Circle peer mixers and InteractUp Social grassroots school and neighborhood welfare initiatives.',
    connections: ['students', 'colleges', 'global'],
    x: 44,
    y: 82,
    color: '#38bdf8',
  },
  {
    id: 'global',
    label: 'Global Network',
    short: 'International',
    role: 'Cross-border youth dialogue',
    detail: 'InteractUp International monthly global meets, speaking cohorts, and cross-time-zone youth conferences.',
    connections: ['voice', 'startups', 'projects', 'impact'],
    x: 78,
    y: 72,
    color: '#22d3ee',
  },
];

interface EcosystemMapSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function EcosystemMapSection({ onNavigate }: EcosystemMapSectionProps) {
  const [activeId, setActiveId] = useState('startups');
  const active = NODES.find((n) => n.id === activeId) ?? NODES[0];

  const seen = new Set<string>();
  const edges: { from: EcosystemNode; to: EcosystemNode; key: string }[] = [];
  for (const n of NODES) {
    for (const targetId of n.connections) {
      const key = [n.id, targetId].sort().join('__');
      if (seen.has(key)) continue;
      seen.add(key);
      const t = NODES.find((item) => item.id === targetId);
      if (t) edges.push({ from: n, to: t, key });
    }
  }

  return (
    <section
      id="ecosystem"
      className="relative scroll-mt-16 overflow-hidden border-t border-slate-800/70 bg-[#070b18] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300/90">
              01. The Connected Ecosystem
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.3vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.03em] text-white">
              More than a platform. A living network.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-[1.7] text-slate-300 lg:col-span-5 lg:justify-self-end">
            Explore how speaking rooms, campus chapters, innovation labs,
            corporate briefs, and global cohorts reinforce each other inside
            InteractUp.
          </p>
        </Reveal>

        <Reveal delay={80} className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="border border-slate-800/90 bg-[#0a1022] p-5 sm:p-8 lg:col-span-7">
            <div className="relative aspect-[16/10] w-full min-h-[280px]">
              <svg
                viewBox="0 0 100 96"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Interactive InteractUp ecosystem diagram"
              >
                <defs>
                  <linearGradient id="ecoLine" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>

                <circle cx="50" cy="50" r="22" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="0.3" />
                <circle cx="50" cy="50" r="39" fill="none" stroke="rgba(148,163,184,0.07)" strokeWidth="0.3" strokeDasharray="1.5 2" />

                {edges.map(({ from, to, key }) => {
                  const isConnected = from.id === active.id || to.id === active.id;
                  return (
                    <g key={key}>
                      <line
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke={isConnected ? 'url(#ecoLine)' : 'rgba(148,163,184,0.16)'}
                        strokeWidth={isConnected ? '0.65' : '0.3'}
                      />
                      {isConnected && (
                        <line
                          x1={from.x}
                          y1={from.y}
                          x2={to.x}
                          y2={to.y}
                          stroke="#67e8f9"
                          strokeWidth="0.45"
                          className="animate-edge-dash"
                        />
                      )}
                    </g>
                  );
                })}

                {NODES.map((node) => {
                  const selected = node.id === active.id;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setActiveId(node.id)}
                      onMouseEnter={() => setActiveId(node.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${node.label}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveId(node.id);
                        }
                      }}
                      className="cursor-pointer"
                    >
                      {selected && (
                        <circle cx="0" cy="0" r="7.5" fill="rgba(139,92,246,0.18)" />
                      )}
                      <circle
                        cx="0"
                        cy="0"
                        r={selected ? '3.6' : '2.4'}
                        fill="#0a1022"
                        stroke={selected ? node.color : 'rgba(148,163,184,0.5)'}
                        strokeWidth={selected ? '0.85' : '0.5'}
                      />
                      <circle cx="0" cy="0" r={selected ? '1.2' : '0.75'} fill={selected ? node.color : '#94a3b8'} />
                      <text
                        x="0"
                        y={node.y > 74 ? '6.8' : '-5.2'}
                        textAnchor="middle"
                        fill={selected ? '#ffffff' : '#cbd5e1'}
                        fontSize={selected ? '3.1' : '2.65'}
                        fontWeight={selected ? '700' : '500'}
                        fontFamily="DM Sans, sans-serif"
                      >
                        {node.short}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
              {NODES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setActiveId(n.id)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    n.id === active.id
                      ? 'bg-violet-600 text-white'
                      : 'border border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {n.short}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between border border-slate-800/90 bg-gradient-to-b from-[#0e152c] to-[#090e1d] p-6 sm:p-9 lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-cyan-300">Active Pillar</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {active.label}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-violet-300">
                {active.role}
              </p>
              <p className="mt-4 text-[15px] leading-[1.7] text-slate-300">
                {active.detail}
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-slate-800/80 pt-6">
              <button
                type="button"
                onClick={() => onNavigate('initiatives')}
                className="group inline-flex min-h-[46px] w-full items-center justify-between border border-violet-500/60 bg-violet-600/15 px-5 py-3 text-sm font-semibold text-white hover:bg-violet-600"
              >
                <span>Explore all 13 initiatives</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('find-circle')}
                className="inline-flex min-h-[44px] w-full items-center justify-between border border-slate-700/70 px-5 py-2.5 text-xs font-medium text-slate-300 hover:border-cyan-300/60 hover:text-white"
              >
                <span>Take the 3-question circle match</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
