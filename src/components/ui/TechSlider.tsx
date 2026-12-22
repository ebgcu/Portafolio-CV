import type { ReactNode } from 'react';
import { FadeIn } from '@/components/ui/FadeIn';
import { useLanguage } from '@/context/LanguageContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface TechItem {
  readonly name: string;
  readonly categoryEs: string;
  readonly categoryEn: string;
  readonly icon: ReactNode;
}

const PRODUCTION_TECH_ITEMS: readonly TechItem[] = [
  {
    name: 'Figma',
    categoryEs: 'UI/UX · Sistemas',
    categoryEn: 'UI/UX · Systems',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#F24E1E] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.043 3.019 1.665 0 3.019-1.355 3.019-3.019v-3.019H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" />
      </svg>
    ),
  },
  {
    name: 'React',
    categoryEs: 'UI · Producción',
    categoryEn: 'UI · Production',
    icon: (
      <svg
        viewBox="-11.5 -10.23174 23 20.46348"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#61DAFB] dark:fill-slate-400"
        aria-hidden="true"
      >
        <circle cx="0" cy="0" r="2.05" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    name: 'Vue',
    categoryEs: 'UI · Producción',
    categoryEn: 'UI · Production',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#4FC08D] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M19.197 1.608h-3.688L12 7.685 8.491 1.608H1.5l10.5 18.184L22.5 1.608h-3.303zM4.94 3.608h2.393L12 11.693l4.667-8.085h2.393L12 15.838 4.94 3.608z" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    categoryEs: 'Core · Tipado',
    categoryEn: 'Core · Typed',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#3178C6] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.14a4.925 4.925 0 0 0-1.228-.435 8.68 8.68 0 0 0-1.59-.135c-.576 0-1.05.088-1.422.264-.372.176-.558.47-.558.882 0 .28.108.505.324.676.216.17.54.32.972.45l.94.276c1.048.314 1.81.72 2.286 1.216.476.496.714 1.17.714 2.022 0 1.16-.406 2.04-1.218 2.64-.812.6-1.964.9-3.456.9-1.32 0-2.43-.15-3.33-.45v-2.22c.96.42 1.992.63 3.096.63.6 0 1.08-.1 1.44-.3.36-.2.54-.5.54-.9 0-.32-.12-.56-.36-.72-.24-.16-.6-.3-1.08-.42l-.96-.24c-.96-.24-1.68-.6-2.16-1.08-.48-.48-.72-1.14-.72-1.98 0-1.02.36-1.8 1.08-2.34.72-.54 1.74-.81 3.06-.81zm-9.108.15h7.62v2.22h-2.58v8.22h-2.52V12.12h-2.52z" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    categoryEs: 'Estilos · UI',
    categoryEn: 'Styling · UI',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#06B6D4] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
      </svg>
    ),
  },
  {
    name: 'Cloudflare Workers',
    categoryEs: 'Edge · Producción',
    categoryEn: 'Edge · Production',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#F38020] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M16.509 16.447c.147-.507.09-.976-.16-1.321-.231-.317-.614-.503-1.08-.525l-8.803-.114a.18.18 0 0 1-.146-.077.185.185 0 0 1-.024-.163.237.237 0 0 1 .209-.156l8.884-.115c1.053-.048 2.195-.902 2.596-1.946l.507-1.32a.394.394 0 0 0 .017-.213C17.926 7.89 15.616 6 12.86 6c-2.548 0-4.716 1.647-5.493 3.937a2.52 2.52 0 0 0-1.76-.491c-1.179.118-2.126 1.07-2.238 2.25a2.58 2.58 0 0 0 .068.867C1.508 12.62 0 14.2 0 16.14c0 .172.013.341.036.508a.198.198 0 0 0 .195.171h15.963a.245.245 0 0 0 .234-.175l.08-.197zM19.354 11.454c-.082 0-.163.003-.244.008a.157.157 0 0 0-.139.11l-.346 1.196c-.148.507-.09.976.16 1.321.23.318.613.503 1.079.525l1.884.114c.06.004.112.035.145.077.033.046.042.104.024.163a.237.237 0 0 1-.209.156l-1.958.114c-1.058.049-2.2.903-2.6 1.947l-.141.367c-.026.07.024.144.098.144h6.736a.184.184 0 0 0 .178-.135A4.642 4.642 0 0 0 24 16.101c0-2.566-2.08-4.647-4.646-4.647z" />
      </svg>
    ),
  },
  {
    name: 'Vite',
    categoryEs: 'Build · Producción',
    categoryEn: 'Build · Production',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#646CFF] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M23.16 3.55L12.66 22.3c-.29.52-1.03.52-1.32 0L.84 3.55c-.32-.57.16-1.26.8-1.15l10.27 1.83c.12.02.24.02.36 0l10.09-1.83c.64-.11 1.12.58.8 1.15zM16.17 2.2l-5.7 1.11c-.18.04-.32.19-.34.37l-.7 5.93c-.03.27.22.49.48.43l1.59-.37c.3-.07.57.19.51.49l-.47 2.31c-.07.31.22.58.53.49l.98-.3c.3-.09.59.18.52.49l-.75 3.63c-.05.23.26.36.39.17l.08-.13 4.82-9.62c.08-.16-.06-.34-.24-.31l-1.64.32c-.31.06-.58-.22-.49-.53l1.07-3.7c.09-.3-.18-.58-.49-.51z" />
      </svg>
    ),
  },
  {
    name: 'HTML5 / CSS3',
    categoryEs: 'Estándares · Core',
    categoryEn: 'Standards · Core',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#E34F26] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M1.5 0h21l-1.91 21.56L12 24l-8.59-2.44L1.5 0zm17.09 4.42H5.41l.36 4.02h8.48l-.3 3.31H8.06l.28 3.18L12 16l3.66-1.07.49-5.54H6.16l-.15-1.69h12.35l.23-3.28z" />
      </svg>
    ),
  },
  {
    name: 'Photoshop',
    categoryEs: 'Visual · Edición',
    categoryEn: 'Visual · Editing',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#31A8FF] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M4.25 1h15.5A3.25 3.25 0 0 1 23 4.25v15.5A3.25 3.25 0 0 1 19.75 23H4.25A3.25 3.25 0 0 1 1 19.75V4.25A3.25 3.25 0 0 1 4.25 1zm1.8 6.4v9.2h1.95v-3.1h1.32c2.16 0 3.55-1.17 3.55-3.05 0-1.85-1.36-3.05-3.55-3.05H6.05zm1.95 1.62h1.2c1.04 0 1.68.52 1.68 1.43 0 .93-.64 1.45-1.68 1.45H8V9.02zm8.24 7.73c1.66 0 2.79-.82 2.79-2.1 0-1.08-.68-1.68-2.2-2.03-.94-.22-1.26-.4-1.26-.78 0-.4.38-.66.99-.66.66 0 1.32.22 1.88.58l.56-1.45c-.6-.38-1.46-.6-2.4-.6-1.64 0-2.75.87-2.75 2.13 0 1.07.69 1.67 2.16 2.01.95.22 1.3.42 1.3.82 0 .42-.4.68-1.07.68-.75 0-1.56-.28-2.18-.7l-.6 1.48c.66.44 1.66.62 2.78.62z" />
      </svg>
    ),
  },
  {
    name: 'Illustrator',
    categoryEs: 'Vectorial · Marca',
    categoryEn: 'Vector · Brand',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 fill-slate-500 transition-colors duration-200 group-hover:fill-[#FF9A00] dark:fill-slate-400"
        aria-hidden="true"
      >
        <path d="M4.25 1h15.5A3.25 3.25 0 0 1 23 4.25v15.5A3.25 3.25 0 0 1 19.75 23H4.25A3.25 3.25 0 0 1 1 19.75V4.25A3.25 3.25 0 0 1 4.25 1zm4.68 6.4L5.64 16.6h2.04l.66-2.06h3.07l.67 2.06h2.09L10.87 7.4H8.93zm.97 2.2l1.02 3.31H8.88l1.02-3.31zm5.79-2.42a1.12 1.12 0 1 0 0 2.24 1.12 1.12 0 0 0 0-2.24zm-.97 3.22v6.2h1.94v-6.2h-1.94z" />
      </svg>
    ),
  },
];

