import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  INDIA_HUBS,
  LIVE_PROJECTS,
  type LiveProjectTrack,
} from '../data/interactupData';
import { Reveal } from './Reveal';

interface LiveProjectsSectionProps {
  onEnquireCorporate: (trackTitle: string) => void;
}

export function LiveProjectsSection({
  onEnquireCorporate,
}: LiveProjectsSectionProps) {
  const [activeProjectId, setActiveProjectId] = useState(LIVE_PROJECTS[0].id);
  const [activeHubId, setActiveHubId] = useState(INDIA_HUBS[0].id);

  const activeProject: LiveProjectTrack =
    LIVE_PROJECTS.find((p) => p.id === activeProjectId) ?? LIVE_PROJECTS[0];
  const activeHub =
    INDIA_HUBS.find((h) => h.id === activeHubId) ?? INDIA_HUBS[0];

  // Subtle network connections spanning India hubs
  const hubConnections: [string, string][] = [
    ['delhi', 'jaipur'],
    ['delhi', 'kolkata'],
    ['delhi', 'hyderabad'],
    ['jaipur', 'ahmedabad'],
    ['ahmedabad', 'mumbai'],
    ['mumbai', 'pune'],
    ['pune', 'hyderabad'],
    ['hyderabad', 'bengaluru'],
    ['bengaluru', 'chennai'],
    ['hyderabad', 'kolkata'],
    ['kolkata', 'guwahati'],
    ['chennai', 'kolkata'],
  ];

  return (
    <section
      id="live-projects"
      className="relative scroll-mt-16 overflow-hidden border-t border-slate-800/70 bg-[#070b18] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-[-80px] h-[440px] w-[440px] rounded-full bg-blue-700/14 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300/90">
              03. Live Projects Ecosystem
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.3vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.03em] text-white">
              Real-world briefs across India.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-xl text-base leading-[1.7] text-slate-300">
              Six structured execution tracks connecting student readiness with
              nationwide audits, youth research, campus activations, and
              corporate innovation briefs.
            </p>
            <p className="mt-2 font-mono text-xs text-slate-500">
              Illustrative nationwide network model — no invented client names
              or completed assignment metrics.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80} className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Stylized Interactive India Hub Map */}
          <div className="flex flex-col justify-between border border-slate-800/90 bg-[#0a1022] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
              <span>Pan-India Regional Hub Network</span>
              <span className="font-mono text-slate-500">Illustrative view</span>
            </div>

            <div className="relative mx-auto my-5 aspect-[4/4.2] w-full max-w-[400px]">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full overflow-visible"
                role="img"
                aria-label="Stylized India hub network illustrating nationwide student and live-project presence across major cities"
              >
                <defs>
                  <linearGradient id="indiaStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.4" />
                  </linearGradient>
                  <radialGradient id="indiaFill" cx="45%" cy="48%" r="48%">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#0a1022" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle stylized architectural outline of India */}
                <path
                  d="M 38 8 L 46 12 L 49 20 L 54 27 L 64 33 L 76 31 L 88 33 L 85 43 L 76 46 L 69 50 L 64 58 L 54 69 L 49 82 L 41 92 L 35 80 L 31 67 L 24 58 L 19 46 L 23 39 L 30 31 L 32 19 Z"
                  fill="url(#indiaFill)"
                  stroke="url(#indiaStroke)"
                  strokeWidth="0.6"
                  strokeLinejoin="round"
                />

                {/* Inter-city network pathways */}
                {hubConnections.map(([aId, bId]) => {
                  const a = INDIA_HUBS.find((h) => h.id === aId);
                  const b = INDIA_HUBS.find((h) => h.id === bId);
                  if (!a || !b) return null;
                  const connected =
                    a.id === activeHub.id || b.id === activeHub.id;
                  return (
                    <g key={`${aId}-${bId}`}>
                      <line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={
                          connected ? '#22d3ee' : 'rgba(148,163,184,0.2)'
                        }
                        strokeWidth={connected ? '0.65' : '0.3'}
                        className="transition-all duration-300"
                      />
                      {connected && (
                        <line
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke="#c4b5fd"
                          strokeWidth="0.45"
                          className="animate-edge-dash"
                        />
                      )}
                    </g>
                  );
                })}

                {/* City Hub Nodes */}
                {INDIA_HUBS.map((hub) => {
                  const selected = hub.id === activeHub.id;
                  return (
                    <g
                      key={hub.id}
                      transform={`translate(${hub.x}, ${hub.y})`}
                      onClick={() => setActiveHubId(hub.id)}
                      onMouseEnter={() => setActiveHubId(hub.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${hub.city} hub`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveHubId(hub.id);
                        }
                      }}
                      className="cursor-pointer"
                    >
                      {selected && (
                        <circle
                          cx="0"
                          cy="0"
                          r="4.5"
                          fill="rgba(34,211,238,0.18)"
                        />
                      )}
                      <circle
                        cx="0"
                        cy="0"
                        r={selected ? '2.1' : '1.4'}
                        fill={selected ? '#22d3ee' : '#8b5cf6'}
                        stroke="#050811"
                        strokeWidth="0.5"
                        className="transition-all duration-200"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="border-t border-slate-800/80 pt-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-white">
                  {activeHub.city}
                </h3>
                <span className="font-mono text-xs text-cyan-300">
                  {activeHub.region}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{activeHub.focus}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {INDIA_HUBS.map((hub) => (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setActiveHubId(hub.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                      hub.id === activeHub.id
                        ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/50'
                        : 'border border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {hub.city}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive 6-Track Live Project Explorer */}
          <div className="flex flex-col justify-between border border-slate-800/90 bg-[#0a1022] p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="mb-3 font-mono text-xs text-slate-500">
                Select a project vertical
              </p>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {LIVE_PROJECTS.map((project) => {
                  const selected = project.id === activeProject.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => setActiveProjectId(project.id)}
                      className={`border px-3.5 py-3 text-left transition-colors ${
                        selected
                          ? 'border-violet-400/80 bg-violet-600/20 text-white'
                          : 'border-slate-800/90 bg-[#070b18] text-slate-300 hover:border-slate-600 hover:text-white'
                      }`}
                    >
                      <span className="block font-mono text-[10px] text-cyan-300/80">
                        {project.index}
                      </span>
                      <span className="mt-1 block text-xs font-semibold leading-snug">
                        {project.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-slate-800/80 pt-7">
                <p className="font-mono text-xs text-cyan-300">
                  {activeProject.category} · Track {activeProject.index}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {activeProject.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-slate-300">
                  {activeProject.summary}
                </p>

                <div className="mt-7 grid gap-6 border-t border-slate-800/80 pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-xs text-slate-500">
                      How execution works
                    </h4>
                    <ol className="mt-3 space-y-2.5 text-sm text-slate-200">
                      {activeProject.howItWorks.map((step, i) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs text-violet-300">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs text-slate-500">
                      Skills participants practice
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-slate-200">
                      {activeProject.skillsBuilt.map((skill) => (
                        <li key={skill} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-300" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-xs leading-relaxed text-slate-500">
                      Suited for: {activeProject.audience}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-800/80 pt-5">
              <button
                type="button"
                onClick={() => onEnquireCorporate(activeProject.title)}
                className="group inline-flex min-h-[46px] w-full items-center justify-between bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-blue-500"
              >
                <span>Enquire about {activeProject.title}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
