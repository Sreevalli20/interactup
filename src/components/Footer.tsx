import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative border-t border-slate-800/80 bg-[#04060e] pt-24 pb-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="border-b border-slate-800/80 pb-16">
          <p className="mb-4 font-mono text-xs tracking-wider text-cyan-300/90">
            INTERACTUP · Official Reference Reimagination
          </p>
          <h2 className="max-w-5xl font-display text-[clamp(2.1rem,4.8vw,4.35rem)] leading-[1.03] font-bold tracking-[-0.035em] text-white">
            Where potential finds its people,{' '}
            <span className="bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-200 bg-clip-text text-transparent">
              purpose finds its voice,
            </span>{' '}
            and ideas become impact.
          </h2>
          <div className="mt-10 flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('initiatives')}
              className="bg-white px-6 py-3 text-sm font-semibold text-[#050811] transition-colors hover:bg-cyan-200 whitespace-nowrap"
            >
              Explore 13 Initiatives
            </button>
            <button
              type="button"
              onClick={() => onNavigate('speaker-booth')}
              className="border border-slate-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-violet-400 whitespace-nowrap"
            >
              Open 30s Speaker Booth
            </button>
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-lg font-extrabold tracking-[0.08em] text-white">
              INTERACTUP
            </p>
            <p className="mt-4 max-w-sm text-sm leading-[1.7] text-slate-400">
              Global and Pan-India youth ecosystem built around public speaking,
              leadership, live corporate projects, campus chapters, and social
              impact.
            </p>
            <a
              href="https://interactup.in/"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:text-white"
            >
              <span>Official website: interactup.in</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs text-slate-500">Platform</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'ecosystem', label: 'Ecosystem' },
                { id: 'initiatives', label: '13 Initiatives' },
                { id: 'live-projects', label: 'Live Projects' },
                { id: 'events', label: 'Events' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs text-slate-500">Interactive Labs</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {[
                { id: 'speaker-booth', label: '30-Second Speaker Booth' },
                { id: 'find-circle', label: 'Find Your Circle Quiz' },
                { id: 'growth-tools', label: 'Streak Simulator' },
                { id: 'growth-tools', label: 'LinkedIn Portfolio Builder' },
                { id: 'partnerships', label: 'Campus & Corporate' },
                { id: 'leadership', label: 'National Core Committee' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="transition-colors hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs text-slate-500">Transparency</h3>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              6,000+ member community and 45+ campus figures attributed to
              interactup.in. No live registrations, fake credentials, or
              invented partner logos are displayed.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>INTERACTUP — Deep digital identity reimagination concept.</p>
          <p className="font-mono">
            Frontend-only · Local state & browser APIs only
          </p>
        </div>
      </div>
    </footer>
  );
}
