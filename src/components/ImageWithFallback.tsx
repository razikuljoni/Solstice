import { useState } from 'react';
import { LampFloor } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  darkFallback?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle = 'Solstice One',
  darkFallback = false,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${
          darkFallback
            ? 'bg-hero-surface text-on-hero-surface border border-ink'
            : 'bg-paper text-ink border border-border'
        } ${className}`}
      >
        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
          <LampFloor className="w-7 h-7 text-accent" aria-hidden="true" />
        </div>
        <span className="font-label text-xs tracking-wide opacity-80">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
