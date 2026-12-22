import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { sanitizeLinkUrl } from '@/utils/security';

interface SafeExternalLinkProps
  extends Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'href' | 'target' | 'rel' | 'children'
  > {
  href: string | undefined;
  children: ReactNode;
}

export function SafeExternalLink({
  href,
  className,
  children,
  ...rest
}: SafeExternalLinkProps) {
  const safeLink = sanitizeLinkUrl(href);

  if (!safeLink) {
    return (
      <span
        className={className}
        aria-disabled="true"
        aria-label={rest['aria-label']}
      >
        {children}
      </span>
    );
  }

  if (safeLink.isMailto) {
    return (
      <a href={safeLink.href} className={className} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a
      href={safeLink.href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      referrerPolicy="no-referrer"
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}
