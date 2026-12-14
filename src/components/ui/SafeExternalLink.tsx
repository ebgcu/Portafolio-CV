import type { ReactNode } from 'react';
import { sanitizeExternalUrl } from '@/utils/security';

interface SafeExternalLinkProps {
  href: string | undefined;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}

export function SafeExternalLink({
  href,
  className,
  ariaLabel,
  children,
}: SafeExternalLinkProps) {
  const safeHref = sanitizeExternalUrl(href);

  if (!safeHref) {
    return (
      <span className={className} aria-disabled="true">
        {children}
      </span>
    );
  }

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer nofollow"
      referrerPolicy="no-referrer"
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
}
