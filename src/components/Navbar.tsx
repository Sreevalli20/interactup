import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const DESKTOP_NAV_ITEMS = [
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'initiatives', label: 'Initiatives' },
  { id: 'live-projects', label: 'Live Projects' },
  { id: 'speaker-booth', label: 'Speaker Booth' },
  { id: 'events', label: 'Events' },
  { id: 'partnerships', label: 'Partnerships' },
  { id: 'leadership', label: 'Leadership' },
] as const;

const MOBILE_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'initiatives', label: 'Initiatives' },
  { id: 'live-projects', label: 'Live Projects' },
  { id: 'speaker-booth', label: 'Speaker Booth' },
  { id: 'find-circle', label: 'Find Your Circle' },
  { id: 'events', label: 'Events' },
  { id: 'community', label: 'Community & Global' },
  { id: 'partnerships', label: 'Campus & Corporate' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
] as const;

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-slate-800/80 bg-[#050811]/92 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-[#050811]/88 via-[#050811]/45 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-display text-lg font-extrabold tracking-[0.08em] text-white transition-opacity hover:opacity-85 whitespace-nowrap shrink-0"
          >
            INTERACTUP
          </a>

          {/* Zone 2: Clean single-line desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {DESKTOP_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative py-1 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-gradient-to-r from-violet-400 to-cyan-300 transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="hidden border border-slate-500/50 bg-white/[0.06] px-5 py-2 text-[13px] font-medium text-white transition-all duration-200 hover:border-violet-400 hover:bg-violet-600 whitespace-nowrap shrink-0 sm:inline-flex"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center border border-slate-700/70 bg-[#090e1d]/80 text-slate-200 transition-colors hover:border-violet-400/70 hover:text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer covering all 12 destinations */}
      <div
        className={`fixed inset-0 z-30 overflow-y-auto bg-[#050811]/98 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav
          aria-label="Mobile navigation"
          className="flex min-h-full flex-col justify-between px-6 pt-24 pb-10"
        >
          <div className="flex flex-col divide-y divide-slate-800/80 border-t border-b border-slate-800/80">
            {MOBILE_NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="flex items-baseline justify-between py-3.5 font-display text-xl font-semibold text-slate-200 transition-colors hover:text-cyan-300"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-slate-500">
                  {String(idx).padStart(2, '0')}
                </span>
              </a>
            ))}
          </div>
          <p className="mt-8 text-xs leading-relaxed text-slate-500">
            Where potential finds its people, purpose finds its voice, and ideas
            become impact.
          </p>
        </nav>
      </div>
    </>
  );
}
