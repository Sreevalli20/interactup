import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';

type EnquiryMode = 'general' | 'partnership';

const ENQUIRY_TOPICS = [
  'College / Campus Partnership',
  'Corporate Collaboration / Live Project',
  'Mystery Audit',
  'Fixed Asset Audit',
  'Stock Audit',
  'Pan-India Market & Youth Research',
  'Campus Activation & Youth Awareness',
  'Corporate Collaborations & Competitions',
  'International Delegation / Global Cohort',
];

interface ContactSectionProps {
  prefilledTrack?: string;
}

export function ContactSection({ prefilledTrack }: ContactSectionProps) {
  const [mode, setMode] = useState<EnquiryMode>('general');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    mode: EnquiryMode;
    name: string;
    email: string;
    topic: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledTrack) {
      setMode('partnership');
      setTopic(
        ENQUIRY_TOPICS.includes(prefilledTrack)
          ? prefilledTrack
          : ENQUIRY_TOPICS[1]
      );
      setSubmittedRecord(null);
      setError(null);
    }
  }, [prefilledTrack]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name so the local confirmation can address you.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setError('Please enter a valid email address format (for example, name@domain.com).');
      return;
    }

    if (trimmedMessage.length < 12) {
      setError('Please share a brief note of at least 12 characters describing your interest.');
      return;
    }

    setError(null);
    setSubmittedRecord({
      mode,
      name: trimmedName,
      email: trimmedEmail,
      topic: mode === 'partnership' ? topic : 'General Community Enquiry',
    });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setError(null);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 border-t border-slate-800/70 bg-[#050811] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <Reveal className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300/90">
              10. Contact & Enquiries
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.1vw,3.5rem)] leading-[1.04] font-bold tracking-[-0.03em] text-white">
              Start a conversation with InteractUp.
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-slate-300">
              Reach out regarding student initiatives, campus chapters,
              Pan-India live projects, or institutional collaborations.
            </p>

            <div className="mt-10 divide-y divide-slate-800/80 border-t border-b border-slate-800/80 text-sm">
              <div className="py-4">
                <p className="font-mono text-xs text-slate-500">Frontend Demo Notice</p>
                <p className="mt-1 text-slate-300">
                  This enquiry flow runs purely in your browser. No data is
                  transmitted to an external server or stored remotely.
                </p>
              </div>
              <div className="py-4">
                <p className="font-mono text-xs text-slate-500">Official Reference</p>
                <p className="mt-1 text-slate-300">
                  Official platform:{' '}
                  <a
                    href="https://interactup.in/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-300 underline underline-offset-4 hover:text-white"
                  >
                    interactup.in
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="border border-slate-800/90 bg-[#0a1022] p-6 sm:p-10 lg:col-span-7">
            <div className="mb-8 inline-flex border border-slate-800 bg-[#060914] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('general');
                  setSubmittedRecord(null);
                }}
                className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === 'general'
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                General Enquiry
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('partnership');
                  setSubmittedRecord(null);
                }}
                className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === 'partnership'
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Campus / Corporate Proposal
              </button>
            </div>

            {submittedRecord ? (
              <div className="py-6">
                <div className="flex items-start gap-3 text-cyan-200">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Enquiry preview saved locally.
                    </h3>
                    <p className="mt-2 text-sm leading-[1.7] text-slate-300">
                      Thank you, <span className="font-semibold text-white">{submittedRecord.name}</span>.
                      Because this build is frontend-only, nothing was sent to a
                      live backend.
                    </p>
                  </div>
                </div>

                <dl className="mt-7 divide-y divide-slate-800/80 border-t border-b border-slate-800/80 text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-slate-500">Enquiry type</dt>
                    <dd className="text-slate-200">
                      {submittedRecord.mode === 'partnership'
                        ? 'Campus / Corporate Proposal'
                        : 'General Enquiry'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-slate-500">Topic</dt>
                    <dd className="text-right text-slate-200">{submittedRecord.topic}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-slate-500">Email entered</dt>
                    <dd className="text-slate-200">{submittedRecord.email}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 border border-slate-600 px-5 py-2.5 text-xs font-semibold text-white hover:border-cyan-300"
                >
                  Draft another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-slate-300">
                      Your name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="min-h-[46px] w-full border border-slate-800 bg-[#060914] px-4 text-sm text-white placeholder:text-slate-600 focus:border-violet-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-slate-300">
                      Email address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="min-h-[46px] w-full border border-slate-800 bg-[#060914] px-4 text-sm text-white placeholder:text-slate-600 focus:border-violet-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-org" className="mb-2 block text-xs font-medium text-slate-300">
                      {mode === 'partnership'
                        ? 'College, company or organisation'
                        : 'City or campus (optional)'}
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder={mode === 'partnership' ? 'Organisation name' : 'Where are you joining from?'}
                      className="min-h-[46px] w-full border border-slate-800 bg-[#060914] px-4 text-sm text-white placeholder:text-slate-600 focus:border-violet-400 focus:outline-none"
                    />
                  </div>
                  {mode === 'partnership' && (
                    <div>
                      <label htmlFor="contact-topic" className="mb-2 block text-xs font-medium text-slate-300">
                        Partnership track
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="min-h-[46px] w-full border border-slate-800 bg-[#060914] px-4 text-sm text-white focus:border-violet-400 focus:outline-none"
                      >
                        {ENQUIRY_TOPICS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-slate-300">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your interest, chapter idea, or live-project collaboration..."
                    className="w-full resize-y border border-slate-800 bg-[#060914] px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-violet-400 focus:outline-none"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 border border-rose-500/40 bg-rose-950/30 px-4 py-3 text-xs text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-slate-500">
                    Frontend-only confirmation · No data leaves your browser.
                  </p>
                  <button
                    type="submit"
                    className="group inline-flex min-h-[48px] items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 px-7 py-3 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-blue-500 whitespace-nowrap"
                  >
                    <span>Send Enquiry (Demo)</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
