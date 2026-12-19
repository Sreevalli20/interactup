import { useEffect, useRef } from 'react';
import { ArrowRight, Compass, Radio } from 'lucide-react';
import { ECOSYSTEM_PILLARS, MEDIA_ASSETS } from '../data/interactupData';

interface HeroSectionProps {
  onExploreEcosystem: () => void;
  onFindCircle: () => void;
  onDiscoverLiveProjects: () => void;
}

export function HeroSection({
  onExploreEcosystem,
  onFindCircle,
  onDiscoverLiveProjects,
}: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -1000, y: -1000 };

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      hue: string;
    }

    const particles: Particle[] = [];
    const palette = [
      'rgba(139, 92, 246, 0.78)',
      'rgba(59, 130, 246, 0.75)',
      'rgba(34, 211, 238, 0.68)',
      'rgba(226, 232, 240, 0.45)',
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles.length = 0;
      const count = width < 768 ? 28 : 58;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: Math.random() * 1.7 + 0.9,
          hue: palette[i % palette.length],
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.16;
            ctx.strokeStyle = `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        const pdist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        if (pdist < 190) {
          const alpha = (1 - pdist / 190) * 0.36;
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.95;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        ctx.fillStyle = p.hue;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      } else {
        pointer.x = -1000;
        pointer.y = -1000;
      }
    };

    const handleLeave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050811] pt-24 pb-10"
    >
      {/* Full-bleed architectural hero image */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={MEDIA_ASSETS.hero}
          alt="Young thinkers collaborating in a dark glass architectural pavilion at twilight"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-48 scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050811]/92 via-[#050811]/60 to-[#050811]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050811]/95 via-[#050811]/45 to-[#050811]/72" />
      </div>

      {/* Controlled ambient gradients */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute -top-20 -left-16 h-[420px] w-[420px] rounded-full bg-violet-700/22 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-drift-reverse pointer-events-none absolute right-[-60px] bottom-[8%] h-[380px] w-[380px] rounded-full bg-blue-600/20 blur-[120px]"
      />

      {/* Interactive global community constellation canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />

      {/* Centerpiece */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
        <div className="max-w-4xl">
          <div
            className="animate-hero-fade mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-wide text-slate-300"
            style={{ animationDelay: '60ms' }}
          >
            <span className="font-display font-bold tracking-[0.14em] text-cyan-300">
              INTERACTUP
            </span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span>Global & Pan-India Youth Ecosystem</span>
            <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
              ·
            </span>
            <span className="hidden text-slate-400 sm:inline">
              Official reference: interactup.in
            </span>
          </div>

          <h1
            className="animate-hero-fade font-display text-[clamp(2.9rem,6.8vw,6rem)] leading-[0.97] font-bold tracking-[-0.035em] text-white"
            style={{ animationDelay: '140ms' }}
          >
            Your voice. Your ideas.{' '}
            <span className="bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-200 bg-clip-text text-transparent">
              Your world.
            </span>
          </h1>

          <p
            className="animate-hero-fade mt-7 max-w-2xl text-base leading-[1.7] text-slate-300 sm:text-lg lg:text-xl"
            style={{ animationDelay: '240ms' }}
          >
            An ecosystem where ambitious minds find their voice, discover
            opportunities, build meaningful connections and create real-world
            impact.
          </p>

          <div
            className="animate-hero-fade mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4"
            style={{ animationDelay: '340ms' }}
          >
            <button
              type="button"
              onClick={onExploreEcosystem}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/50 transition-all duration-200 hover:from-violet-500 hover:to-blue-500 whitespace-nowrap"
            >
              <span>Explore the Ecosystem</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={onFindCircle}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 border border-slate-400/40 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all duration-200 hover:border-cyan-300/70 hover:bg-white/[0.08] whitespace-nowrap"
            >
              <Compass className="h-4 w-4 text-cyan-300" />
              <span>Find Your Circle</span>
            </button>
            <button
              type="button"
              onClick={onDiscoverLiveProjects}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 px-3 py-3 text-sm font-medium text-slate-300 underline decoration-slate-600 underline-offset-8 transition-colors hover:text-white hover:decoration-violet-400 whitespace-nowrap"
            >
              <Radio className="h-4 w-4 text-violet-300" />
              <span>Discover Live Projects</span>
            </button>
          </div>
        </div>
      </div>

      {/* Attributed organisational scale + pillars introduction */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div
          id="about"
          className="scroll-mt-24 grid gap-6 border-t border-slate-800/80 pt-7 md:grid-cols-12 md:items-end"
        >
          <div className="flex flex-wrap gap-x-10 gap-y-4 md:col-span-5">
            <div>
              <p className="font-display text-3xl font-bold tabular-nums text-white sm:text-4xl">
                6,000+
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Member community · per interactup.in
              </p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold tabular-nums text-white sm:text-4xl">
                45+
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Campus chapter reach · per interactup.in
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 text-xs text-slate-400 sm:grid-cols-2 lg:grid-cols-4 md:col-span-7">
            {ECOSYSTEM_PILLARS.map((pillar) => (
              <div key={pillar.id}>
                <p className="font-mono text-[11px] text-cyan-300/90">
                  {pillar.index}. {pillar.title}
                </p>
                <p className="mt-1 leading-relaxed text-slate-300">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
