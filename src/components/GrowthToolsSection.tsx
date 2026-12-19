import { useMemo, useState } from 'react';
import { Award, Check, Copy, Minus, Plus, RotateCcw } from 'lucide-react';
import { STREAK_TIERS } from '../data/interactupData';
import { Reveal } from './Reveal';

type StudioTab = 'streak' | 'linkedin';

export function GrowthToolsSection() {
  const [tab, setTab] = useState<StudioTab>('streak');

  // Certificate Streak Simulator state
  const [streak, setStreak] = useState(4);
  const [bestStreak, setBestStreak] = useState(4);
  const [history, setHistory] = useState<{ label: string; type: 'win' | 'miss' }[]>([
    { label: 'Joined Weekend Fluency Session', type: 'win' },
    { label: 'Completed Mind Nutrients briefing', type: 'win' },
    { label: 'Attended Connect Circle mixer', type: 'win' },
    { label: 'Shared reflection in Core Community', type: 'win' },
  ]);

  const currentTier = useMemo(() => {
    return (
      STREAK_TIERS.find(
        (t) => streak >= t.minSessions && streak <= t.maxSessions
      ) ?? STREAK_TIERS[0]
    );
  }, [streak]);

  const simulateWin = () => {
    setStreak((prev) => {
      const next = prev + 1;
      setBestStreak((b) => Math.max(b, next));
      return next;
    });
    setHistory((prev) => [
      { label: 'Simulated session completed', type: 'win' },
      ...prev.slice(0, 5),
    ]);
  };

  const simulateMiss = () => {
    setStreak((prev) => Math.max(0, prev - 2));
    setHistory((prev) => [
      { label: 'Simulated missed week (-2 streak)', type: 'miss' },
      ...prev.slice(0, 5),
    ]);
  };

  const resetStreak = () => {
    setStreak(0);
    setBestStreak(0);
    setHistory([]);
  };

  const progressPct = Math.min(100, Math.round((streak / 12) * 100));

  // LinkedIn Portfolio Builder state
  const [fullName, setFullName] = useState('Aarav Mehta');
  const [roleFocus, setRoleFocus] = useState('Final-Year Student & Product Thinker');
  const [initiativesUsed, setInitiativesUsed] = useState('Weekend Fluency Sessions, Blueprint Syndicate');
  const [achievement, setAchievement] = useState(
    'Led peer workshops on structuring concise product pitches and collaborated on a campus research prototype.'
  );
  const [tone, setTone] = useState<'reflective' | 'confident' | 'concise'>('confident');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const generatedHeadline = useMemo(() => {
    const cleanRole = roleFocus.trim() || 'Student Builder';
    const cleanInit = initiativesUsed.trim() || 'Youth Leadership Communities';
    if (tone === 'concise') return `${cleanRole} | ${cleanInit}`;
    if (tone === 'reflective')
      return `${cleanRole} · Learning in public through ${cleanInit}`;
    return `${cleanRole} | Building communication, craft & real-world projects via ${cleanInit}`;
  }, [roleFocus, initiativesUsed, tone]);

  const generatedAbout = useMemo(() => {
    const n = fullName.trim() || 'I';
    const init = initiativesUsed.trim() || 'student-led communities';
    const ach = achievement.trim() || 'collaborating on practical projects and communication sessions';
    if (tone === 'concise') {
      return `${roleFocus.trim() || 'Emerging builder'} focused on growth through ${init}. Recent highlight: ${ach}`;
    }
    if (tone === 'reflective') {
      return `I believe real growth begins the moment you stop waiting to feel "ready" and step into the room.\n\nOver recent months with ${init}, I've focused on building steadier communication and collaborative execution. A highlight I am proud of: ${ach}\n\nAlways glad to connect with curious peers, mentors, and builders.`;
    }
    return `Hi, I'm ${n} — a ${roleFocus.trim() || 'student builder'} turning curiosity into tangible work.\n\nThrough ${init}, I sharpen public speaking, structured thinking, and peer collaboration. Recently, I ${ach.charAt(0).toLowerCase() + ach.slice(1)}\n\nOpen to collaborative projects, research conversations, and early-career opportunities.`;
  }, [fullName, roleFocus, initiativesUsed, achievement, tone]);

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => undefined);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <section
      id="growth-tools"
      className="relative scroll-mt-16 border-t border-slate-800/70 bg-[#050811] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300/90">
              06. Interactive Growth Studio
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.3vw,3.5rem)] leading-[1.03] font-bold tracking-[-0.03em] text-white">
              Consistency builds credibility.
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-slate-300">
              Simulate how steady weekly participation compounds into milestone
              tiers, or craft polished LinkedIn positioning copy directly in
              your browser.
            </p>
          </div>

          <div className="inline-flex border border-slate-800 bg-[#090e1d] p-1 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setTab('streak')}
              className={`px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === 'streak'
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Streak Simulator
            </button>
            <button
              type="button"
              onClick={() => setTab('linkedin')}
              className={`px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                tab === 'linkedin'
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              LinkedIn Portfolio Builder
            </button>
          </div>
        </Reveal>

        {tab === 'streak' ? (
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Simulator Controls & Progression */}
            <div className="flex flex-col justify-between border border-slate-800/90 bg-[#090e1d] p-6 sm:p-9 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
                  <div>
                    <p className="font-mono text-xs text-cyan-300">
                      Certificate Streak Simulator · Demo Only
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white">
                      {streak} consecutive sessions
                    </h3>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[11px] text-slate-500">
                      Personal best
                    </p>
                    <p className="font-mono text-lg tabular-nums text-white">
                      {bestStreak}
                    </p>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-7">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-slate-300">{currentTier.label}</span>
                    <span className="font-mono tabular-nums text-slate-400">
                      {progressPct}% to Tier 04
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-300 transition-all duration-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Interactive tier roadmap */}
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {STREAK_TIERS.map((tier) => {
                    const unlocked = streak >= tier.minSessions;
                    return (
                      <div
                        key={tier.level}
                        className={`border p-4 transition-colors ${
                          unlocked
                            ? 'border-violet-500/60 bg-violet-600/10'
                            : 'border-slate-800 bg-[#060914] opacity-60'
                        }`}
                      >
                        <p className="font-mono text-[11px] text-cyan-300">
                          {tier.level} · {tier.minSessions}+ sessions
                        </p>
                        <p className="mt-1 font-display text-base font-semibold text-white">
                          {tier.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {tier.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800/80 pt-6">
                <button
                  type="button"
                  onClick={simulateWin}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:from-violet-500 hover:to-blue-500"
                >
                  <Plus className="h-4 w-4" />
                  <span>Simulate session (+1)</span>
                </button>
                <button
                  type="button"
                  onClick={simulateMiss}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-slate-700 px-5 py-2.5 text-xs font-medium text-slate-200 hover:border-rose-400/70 hover:text-rose-200"
                >
                  <Minus className="h-4 w-4" />
                  <span>Simulate missed week (-2)</span>
                </button>
                <button
                  type="button"
                  onClick={resetStreak}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-slate-800 px-4 py-2.5 text-xs text-slate-400 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Simulated Recognition Card Preview */}
            <div className="flex flex-col justify-between border border-slate-800/90 bg-gradient-to-br from-[#0f1730] via-[#090e1d] to-[#060914] p-6 sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-amber-200/90">
                    Simulated Recognition Preview
                  </span>
                  <Award className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                </div>

                <div className="my-8 border border-slate-700/70 bg-[#050811]/80 p-6">
                  <p className="font-display text-xs font-bold tracking-[0.14em] text-slate-400">
                    INTERACTUP · CONCEPT PREVIEW
                  </p>
                  <h4 className="mt-4 font-display text-2xl font-bold text-white">
                    {currentTier.label}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    Milestone level preview reached at {streak} simulated
                    sessions inside this browser demonstration.
                  </p>
                  <p className="mt-6 border-t border-slate-800 pt-3 font-mono text-[10px] text-slate-500">
                    NOT AN OFFICIAL OR VERIFIED CREDENTIAL
                  </p>
                </div>

                <p className="mb-2 font-mono text-xs text-slate-500">
                  Recent simulation log
                </p>
                <div className="divide-y divide-slate-800/70 border-t border-b border-slate-800/70 text-xs">
                  {history.length === 0 ? (
                    <p className="py-3 text-slate-500">
                      Click &ldquo;Simulate session&rdquo; to begin building a streak.
                    </p>
                  ) : (
                    history.map((entry, i) => (
                      <div
                        key={`${entry.label}-${i}`}
                        className="flex items-center justify-between py-2.5"
                      >
                        <span className="text-slate-300">{entry.label}</span>
                        <span
                          className={`font-mono ${
                            entry.type === 'win' ? 'text-cyan-300' : 'text-rose-300'
                          }`}
                        >
                          {entry.type === 'win' ? '+1' : '-2'}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <p className="mt-6 text-xs text-slate-500">
                Real participation certificates are issued solely through
                official InteractUp programmes.
              </p>
            </div>
          </Reveal>
        ) : (
          <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Builder Inputs */}
            <div className="border border-slate-800/90 bg-[#090e1d] p-6 sm:p-9 lg:col-span-6">
              <p className="font-mono text-xs text-cyan-300">
                Local Browser Draft Generator
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                Shape your story clearly.
              </h3>
              <p className="mt-2 text-xs text-slate-400">
                Everything below generates instantaneously in your browser—no
                external API or login required. Placeholder text is editable.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="li-name" className="mb-1.5 block text-xs text-slate-300">
                    Your name
                  </label>
                  <input
                    id="li-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="min-h-[44px] w-full border border-slate-800 bg-[#060914] px-4 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="li-role" className="mb-1.5 block text-xs text-slate-300">
                    Current role or study focus
                  </label>
                  <input
                    id="li-role"
                    type="text"
                    value={roleFocus}
                    onChange={(e) => setRoleFocus(e.target.value)}
                    className="min-h-[44px] w-full border border-slate-800 bg-[#060914] px-4 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="li-init" className="mb-1.5 block text-xs text-slate-300">
                    Initiatives or activities involved
                  </label>
                  <input
                    id="li-init"
                    type="text"
                    value={initiativesUsed}
                    onChange={(e) => setInitiativesUsed(e.target.value)}
                    className="min-h-[44px] w-full border border-slate-800 bg-[#060914] px-4 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="li-ach" className="mb-1.5 block text-xs text-slate-300">
                    Key achievement or project reflection
                  </label>
                  <textarea
                    id="li-ach"
                    rows={3}
                    value={achievement}
                    onChange={(e) => setAchievement(e.target.value)}
                    className="w-full border border-slate-800 bg-[#060914] px-4 py-3 text-sm text-white focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <div>
                  <span className="mb-2 block text-xs text-slate-300">Writing tone</span>
                  <div className="flex flex-wrap gap-2">
                    {(['confident', 'reflective', 'concise'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTone(t)}
                        className={`px-4 py-2 text-xs font-medium capitalize transition-colors ${
                          tone === t
                            ? 'bg-violet-600 text-white'
                            : 'border border-slate-800 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Copy Preview */}
            <div className="flex flex-col gap-6 border border-slate-800/90 bg-[#0a1022] p-6 sm:p-9 lg:col-span-6">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="font-mono text-xs text-cyan-300">
                    Suggested LinkedIn Headline
                  </p>
                  <button
                    type="button"
                    onClick={() => copyText('headline', generatedHeadline)}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white"
                  >
                    {copiedKey === 'headline' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-cyan-300" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="border border-slate-800 bg-[#050811] p-4 text-sm font-medium leading-relaxed text-white">
                  {generatedHeadline}
                </div>
              </div>

              <div className="flex-1">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="font-mono text-xs text-cyan-300">
                    Suggested About Summary
                  </p>
                  <button
                    type="button"
                    onClick={() => copyText('about', generatedAbout)}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white"
                  >
                    {copiedKey === 'about' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-cyan-300" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="whitespace-pre-line border border-slate-800 bg-[#050811] p-5 text-sm leading-[1.75] text-slate-300">
                  {generatedAbout}
                </div>
              </div>

              <p className="text-xs text-slate-500">
                Always verify your personal details accurately before publishing
                to LinkedIn.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
