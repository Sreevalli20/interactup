import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { SPEAKER_TOPICS } from '../data/interactupData';
import { Reveal } from './Reveal';

type BoothStatus = 'idle' | 'running' | 'paused' | 'completed';
type CaptureMode = 'simulation' | 'mic_only' | 'mic_transcript';

const TOTAL_SECONDS = 30;
const FILLER_REGEX = /\b(um|uh|like|basically|actually|literally|you know|sort of|kind of)\b/gi;

interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((e: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export function SpeakerBoothSection() {
  const [topicIdx, setTopicIdx] = useState(0);
  const [status, setStatus] = useState<BoothStatus>('idle');
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [captureMode, setCaptureMode] = useState<CaptureMode>('simulation');
  const [useRealMic, setUseRealMic] = useState(false);
  const [micNote, setMicNote] = useState<string | null>(null);
  const [transcript, setTranscript] = useState('');
  const [manualConfidence, setManualConfidence] = useState<number>(3);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const rafRef = useRef<number>(0);

  const topic = SPEAKER_TOPICS[topicIdx] ?? SPEAKER_TOPICS[0];

  const stopMediaResources = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore stop errors
      }
      recognitionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      stopMediaResources();
      window.cancelAnimationFrame(rafRef.current);
    };
  }, [stopMediaResources]);

  // Timer progression
  useEffect(() => {
    if (status !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          stopMediaResources();
          setStatus('completed');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [status, stopMediaResources]);

  // Live or simulated waveform canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    let phase = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, w, h);

      const bars = w < 420 ? 34 : 58;
      const gap = w / bars;
      const barWidth = Math.max(2, gap * 0.45);
      const midY = h / 2;

      let freqData: Uint8Array<ArrayBuffer> | null = null;
      if (analyserRef.current && status === 'running') {
        freqData = new Uint8Array(analyserRef.current.frequencyBinCount);
        analyserRef.current.getByteFrequencyData(freqData);
      }

      for (let i = 0; i < bars; i++) {
        let amp = 0.08;
        if (freqData && status === 'running') {
          const idx = Math.floor((i / bars) * (freqData.length * 0.65));
          amp = Math.max(0.08, freqData[idx] / 255);
        } else if (status === 'running' && !prefersReduced) {
          const centerWeight = 1 - Math.abs(i - bars / 2) / (bars / 2);
          amp =
            0.14 +
            centerWeight *
              (0.32 + 0.34 * Math.abs(Math.sin(phase * 1.9 + i * 0.35)));
        } else if (status === 'paused') {
          amp = 0.12 + 0.08 * Math.abs(Math.sin(i * 0.45));
        } else {
          amp = 0.06 + 0.04 * Math.abs(Math.sin(i * 0.3));
        }

        const barHeight = Math.max(4, amp * (h * 0.78));
        const x = i * gap + (gap - barWidth) / 2;

        const ratio = i / bars;
        const grad = ctx.createLinearGradient(0, midY - barHeight / 2, 0, midY + barHeight / 2);
        if (ratio < 0.35) {
          grad.addColorStop(0, '#a78bfa');
          grad.addColorStop(1, '#6366f1');
        } else if (ratio < 0.7) {
          grad.addColorStop(0, '#60a5fa');
          grad.addColorStop(1, '#8b5cf6');
        } else {
          grad.addColorStop(0, '#67e8f9');
          grad.addColorStop(1, '#3b82f6');
        }

        ctx.fillStyle = status === 'idle' ? 'rgba(148,163,184,0.28)' : grad;
        ctx.fillRect(x, midY - barHeight / 2, barWidth, barHeight);
      }

      if (status === 'running' && !prefersReduced) {
        phase += 0.065;
        rafRef.current = window.requestAnimationFrame(render);
      }
    };

    render();
    return () => window.cancelAnimationFrame(rafRef.current);
  }, [status, captureMode]);

  const startSession = async () => {
    setTranscript('');
    setMicNote(null);
    setSecondsLeft(TOTAL_SECONDS);

    if (useRealMic && typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        const audioCtx = new AudioContext();
        audioCtxRef.current = audioCtx;
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        source.connect(analyser);
        analyserRef.current = analyser;

        // Optional SpeechRecognition if supported in browser
        const win = window as unknown as {
          SpeechRecognition?: new () => BrowserSpeechRecognition;
          webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
        };
        const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

        if (SpeechRec) {
          try {
            const rec = new SpeechRec();
            rec.continuous = true;
            rec.interimResults = true;
            rec.lang = 'en-IN';
            rec.onresult = (e) => {
              let full = '';
              for (let i = 0; i < e.results.length; i++) {
                full += e.results[i][0].transcript + ' ';
              }
              setTranscript(full.trim());
            };
            rec.onerror = () => {
              setCaptureMode('mic_only');
            };
            rec.start();
            recognitionRef.current = rec;
            setCaptureMode('mic_transcript');
          } catch {
            setCaptureMode('mic_only');
          }
        } else {
          setCaptureMode('mic_only');
          setMicNote('Live microphone waveform active. Browser speech transcription is unavailable here.');
        }
      } catch {
        setCaptureMode('simulation');
        setUseRealMic(false);
        setMicNote('Microphone access was unavailable or declined. Switched gracefully to Practice Simulation Mode.');
      }
    } else {
      setCaptureMode('simulation');
      if (useRealMic) {
        setMicNote('Microphone API unavailable in this browser. Running Practice Simulation Mode.');
      }
    }

    setStatus('running');
  };

  const pauseOrResume = () => {
    if (status === 'running') {
      setStatus('paused');
    } else if (status === 'paused') {
      setStatus('running');
    }
  };

  const restartSession = () => {
    stopMediaResources();
    setStatus('idle');
    setSecondsLeft(TOTAL_SECONDS);
    setTranscript('');
    setMicNote(null);
  };

  const shuffleTopic = () => {
    const next = (topicIdx + 1 + Math.floor(Math.random() * (SPEAKER_TOPICS.length - 1))) % SPEAKER_TOPICS.length;
    setTopicIdx(next);
    if (status === 'completed') restartSession();
  };

  const words = transcript.trim() ? transcript.trim().split(/\s+/).length : 0;
  const elapsed = Math.max(1, TOTAL_SECONDS - secondsLeft);
  const wpm = words > 0 ? Math.round((words / elapsed) * 60) : 0;
  const fillerMatches = transcript.match(FILLER_REGEX) ?? [];

  const modeLabel =
    captureMode === 'mic_transcript'
      ? 'Live Microphone & Transcript'
      : captureMode === 'mic_only'
        ? 'Live Microphone Waveform (No Transcript)'
        : 'Manual Practice Simulation Mode';

  return (
    <section
      id="speaker-booth"
      className="relative scroll-mt-16 overflow-hidden border-t border-slate-800/70 bg-[#050811] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[-80px] h-[420px] w-[420px] rounded-full bg-violet-700/14 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300/90">
              04. 30-Second Speaker Booth
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.3vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.03em] text-white">
              Your voice deserves a stage.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-xl text-base leading-[1.7] text-slate-300">
              Practice impromptu thinking under a calm 30-second spotlight. Use
              your browser microphone when permitted, or run a graceful manual
              practice session.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80} className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Booth Console */}
          <div className="flex flex-col justify-between border border-slate-800/90 bg-gradient-to-b from-[#0d142a] to-[#080d1d] p-6 sm:p-10 lg:col-span-8">
            <div>
              {/* Top Prompt Meta & Mode Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
                <div className="text-xs text-slate-400">
                  <span className="font-mono text-cyan-300">{topic.category}</span>
                  <span aria-hidden="true" className="mx-2 text-slate-600">
                    ·
                  </span>
                  <span>{modeLabel}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={status === 'running'}
                    onClick={() => setUseRealMic((prev) => !prev)}
                    className={`inline-flex min-h-[38px] items-center gap-2 border px-3.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-50 whitespace-nowrap ${
                      useRealMic
                        ? 'border-cyan-400/70 bg-cyan-400/10 text-cyan-200'
                        : 'border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'
                    }`}
                  >
                    {useRealMic ? (
                      <Mic className="h-3.5 w-3.5" />
                    ) : (
                      <MicOff className="h-3.5 w-3.5" />
                    )}
                    <span>{useRealMic ? 'Mic enabled' : 'Use mic (optional)'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={shuffleTopic}
                    className="inline-flex min-h-[38px] items-center gap-2 border border-slate-700 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-violet-400 hover:text-white whitespace-nowrap"
                  >
                    <Shuffle className="h-3.5 w-3.5" />
                    <span>New topic</span>
                  </button>
                </div>
              </div>

              {/* Impromptu Topic Prompt */}
              <div className="py-8">
                <p className="font-mono text-xs text-slate-500">
                  Impromptu prompt
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold leading-[1.18] tracking-tight text-white sm:text-3xl lg:text-4xl">
                  &ldquo;{topic.prompt}&rdquo;
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400">
                  Coaching cue: {topic.tip}
                </p>
              </div>

              {/* Sound-Wave Graphic */}
              <div className="border border-slate-800/80 bg-[#050811] px-4 py-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs text-slate-500">
                    {status === 'running'
                      ? captureMode === 'simulation'
                        ? 'Simulated practice rhythm'
                        : 'Live audio waveform'
                      : status === 'completed'
                        ? 'Session complete'
                        : 'Ready when you are'}
                  </span>
                  <span
                    className={`font-mono text-2xl font-medium tabular-nums sm:text-3xl ${
                      secondsLeft <= 7 && status === 'running'
                        ? 'text-cyan-300'
                        : 'text-white'
                    }`}
                  >
                    00:{String(secondsLeft).padStart(2, '0')}
                  </span>
                </div>

                <canvas
                  ref={canvasRef}
                  aria-label="Speaking waveform visualizer"
                  className="h-24 w-full sm:h-28"
                />

                {/* Smooth countdown rail */}
                <div className="mt-4 h-1 w-full bg-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-300 transition-all duration-1000 linear"
                    style={{ width: `${(secondsLeft / TOTAL_SECONDS) * 100}%` }}
                  />
                </div>
              </div>

              {micNote && (
                <p className="mt-4 text-xs leading-relaxed text-amber-200/90">
                  {micNote}
                </p>
              )}

              {transcript && (
                <div className="mt-4 border-t border-slate-800/80 pt-4">
                  <p className="font-mono text-[11px] text-cyan-300">
                    Live browser transcript
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {transcript}
                  </p>
                </div>
              )}
            </div>

            {/* Playback Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-6">
              {status === 'idle' || status === 'completed' ? (
                <button
                  type="button"
                  onClick={startSession}
                  className="inline-flex min-h-[46px] items-center gap-2 bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-violet-500 hover:to-blue-500 whitespace-nowrap"
                >
                  <Play className="h-4 w-4" />
                  <span>
                    {status === 'completed' ? 'Practice again' : 'Start 30s session'}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={pauseOrResume}
                  className="inline-flex min-h-[46px] items-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-[#050811] transition-colors hover:bg-cyan-200 whitespace-nowrap"
                >
                  {status === 'running' ? (
                    <>
                      <Pause className="h-4 w-4" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      <span>Resume</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={restartSession}
                className="inline-flex min-h-[46px] items-center gap-2 border border-slate-700 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Restart</span>
              </button>
            </div>
          </div>

          {/* Honest Demonstration Scorecard & Suggestions */}
          <div className="flex flex-col justify-between border border-slate-800/90 bg-[#090e1d] p-6 sm:p-8 lg:col-span-4">
            <div>
              <p className="font-mono text-xs text-cyan-300/90">
                {captureMode === 'mic_transcript' && words > 0
                  ? 'Browser Transcript Summary'
                  : 'Demonstration Scorecard'}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                {status === 'completed'
                  ? 'Take a breath — round complete.'
                  : 'Instant practice reflection'}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {captureMode === 'mic_transcript' && words > 0
                  ? 'Counts below are measured locally from your browser transcript only—not cloud AI grading.'
                  : 'When no live speech transcript is available, this panel acts as an honest manual self-check tool rather than claiming simulated AI scoring.'}
              </p>

              <dl className="mt-6 divide-y divide-slate-800/80 border-t border-b border-slate-800/80 text-sm">
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-slate-400">Mode</dt>
                  <dd className="text-right font-mono text-xs text-slate-200">
                    {captureMode === 'mic_transcript'
                      ? 'Live Transcript'
                      : captureMode === 'mic_only'
                        ? 'Live Mic'
                        : 'Simulated Practice'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-slate-400">Words captured</dt>
                  <dd className="font-mono tabular-nums text-white">
                    {captureMode === 'mic_transcript' ? words : '— (manual mode)'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-slate-400">Estimated pace</dt>
                  <dd className="font-mono tabular-nums text-white">
                    {captureMode === 'mic_transcript' && words > 0
                      ? `${wpm} WPM`
                      : '— (manual mode)'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-slate-400">Common filler cues</dt>
                  <dd className="font-mono tabular-nums text-white">
                    {captureMode === 'mic_transcript' && words > 0
                      ? fillerMatches.length
                      : '— (manual mode)'}
                  </dd>
                </div>
              </dl>

              {/* Self-assessment check */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <label htmlFor="self-confidence" className="text-slate-300">
                    Self-rated composure
                  </label>
                  <span className="font-mono tabular-nums text-cyan-300">
                    {manualConfidence} / 5
                  </span>
                </div>
                <input
                  id="self-confidence"
                  type="range"
                  min={1}
                  max={5}
                  value={manualConfidence}
                  onChange={(e) => setManualConfidence(Number(e.target.value))}
                  className="w-full accent-violet-500"
                />
              </div>
            </div>

            <div className="mt-8 border-t border-slate-800/80 pt-5">
              <p className="mb-2 font-mono text-xs text-slate-500">
                Suggested next focus
              </p>
              <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
                <li>• Open with one clear headline idea in the first 5 seconds.</li>
                <li>• Trade hurried filler words for a calm 1-second pause.</li>
                <li>• Land your final sentence deliberately before 00:00.</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
