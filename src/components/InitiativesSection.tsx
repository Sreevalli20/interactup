import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  INITIATIVES,
  INITIATIVE_GROUPS,
  type InitiativeGroup,
  type InitiativeItem,
} from '../data/interactupData';
import { Modal } from './Modal';
import { Reveal } from './Reveal';

interface InitiativesSectionProps {
  externalSelectedId?: string | null;
  onClearExternalSelected?: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export function InitiativesSection({
  externalSelectedId,
  onClearExternalSelected,
  onNavigateToSection,
}: InitiativesSectionProps) {
  const [group, setGroup] = useState<InitiativeGroup>('All');
  const [query, setQuery] = useState('');
  const [localActive, setLocalActive] = useState<InitiativeItem | null>(null);

  const activeItem =
    localActive ??
    (externalSelectedId
      ? INITIATIVES.find((i) => i.id === externalSelectedId) ?? null
      : null);

  const closeModal = () => {
    setLocalActive(null);
    onClearExternalSelected?.();
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INITIATIVES.filter((item) => {
      if (group !== 'All' && item.group !== group) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.activities.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [group, query]);

  const accentBar = (accent: InitiativeItem['accent']) => {
    if (accent === 'cyan') return 'from-cyan-400/70 via-blue-500/30 to-transparent';
    if (accent === 'blue') return 'from-blue-500/70 via-violet-500/30 to-transparent';
    return 'from-violet-500/75 via-blue-500/30 to-transparent';
  };

  return (
    <section
      id="initiatives"
      className="relative scroll-mt-16 border-t border-slate-800/70 bg-[#050811] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300/90">
              02. The 13 Initiatives
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.3vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.03em] text-white">
              Every ambition has a dedicated room.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-xl text-base leading-[1.7] text-slate-300">
              All thirteen core InteractUp initiatives—preserved from the real
              ecosystem and unified into one interactive discovery experience.
            </p>
          </div>
        </Reveal>

        {/* Functional Search & Category Filter Bar */}
        <Reveal delay={60} className="mb-10 border-t border-b border-slate-800/80 py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search initiatives (e.g. Theatre, Mind Nutrients, Audits)..."
                aria-label="Search initiatives"
                className="min-h-[44px] w-full border border-slate-800 bg-[#090e1d] pr-10 pl-11 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear initiative search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="font-mono tabular-nums text-slate-300">
                {filtered.length} of {INITIATIVES.length} initiatives
              </span>
              {(group !== 'All' || query) && (
                <button
                  type="button"
                  onClick={() => {
                    setGroup('All');
                    setQuery('');
                  }}
                  className="text-cyan-300 underline underline-offset-4 hover:text-white"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {INITIATIVE_GROUPS.map((g) => {
              const active = group === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroup(g)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                      : 'border border-slate-800 bg-[#090e1d] text-slate-300 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <div className="border border-slate-800 bg-[#090e1d] px-6 py-16 text-center">
            <p className="font-display text-xl font-semibold text-white">
              No initiatives match &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setGroup('All');
              }}
              className="mt-5 border border-violet-500/60 bg-violet-600/15 px-5 py-2.5 text-sm font-medium text-white hover:bg-violet-600"
            >
              Show all 13 initiatives
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delay={Math.min(idx * 30, 180)}>
                <article
                  role="button"
                  tabIndex={0}
                  onClick={() => setLocalActive(item)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLocalActive(item);
                    }
                  }}
                  className="group flex h-full cursor-pointer flex-col justify-between border border-slate-800/90 bg-[#090e1d] p-6 transition-all duration-200 hover:border-slate-600"
                >
                  <div>
                    <div
                      className={`-mx-6 -mt-6 mb-5 h-1 bg-gradient-to-r ${accentBar(item.accent)}`}
                    />
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-xs tabular-nums text-cyan-300/90">
                        {item.index}
                      </span>
                      <span className="text-xs text-slate-500">{item.group}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-cyan-200">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-violet-300/90">
                      {item.tagline}
                    </p>
                    <p className="mt-3.5 text-sm leading-[1.65] text-slate-400">
                      {item.purpose}
                    </p>
                  </div>

                  <div className="mt-6 flex items-end justify-between gap-4 border-t border-slate-800/80 pt-4">
                    <p className="truncate text-xs text-slate-500">
                      {item.activities.slice(0, 2).join(' · ')}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-white transition-colors group-hover:text-cyan-300 whitespace-nowrap shrink-0">
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Initiative Deep Dive Modal */}
      <Modal
        isOpen={Boolean(activeItem)}
        onClose={closeModal}
        title={activeItem?.name ?? ''}
        kicker={
          activeItem ? `Initiative ${activeItem.index} · ${activeItem.group}` : undefined
        }
      >
        {activeItem && (
          <div className="space-y-6">
            <p className="text-sm font-medium text-violet-300">
              {activeItem.tagline}
            </p>
            <p className="text-[15px] leading-[1.75] text-slate-300">
              {activeItem.purpose}
            </p>

            <dl className="grid gap-5 border-t border-b border-slate-800 py-5 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs text-slate-500">Who it serves</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeItem.whoItServes}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-slate-500">
                  What participants experience
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {activeItem.experience}
                </dd>
              </div>
            </dl>

            <div>
              <h4 className="font-display text-sm font-semibold text-white">
                Key Activities
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {activeItem.activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-300" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6">
              <p className="text-xs text-slate-500">
                Program identity adapted from interactup.in.
              </p>
              <div className="flex flex-wrap gap-3">
                {activeItem.id === 'live-projects' && (
                  <button
                    type="button"
                    onClick={() => {
                      closeModal();
                      onNavigateToSection('live-projects');
                    }}
                    className="border border-cyan-400/60 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/10"
                  >
                    Open Live Projects Map
                  </button>
                )}
                {activeItem.id === 'linkedin-personal-branding' && (
                  <button
                    type="button"
                    onClick={() => {
                      closeModal();
                      onNavigateToSection('growth-tools');
                    }}
                    className="border border-cyan-400/60 px-4 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/10"
                  >
                    Try Portfolio Builder
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    closeModal();
                    onNavigateToSection('contact');
                  }}
                  className="bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2 text-xs font-semibold text-white hover:from-violet-500 hover:to-blue-500"
                >
                  Enquire about this initiative
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