function TechCard({ item, isEn }: { item: TechItem; isEn: boolean }) {
  return (
    <div className="group flex shrink-0 items-center gap-3.5 px-2 py-2">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-white shadow-xs transition-colors duration-200 group-hover:border-slate-300 dark:border-slate-800 dark:bg-[#111827] dark:shadow-none dark:group-hover:border-slate-700">
        {item.icon}
      </div>
      <div className="text-left">
        <p className="text-sm font-semibold text-slate-900 whitespace-nowrap dark:text-slate-100">
          {item.name}
        </p>
        <p className="font-mono text-[11px] text-slate-500 whitespace-nowrap dark:text-slate-400">
          {isEn ? item.categoryEn : item.categoryEs}
        </p>
      </div>
    </div>
  );
}

export function TechSlider() {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <section
      aria-labelledby="tech-slider-heading"
      className="mx-auto w-full max-w-6xl border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-20 dark:border-slate-800"
    >
      <FadeIn>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-medium tracking-widest text-blue-600 uppercase dark:text-blue-400">
              {isEn ? 'Production stack' : 'Stack de producción'}
            </p>
            <h2
              id="tech-slider-heading"
              className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white"
            >
              {isEn
                ? 'Tools I ship with daily'
                : 'Herramientas con las que llevo productos a producción'}
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            {isEn
              ? 'Focused on design systems, typed frontend, and edge deployment.'
              : 'Enfocado en sistemas de diseño, frontend tipado y despliegue ligero.'}
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.08}>
        {prefersReducedMotion ? (
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {PRODUCTION_TECH_ITEMS.map((item) => (
              <li key={item.name}>
                <TechCard item={item} isEn={isEn} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-tech-marquee flex w-max group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
              <ul className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12">
                {PRODUCTION_TECH_ITEMS.map((item) => (
                  <li key={item.name} className="shrink-0">
                    <TechCard item={item} isEn={isEn} />
                  </li>
                ))}
              </ul>
              <ul
                aria-hidden="true"
                className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
              >
                {PRODUCTION_TECH_ITEMS.map((item) => (
                  <li key={`${item.name}-dup`} className="shrink-0">
                    <TechCard item={item} isEn={isEn} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <p className="mt-7 font-mono text-xs text-slate-500 dark:text-slate-400">
          {isEn
            ? 'Complementary / foundational experience: Angular · Next.js · Svelte · Astro · Node.js · Express · Adobe XD'
            : 'Base complementaria / académica: Angular · Next.js · Svelte · Astro · Node.js · Express · Adobe XD'}
        </p>
      </FadeIn>
    </section>
  );
}
