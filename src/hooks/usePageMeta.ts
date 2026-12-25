import { useEffect } from 'react';

const SITE_BASE_URL = 'https://ebgcu.github.io/Portafolio-CV/';

interface PageMetaOptions {
  title: string;
  description?: string;
  locale?: 'es_ES' | 'en_US';
  canonicalPath?: string;
  robots?: 'index, follow' | 'noindex, follow';
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

export function usePageMeta({
  title,
  description,
  locale,
  canonicalPath = '',
  robots = 'index, follow',
}: PageMetaOptions): void {
  useEffect(() => {
    document.title = title;
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="robots"]', robots);

    if (description) {
      setMetaContent('meta[name="description"]', description);
      setMetaContent('meta[property="og:description"]', description);
      setMetaContent('meta[name="twitter:description"]', description);
    }

    if (locale) {
      setMetaContent('meta[property="og:locale"]', locale);
    }

    const fullUrl = canonicalPath
      ? `${SITE_BASE_URL}${canonicalPath}`
      : SITE_BASE_URL;
    setMetaContent('meta[property="og:url"]', fullUrl);
    setMetaContent('meta[name="twitter:url"]', fullUrl);

    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) {
      // Search engines strip hash fragments (#/...) during indexing; keep canonical at the root document URL.
      const canonicalHref = canonicalPath.startsWith('#') ? SITE_BASE_URL : fullUrl;
      canonicalEl.setAttribute('href', canonicalHref);
    }
  }, [title, description, locale, canonicalPath, robots]);
}
