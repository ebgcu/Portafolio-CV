import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { QuoteItem } from '@/types/portfolio';

interface QuoteSliderProps {
  quotes: readonly QuoteItem[];
  intervalMs?: number;
}

export function QuoteSlider({ quotes, intervalMs = 5000 }: QuoteSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const count = quotes.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const currentQuote = quotes[safeIndex];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) {
      return undefined;
    }
    const pause = () => setIsPaused(true);
    const resume = () => setIsPaused(false);
    el.addEventListener('pointerenter', pause);
    el.addEventListener('pointerleave', resume);
    el.addEventListener('focusin', pause);
    el.addEventListener('focusout', resume);
    return () => {
      el.removeEventListener('pointerenter', pause);
      el.removeEventListener('pointerleave', resume);
      el.removeEventListener('focusin', pause);
      el.removeEventListener('focusout', resume);
    };
  }, []);

  useEffect(() => {
    if (count <= 1 || isPaused || prefersReducedMotion) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [count, intervalMs, isPaused, prefersReducedMotion]);

  if (!currentQuote) {
    return null;
  }

  return (
    <div ref={containerRef} className="mx-auto max-w-3xl">
      <div
        aria-hidden="true"
        className="mb-5 flex items-center justify-center gap-3"
      >
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-slate-300 dark:to-slate-700" />
        <span className="font-serif text-3xl leading-none text-blue-600/80 select-none dark:text-blue-400/80">
          “
        </span>
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-slate-300 dark:to-slate-700" />
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="flex min-h-[156px] items-center justify-center sm:min-h-[132px]"
      >
        <AnimatePresence mode="wait">
          <motion.figure
            key={currentQuote.author}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <blockquote className="font-serif text-xl leading-[1.7] font-normal italic text-balance text-slate-800 sm:text-2xl md:text-[1.65rem] dark:text-slate-100">
              «{currentQuote.quote}»
            </blockquote>

            <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs tracking-wide sm:text-sm">
              <span className="font-semibold text-slate-900 dark:text-white">
                — {currentQuote.author}
              </span>
              <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                ·
              </span>
              <span className="font-mono text-xs text-blue-600 dark:text-blue-400">
                {currentQuote.role}
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {count > 1 && (
        <div
          role="tablist"
          aria-label="Seleccionar cita"
          className="mt-6 flex items-center justify-center gap-2"
        >
          {quotes.map((item, index) => {
            const isActive = index === safeIndex;
            return (
              <button
                key={item.author}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Cita de ${item.author}`}
                onClick={() => setActiveIndex(index)}
                className="group flex min-h-[36px] min-w-[36px] items-center justify-center px-1"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-500 ${
                    isActive
                      ? 'w-8 bg-blue-600 dark:bg-blue-400'
                      : 'w-3 bg-slate-300 group-hover:bg-slate-400 dark:bg-slate-700 dark:group-hover:bg-slate-500'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
