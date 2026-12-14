import { useId, useRef, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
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
  const uid = useId().replace(/:/g, '');
  const textRef = useRef<HTMLSpanElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const hasFinePointer = useMediaQuery('(pointer: fine)');

  const baseGradId = `baseMetal-${uid}`;
  const mouseGradId = `mouseLight-${uid}`;
  const scannerGradId = `scannerLight-${uid}`;

  const handlePointerMove = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (!hasFinePointer || prefersReducedMotion || !textRef.current) {
      return;
    }
    const rect = textRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }
    const x = Math.max(
      0,
      Math.min(100, ((event.clientX - rect.left) / rect.width) * 100),
    );
    const y = Math.max(
      0,
      Math.min(100, ((event.clientY - rect.top) / rect.height) * 100),
    );
    setMousePos({ x, y });
  };

  const handlePointerLeave = () => {
    setMousePos({ x: 50, y: 50 });
  };

  const isDark = theme === 'dark';

  return (
    <span
      ref={textRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative inline-block max-w-full cursor-default select-none ${className}`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={baseGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={isDark ? '#f1f5f9' : '#020617'} />
            <stop offset="50%" stopColor={isDark ? '#cbd5e1' : '#1e293b'} />
            <stop offset="100%" stopColor={isDark ? '#64748b' : '#334155'} />
          </linearGradient>

          <radialGradient
            id={mouseGradId}
            cx={`${mousePos.x}%`}
            cy={`${mousePos.y}%`}
            r="52%"
          >
            <stop
              offset="0%"
              stopColor={isDark ? '#ffffff' : '#2563eb'}
              stopOpacity="0.95"
            />
            <stop
              offset="28%"
              stopColor={isDark ? '#e2e8f0' : '#1d4ed8'}
              stopOpacity="0.65"
            />
            <stop
              offset="100%"
              stopColor={isDark ? '#ffffff' : '#2563eb'}
              stopOpacity="0"
            />
          </radialGradient>

          <linearGradient id={scannerGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0" />
            <stop
              offset="50%"
              stopColor={isDark ? '#ffffff' : '#3b82f6'}
              stopOpacity={isDark ? '0.65' : '0.7'}
            />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            {!prefersReducedMotion && (
              <>
                <animate
                  attributeName="x1"
                  values="-100%; 200%"
                  dur="4s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="x2"
                  values="0%; 300%"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </>
            )}
          </linearGradient>
        </defs>

        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill={`url(#${baseGradId})`}
          style={{
            fontFamily: 'inherit',
            fontSize: 'inherit',
            fontWeight: 'inherit',
            letterSpacing: 'inherit',
          }}
        >
          {children}
        </text>

        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill={`url(#${scannerGradId})`}
          style={{
            fontFamily: 'inherit',
            fontSize: 'inherit',
            fontWeight: 'inherit',
            letterSpacing: 'inherit',
          }}
        >
          {children}
        </text>

        {hasFinePointer && !prefersReducedMotion && (
          <text
            x="50%"
            y="50%"
            dominantBaseline="middle"
            textAnchor="middle"
            fill={`url(#${mouseGradId})`}
            style={{
              fontFamily: 'inherit',
              fontSize: 'inherit',
              fontWeight: 'inherit',
              letterSpacing: 'inherit',
            }}
          >
            {children}
          </text>
        )}
      </svg>

      <span className="invisible">{children}</span>
    </span>
  );
}
