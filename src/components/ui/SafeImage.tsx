import { Layers } from 'lucide-react';
import { useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | undefined>(undefined);
  const hasError = !src || failedSrc === src;

  if (hasError) {
    return (
      <figure
        aria-label={alt}
        className={`flex flex-col items-start justify-between bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200 p-6 text-zinc-700 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-800 dark:text-zinc-300 ${className}`}
      >
        <Layers className="h-6 w-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
        <figcaption className="space-y-1">
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Arquitectura · Caso de estudio
          </p>
          <p className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {fallbackTitle}
          </p>
        </figcaption>
      </figure>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
