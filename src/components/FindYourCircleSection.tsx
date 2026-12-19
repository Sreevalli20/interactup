import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { INITIATIVES, type InitiativeItem } from '../data/interactupData';
import { Reveal } from './Reveal';

interface FindYourCircleSectionProps {
  onInspectInitiative: (initiativeId: string) => void;
}

const PROFILES = [
  {
    id: 'student',
    label: 'College or School Student',
    detail: 'Looking to build confidence, practical projects, and peers nationwide.',
  },
  {
    id: 'professional',
    label: 'Early-Career Professional',
    detail: 'Growing leadership depth, career clarity, and mentorship circles.',
  },
  {
    id: 'founder',
    label: 'Aspiring Founder / Builder',
    detail: 'Testing models, sharpening pitches, and validating venture ideas.',
  },
  {
    id: 'creative',
    label: 'Creator, Writer or Performer',
    detail: 'Exploring stage expression, storytelling, and community care.',
  },
];

const GOALS = [
  { id: 'speaking', label: 'Public speaking & clarity', detail: 'Conquer hesitation and express ideas with presence.' },
  { id: 'career', label: 'Career readiness & branding', detail: 'Live briefs, networking, and stronger portfolios.' },
  { id: 'innovation', label: 'Innovation & startups', detail: 'Brainstorming, mental models, and venture building.' },
  { id: 'leadership', label: 'Leadership & stewardship', detail: 'Guiding peers, teams, and real initiatives.' },
  { id: 'network', label: 'Community & global peers', detail: 'Warm circles, friendships, and international rooms.' },
  { id: 'impact', label: 'Real-world social impact', detail: 'Grassroots drives, research, and civic contribution.' },
];

const FREQUENCIES = [
  { id: 'casual', label: 'Monthly / Casual', detail: 'Low-pressure salons, talks, and open mixers.' },
  { id: 'biweekly', label: 'Every Two Weeks', detail: 'Balanced rhythm alongside classes or work.' },
  { id: 'weekly', label: 'Weekly Practice', detail: 'Consistent speaking, labs, and peer energy.' },
  { id: 'intensive', label: 'Project Sprints', detail: 'Hands-on building, live audits, and deep dives.' },
];

export function FindYourCircleSection({
  onInspectInitiative,
}: FindYourCircleSectionProps) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<string>('');
  const [goal, setGoal] = useState<string>('');
  const [frequency, setFrequency] = useState<string>('');

  const recommendations = useMemo<InitiativeItem[]>(() => {
    if (step < 3) return [];
    const scored = INITIATIVES.map((item) => {
      let score = 0;
      if (item.profiles.includes(profile)) score += 3;
      if (item.goals.includes(goal)) score += 4;
      if (item.frequencies.includes(frequency)) score += 2;
      return { item, score };
    });
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((entry) => entry.item);
  }, [step, profile, goal, frequency]);

  const reset = () => {
    setStep(0);
    setProfile('');
    setGoal('');
    setFrequency('');
  };

  const canAdvance =
    (step === 0 && Boolean(profile)) ||
    (step === 1 && Boolean(goal)) ||
    (step === 2 && Boolean(frequency));

  return (
    <section
      id="find-circle"
      className="relative scroll-mt-16 border-t border-slate-800/70 bg-[#070b18] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-12 text-center">
          <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300/90">
            05. Find Your Circle
          </p>
          <h2 className="font-display text-[clamp(2.1rem,4.3vw,3.5rem)] leading-[1.04] font-bold tracking-[-0.03em] text-white">
            Three questions. Your starting circle.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-[1.7] text-slate-300">
            Match your current stage, ambition, and schedule to the InteractUp
            initiatives built for you—all computed locally in your browser.
          </p>
        </Reveal>

        <Reveal delay={80} className="border border-slate-800/90 bg-[#0a1022] p-6 sm:p-10">
          {/* Progress header */}
          <div className="mb-8 flex items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
            <div className="flex items-center gap-3">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      step === idx
                        ? 'text-cyan-300'
                        : step > idx
                          ? 'text-violet-300'
                          : 'text-slate-600'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={`h-0.5 w-8 transition-colors sm:w-14 ${
                      step > idx
                        ? 'bg-violet-500'
                        : step === idx
                          ? 'bg-cyan-300'
                          : 'bg-slate-800'
                    }`}
                  />
                </div>
              ))}
            </div>
            <span className="font-mono text-xs text-slate-400">
              {step < 3 ? `Step ${step + 1} of 3` : 'Your Matches'}
            </span>
          </div>

          {step === 0 && (
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Which best describes you right now?
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {PROFILES.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setProfile(opt.id)}
                    className={`border p-5 text-left transition-all ${
                      profile === opt.id
                        ? 'border-violet-400 bg-violet-600/20 text-white'
                        : 'border-slate-800 bg-[#060914] text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    <p className="font-display text-lg font-semibold">{opt.label}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {opt.detail}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                What would you love to build first?
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {GOALS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setGoal(opt.id)}
                    className={`border p-5 text-left transition-all ${
                      goal === opt.id
                        ? 'border-cyan-400 bg-cyan-400/12 text-white'
                        : 'border-slate-800 bg-[#060914] text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    <p className="font-display text-base font-semibold">{opt.label}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {opt.detail}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                How often do you prefer to participate?
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {FREQUENCIES.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFrequency(opt.id)}
                    className={`border p-5 text-left transition-all ${
                      frequency === opt.id
                        ? 'border-violet-400 bg-violet-600/20 text-white'
                        : 'border-slate-800 bg-[#060914] text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    <p className="font-display text-lg font-semibold">{opt.label}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {opt.detail}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className="font-mono text-xs text-cyan-300">
                Personalized recommendation (local demo match)
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Start with these three InteractUp circles.
              </h3>

              <div className="mt-7 grid gap-5 md:grid-cols-3">
                {recommendations.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between border border-slate-800 bg-[#060914] p-6"
                  >
                    <div>
                      <p className="font-mono text-xs text-violet-300">
                        Match 0{idx + 1} · {item.group}
                      </p>
                      <h4 className="mt-2 font-display text-xl font-bold text-white">
                        {item.name}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {item.purpose}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectInitiative(item.id)}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white"
                    >
                      <span>Inspect initiative</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quiz Footer Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-6">
            {step > 0 && step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex min-h-[42px] items-center gap-2 border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back</span>
              </button>
            ) : step === 3 ? (
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-[42px] items-center gap-2 border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:border-cyan-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retake quiz</span>
              </button>
            ) : (
              <span className="text-xs text-slate-500">
                Select one option to continue
              </span>
            )}

            {step < 3 && (
              <button
                type="button"
                disabled={!canAdvance}
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex min-h-[44px] items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-2.5 text-xs font-semibold text-white transition-all hover:from-violet-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>{step === 2 ? 'Reveal my circle' : 'Next question'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
