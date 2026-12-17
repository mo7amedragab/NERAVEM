import { useState } from 'react';
import { Layers } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  scrimClass?: string;
  className?: string;
  imgClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  priority = false,
  scrimClass = '',
  className = '',
  imgClassName = '',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#090E1A] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0F1626] p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <Layers className="h-7 w-7 text-[var(--accent)]" aria-hidden="true" />
          <p className="max-w-sm text-xs leading-relaxed text-[#CBD5E1]">{alt}</p>
        </div>
      )}
      {scrimClass && (
        <div className={`pointer-events-none absolute inset-0 ${scrimClass}`} aria-hidden="true" />
      )}
    </div>
  );
}
