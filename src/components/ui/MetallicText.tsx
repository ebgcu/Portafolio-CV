import type { ThemeMode } from '@/types/portfolio';

interface MetallicTextProps {
  children: string;
  theme: ThemeMode;
  className?: string;
}

export function MetallicText({
  children,
  theme,
  className = '',
}: MetallicTextProps) {
  const gradientClass =
    theme === 'dark'
      ? 'from-white via-slate-200 to-slate-400'
      : 'from-slate-950 via-slate-800 to-blue-700';

  return (
    <span
      className={`-mb-[0.16em] inline-block bg-gradient-to-br bg-clip-text px-[0.03em] pb-[0.16em] text-transparent ${gradientClass} ${className}`}
    >
      {children}
    </span>
  );
}
