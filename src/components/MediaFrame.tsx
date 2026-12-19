import { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel = 'INTERACTUP Visual',
  loading = 'lazy',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#090e1d] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0e1529] via-[#131b38] to-[#090e1d] p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <Compass className="h-7 w-7 text-cyan-300/60" aria-hidden="true" />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {fallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
}
