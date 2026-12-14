import type {
  ContactFormState,
  ContactValidationResult,
  ThemeMode,
} from '@/types/portfolio';

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

export const CONTACT_LIMITS = {
  nameMax: 80,
  emailMax: 254,
  messageMax: 1200,
  mailtoMaxUri: 1900,
  submitCooldownMs: 8000,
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

export function sanitizeExternalUrl(rawUrl: string | undefined): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) {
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

export function validateContactForm(
  form: ContactFormState,
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormState, string>> = {};

  if (form.website.trim().length > 0) {
    return { isValid: false, errors: { message: 'Solicitud bloqueada.' } };
  }

  const cleanName = sanitizeSingleLine(form.name, CONTACT_LIMITS.nameMax);
  if (cleanName.length < 2) {
    errors.name = 'Ingresa tu nombre completo (mínimo 2 caracteres).';
  }

  const cleanEmail = sanitizeSingleLine(form.email, CONTACT_LIMITS.emailMax);
  if (!isValidEmail(cleanEmail)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }

  const cleanMessage = sanitizeMultiline(
    form.message,
    CONTACT_LIMITS.messageMax,
  );
  if (cleanMessage.length < 15) {
    errors.message = 'Cuéntame brevemente tu proyecto (mínimo 15 caracteres).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildSafeMailtoUri(params: {
  recipient: string;
  subject: string;
  body: string;
}): string | null {
  if (!isValidEmail(params.recipient)) {
    return null;
  }

  const safeSubject = sanitizeSingleLine(params.subject, 140);
  const safeBody = sanitizeMultiline(params.body, 1100);

  const uri = `mailto:${encodeURIComponent(params.recipient)}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(safeBody)}`;

  if (uri.length > CONTACT_LIMITS.mailtoMaxUri || !uri.startsWith('mailto:')) {
    return null;
  }

  return uri;
}

const THEME_STORAGE_KEY = 'portfolio_theme_preference';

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
