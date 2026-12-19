import { CORE_COMMITTEE_MEMBERS } from '../data/interactupData';
import { Reveal } from './Reveal';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="relative scroll-mt-16 border-t border-slate-800/70 bg-[#070b18] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300/90">
              09. National Core Committee
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.3vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.03em] text-white">
              Student-led national stewardship.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-xl text-base leading-[1.7] text-slate-300">
              The National Core Committee steers community growth, operational
              tenures, and national execution across InteractUp—selected through
              critical thinking, crisis management, communication, and execution
              capacity.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_COMMITTEE_MEMBERS.map((member, idx) => (
            <article
              key={`${member.name}-${idx}`}
              className="flex flex-col justify-between border border-slate-800/90 bg-[#0a1022] p-6"
            >
              <div>
                <div className="mb-6 flex h-14 w-14 items-center justify-center border border-violet-500/40 bg-gradient-to-br from-violet-600/20 to-blue-600/15 font-display text-2xl font-bold text-white">
                  {member.initials}
                </div>
                <p className="font-mono text-xs text-cyan-300">{member.role}</p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                  {member.name}
                </h3>
              </div>
              <p className="mt-6 border-t border-slate-800/80 pt-4 text-xs leading-relaxed text-slate-500">
                {member.note}
              </p>
            </article>
          ))}
        </Reveal>

        <Reveal delay={120} className="mt-8 border border-slate-800/80 bg-[#090e1d] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-display text-base font-semibold text-white">
              National Core Committees Selection Challenge
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Only publicly listed directory names and roles retrieved from
              interactup.in are displayed here. No invented surnames, portraits,
              private administrative records, or unverified credentials are shown.
            </p>
          </div>
          <span className="mt-4 inline-block font-mono text-xs text-slate-500 whitespace-nowrap sm:mt-0">
            Source: interactup.in public directory
          </span>
        </Reveal>
      </div>
    </section>
  );
}
