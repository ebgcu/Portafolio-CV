import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  once?: boolean;
  amount?: number | 'some' | 'all';
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.42,
  className = '',
  direction = 'up',
  once = true,
  amount = 0.1,
}: FadeInProps) {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const initialOffset =
    direction === 'left'
      ? { opacity: 0, x: -20 }
      : direction === 'right'
        ? { opacity: 0, x: 20 }
        : { opacity: 0, y: 16 };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
