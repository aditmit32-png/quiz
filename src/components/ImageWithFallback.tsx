import { useState } from 'react';
import { Trophy } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackLabel = 'Crease & Crown Archive',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-primary via-light-primary-container to-light-inverse-surface text-light-on-primary ${className}`}
        role="img"
        aria-label={alt}
      >
        <Trophy className="w-8 h-8 opacity-80" aria-hidden="true" />
        <span className="font-mono text-mono-sm opacity-85 px-4 text-center">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
