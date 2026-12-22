import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AUTHOR } from '@/data/portfolio';

interface CopyEmailButtonProps {
  label?: string;
  copiedLabel?: string;
  className?: string;
}

function copyTextFallback(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function CopyEmailButton({
  label = 'Copiar correo',
  copiedLabel = 'Correo copiado',
  className = '',
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(AUTHOR.email);
        success = true;
      } else {
        success = copyTextFallback(AUTHOR.email);
      }
    } catch {
      success = copyTextFallback(AUTHOR.email);
    }

    if (!success) {
      return;
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 2200);
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-live="polite"
      aria-label={copied ? `${copiedLabel}: ${AUTHOR.email}` : `${label}: ${AUTHOR.email}`}
      className={`inline-flex cursor-pointer items-center gap-1.5 transition-colors ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
