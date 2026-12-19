import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  kicker?: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, title, kicker, children }: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-[#03050c]/80 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="animate-modal-in relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-slate-700/60 bg-[#0a1020] shadow-2xl shadow-black/70">
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-slate-800/80 bg-[#0a1020]/95 px-6 py-5 backdrop-blur-sm sm:px-8">
          <div className="min-w-0">
            {kicker && (
              <p className="mb-1.5 font-mono text-xs tracking-wider text-cyan-300/90">
                {kicker}
              </p>
            )}
            <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-700/70 text-slate-300 transition-colors hover:border-violet-400/60 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="px-6 py-6 sm:px-8 sm:py-8">{children}</div>
      </div>
    </div>
  );
}
