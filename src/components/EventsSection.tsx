import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/interactupData';
import { MediaFrame } from './MediaFrame';
import { Modal } from './Modal';
import { Reveal } from './Reveal';

interface ExperienceItem {
  id: string;
  title: string;
  category: string;
  status: 'Recurring Format' | 'Historical Archive · May 2026' | 'Global Wing';
  summary: string;
  details: string;
  imageKey: keyof typeof MEDIA_ASSETS;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'university-immersion',
    title: 'University Immersion Programmes',
    category: 'National Experiences · New Delhi',
    status: 'Recurring Format',
    summary:
      'Multi-day experiential learning bootcamps uniting colleges around live market challenges, strategic simulations, and behavioral observation.',
    details:
      'Publicly referenced on interactup.in as experiential collaborations tailored for management, engineering, and liberal arts student cohorts. No live dates or open seat counts are claimed here.',
    imageKey: 'summit',
  },
  {
    id: 'nexus-hackathon-archive',
    title: 'InteractUp Nexus National Hackathon',
    category: 'Competitions & Hackathons',
    status: 'Historical Archive · May 2026',
    summary:
      'National digital innovation and website reimagination sprint inviting teams to rethink the future identity and experience of youth ecosystems.',
    details:
      'May 2026 competition announcements are presented strictly as historical archive material rather than active registration windows.',
    imageKey: 'hackathon',
  },
  {
    id: 'great-debate',
    title: 'The Great Debate & InspireTalk Rooms',
    category: 'Leadership & Speaking',
    status: 'Recurring Format',
    summary:
      'High-energy debate competitions and candid leader dialogues exploring public policy, entrepreneurship, and ethical decision-making.',
    details:
      'Combines disciplined argument structure with unscripted Q&A sessions inspired by the real InteractUp speaking ecosystem.',
    imageKey: 'forum',
  },
  {
    id: 'global-cohorts',
    title: 'InteractUp International & Global Meets',
    category: 'Global Engagement',
    status: 'Global Wing',
    summary:
      'Monthly online international gatherings, cross-border speaking cohorts, and global youth conferences connecting diverse time zones.',
    details:
      'Designed so students in regional Indian campuses can exchange perspectives directly with peers worldwide without travel barriers.',
    imageKey: 'leaders',
  },
];

export function EventsSection() {
  const [selected, setSelected] = useState<ExperienceItem | null>(null);

  return (
    <section
      id="events"
      className="relative scroll-mt-16 border-t border-slate-800/70 bg-[#070b18] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300/90">
              07. Events, Community & Global Gallery
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.3vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.03em] text-white">
              National rooms. Global conversations.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-xl text-base leading-[1.7] text-slate-300">
              From New Delhi university immersions and national debates to
              monthly international cohorts. Expired May 2026 notices are shown
              as historical archive context only.
            </p>
          </div>
        </Reveal>

        {/* Lead Experience */}
        <Reveal className="mb-6">
          <article
            onClick={() => setSelected(EXPERIENCES[0])}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(EXPERIENCES[0]);
              }
            }}
            className="group relative cursor-pointer overflow-hidden border border-slate-800/90 bg-[#0a1022]"
          >
            <div className="relative aspect-[16/10] sm:aspect-[22/9]">
              <MediaFrame
                src={MEDIA_ASSETS[EXPERIENCES[0].imageKey]}
                alt={EXPERIENCES[0].title}
                className="h-full w-full"
                imgClassName="group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/55 to-transparent" />
            </div>
            <div className="relative z-10 -mt-28 p-6 sm:-mt-36 sm:p-10">
              <p className="text-xs text-cyan-300">
                {EXPERIENCES[0].category} · {EXPERIENCES[0].status}
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                {EXPERIENCES[0].title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {EXPERIENCES[0].summary}
              </p>
            </div>
          </article>
        </Reveal>

        {/* Experience Gallery Grid */}
        <div
          id="community"
          className="scroll-mt-20 grid gap-6 md:grid-cols-3"
        >
          {EXPERIENCES.slice(1).map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 70}>
              <article
                onClick={() => setSelected(exp)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(exp);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col border border-slate-800/90 bg-[#0a1022] transition-colors hover:border-slate-600"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <MediaFrame
                    src={MEDIA_ASSETS[exp.imageKey]}
                    alt={exp.title}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1022]/85 via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs text-violet-300">
                      {exp.status}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-white group-hover:text-cyan-200">
                      {exp.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {exp.summary}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs">
                    <span className="text-slate-500">{exp.category}</span>
                    <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Quiet Global & Social Strip */}
        <Reveal delay={120} className="mt-10 grid gap-6 border border-slate-800/80 bg-[#090e1d] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <MediaFrame
              src={MEDIA_ASSETS.studio}
              alt="Collaborative studio session of student builders and volunteers"
              className="aspect-[16/10] w-full border border-slate-800/80"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-cyan-300">
              Global Engagement & Grassroots Roots
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              From local school drives to cross-border youth meets.
            </h3>
            <p className="mt-3 text-sm leading-[1.75] text-slate-300">
              InteractUp Social anchors the community in tangible grassroots
              service across schools and neighborhoods, while InteractUp
              International opens monthly global dialogue rooms across time
              zones—ensuring belonging scales from a single street to the world.
            </p>
            <p className="mt-4 font-mono text-xs text-slate-500">
              No live seat counts, upcoming dates, or fabricated attendee totals
              are displayed.
            </p>
          </div>
        </Reveal>
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        kicker={selected ? `${selected.category} · ${selected.status}` : undefined}
      >
        {selected && (
          <div className="space-y-5">
            <MediaFrame
              src={MEDIA_ASSETS[selected.imageKey]}
              alt={selected.title}
              className="aspect-[16/9] w-full"
            />
            <p className="text-[15px] leading-[1.75] text-slate-300">
              {selected.summary}
            </p>
            <p className="border-t border-slate-800 pt-4 text-sm leading-relaxed text-slate-400">
              {selected.details}
            </p>
          </div>
        )}
      </Modal>
    </section>
  );
}
