import type { ThemeMode } from '@/types/portfolio';

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export const CONTACT_LIMITS = {
  emailMax: 254,
  mailtoMaxUri: 1900,
} as const;

function stripControlCharacters(value: string, allowNewlines: boolean): string {
  let result = '';
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (allowNewlines && code === 10) {
      result += '\n';
      continue;
    }
    if (code < 32 || code === 127) {
      if (!allowNewlines) {
        result += ' ';
      }
      continue;
    }
    result += value.charAt(i);
  }
  return result;
}

function hasControlCharacters(value: string): boolean {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code < 32 || code === 127) {
      return true;
    }
  }
  return false;
}

export function sanitizeExternalUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048 || hasControlCharacters(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function sanitizeLinkUrl(
  rawUrl: string | undefined,
): { href: string; isMailto: boolean } | null {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048 || hasControlCharacters(trimmed)) {
    return null;
  }

  if (trimmed.toLowerCase().startsWith('mailto:')) {
    const rest = trimmed.slice(7);
    const queryIndex = rest.indexOf('?');
    const addressPart = queryIndex === -1 ? rest : rest.slice(0, queryIndex);
    const queryPart = queryIndex === -1 ? '' : rest.slice(queryIndex + 1);
    let decoded: string;
    try {
      decoded = decodeURIComponent(addressPart).trim();
      if (queryPart) {
        decodeURIComponent(queryPart);
      }
    } catch {
      return null;
    }
    if (!isValidEmail(decoded) || trimmed.length > CONTACT_LIMITS.mailtoMaxUri) {
      return null;
    }
    return { href: trimmed, isMailto: true };
  }

  const httpsUrl = sanitizeExternalUrl(trimmed);
  return httpsUrl ? { href: httpsUrl, isMailto: false } : null;
}

export function sanitizeSingleLine(value: string, maxLength: number): string {
  return stripControlCharacters(value, false)
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMultiline(value: string, maxLength: number): string {
  const normalized = value.replace(/\r\n?/g, '\n');
  return stripControlCharacters(normalized, true)
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  const normalized = email.trim();
  if (normalized.length < 5 || normalized.length > CONTACT_LIMITS.emailMax) {
    return false;
  }
  return EMAIL_REGEX.test(normalized);
}

export function buildSafeMailtoUri(params: {
  recipient: string;
  subject?: string;
  body?: string;
}): string {
  if (!isValidEmail(params.recipient)) {
    return '';
  }

  const query = new URLSearchParams();
  if (params.subject) {
    query.set('subject', sanitizeSingleLine(params.subject, 140));
  }
  if (params.body) {
    query.set('body', sanitizeMultiline(params.body, 1100));
  }

  const qs = query.toString().replace(/\+/g, '%20');
  const uri = `mailto:${params.recipient.trim()}${qs ? `?${qs}` : ''}`;

  if (uri.length > CONTACT_LIMITS.mailtoMaxUri || !uri.startsWith('mailto:')) {
    return `mailto:${params.recipient.trim()}`;
  }

  return uri;
}

const THEME_STORAGE_KEY = 'portfolio_theme_preference';
const LANGUAGE_STORAGE_KEY = 'portfolio_language_preference';

export const safeThemeStorage = {
  read(): ThemeMode | null {
    try {
      const value = window.localStorage.getItem(THEME_STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  },
  write(theme: ThemeMode): void {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors in restricted sandbox contexts
    }
  },
};

export const safeLanguageStorage = {
  read(): 'es' | 'en' | null {
    try {
      const value = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return value === 'es' || value === 'en' ? value : null;
    } catch {
      return null;
    }
  },
  write(language: 'es' | 'en'): void {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors in restricted sandbox contexts
    }
  },
};
