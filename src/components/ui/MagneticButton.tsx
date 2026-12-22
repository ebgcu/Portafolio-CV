import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { sanitizeLinkUrl } from '@/utils/security';

interface MagneticButtonProps {
  children: ReactNode;
  href: string;
  className?: string;
  disabled?: boolean;
}

export function MagneticButton({
  children,
  href,
  className = '',
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const hasFinePointer = useMediaQuery('(pointer: fine)');

  const magneticActive = !disabled && !prefersReducedMotion && hasFinePointer;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { stiffness: 220, damping: 24, mass: 0.4 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);
  const rotateX = useTransform(ySpring, [-40, 40], ['6deg', '-6deg']);
  const rotateY = useTransform(xSpring, [-40, 40], ['-6deg', '6deg']);

  useEffect(() => {
    if (!magneticActive) {
      x.set(0);
      y.set(0);
      return undefined;
    }

    const handleGlobalMouseMove = (event: MouseEvent) => {
      if (!ref.current) {
        return;
      }
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = event.clientX - centerX;
      const distanceY = event.clientY - centerY;
      const distance = Math.hypot(distanceX, distanceY);
      const maxDistance = 110;

      if (distance < maxDistance) {
        const force = 1 - distance / maxDistance;
        const power = force * 0.22;
        x.set(distanceX * power);
        y.set(distanceY * power);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener('mousemove', handleGlobalMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, [x, y, magneticActive]);

  const trimmedHref = href.trim();
  const isHash = /^#[a-zA-Z0-9_-]+$/.test(trimmedHref);
  const sanitized = isHash ? null : sanitizeLinkUrl(trimmedHref);
  const isExternal = Boolean(sanitized && !sanitized.isMailto);
  const safeHref = isHash ? trimmedHref : sanitized ? sanitized.href : '#';

  return (
    <motion.a
      href={safeHref}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer nofollow' : undefined}
      referrerPolicy={isExternal ? 'no-referrer' : undefined}
      ref={ref}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      style={
        magneticActive
          ? {
              x: xSpring,
              y: ySpring,
              rotateX,
              rotateY,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={`group relative inline-flex min-h-[48px] items-center justify-center rounded-lg bg-blue-600 px-8 py-3.5 font-semibold text-white shadow-[0_10px_25px_-5px_rgba(37,99,235,0.35)] transition-colors duration-200 hover:bg-blue-500 whitespace-nowrap shrink-0 dark:shadow-lg dark:shadow-blue-500/20 ${
        disabled ? 'pointer-events-none opacity-55' : ''
      } ${className}`}
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg bg-blue-400 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-55"
        animate={
          isHovered && !prefersReducedMotion
            ? { scale: [1, 1.25, 1] }
            : { scale: 1 }
        }
        transition={{
          duration: 2,
          repeat: isHovered && !prefersReducedMotion ? Infinity : 0,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg bg-blue-400 opacity-0 blur-md transition-opacity duration-200 group-hover:opacity-35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />

      <span className="relative z-10 flex items-center gap-3 font-mono text-sm uppercase tracking-widest drop-shadow-xs">
        <span>{children}</span>
        <motion.span
          aria-hidden="true"
          animate={
            isHovered && !prefersReducedMotion ? { x: [0, 5, 0] } : { x: 0 }
          }
          transition={{
            duration: 0.6,
            repeat: isHovered && !prefersReducedMotion ? Infinity : 0,
          }}
        >
          →
        </motion.span>
      </span>
    </motion.a>
  );
}
