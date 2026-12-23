import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DemoBannerProps {
  readonly isEn: boolean;
  readonly caseStudyPath: string;
  readonly noteEs: string;
  readonly noteEn: string;
}

export function DemoBanner({ isEn, caseStudyPath, noteEs, noteEn }: DemoBannerProps) {
  return (
    <div className="border-y border-blue-200/80 bg-blue-50/70 dark:border-blue-900/60 dark:bg-blue-950/30">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-mono text-[11px] font-bold tracking-wider text-blue-700 uppercase dark:text-blue-300">
            {isEn ? 'Concept Project' : 'Proyecto conceptual'}
          </span>
          <span aria-hidden="true" className="hidden text-blue-300 sm:inline dark:text-blue-800">
            ·
          </span>
          <p className="font-mono font-medium text-blue-800 dark:text-blue-200">
            {isEn ? noteEn : noteEs}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to={caseStudyPath}
            className="font-semibold text-blue-700 underline underline-offset-4 transition-colors hover:text-blue-900 dark:text-blue-300 dark:hover:text-white"
          >
            {isEn ? 'Read case study' : 'Ver caso de estudio'}
          </Link>
          <Link
            to="/"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 font-semibold text-slate-800 transition-colors hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isEn ? 'Back to portfolio' : 'Volver al portafolio'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

interface DemoSummaryFooterProps {
  readonly isEn: boolean;
  readonly objectiveEs: string;
  readonly objectiveEn: string;
  readonly featuresEs: readonly string[];
  readonly featuresEn: readonly string[];
  readonly stack: readonly string[];
}

export function DemoSummaryFooter({
  isEn,
  objectiveEs,
  objectiveEn,
  featuresEs,
  featuresEn,
  stack,
}: DemoSummaryFooterProps) {
  const features = isEn ? featuresEn : featuresEs;

  return (
    <section
      aria-label={isEn ? 'About this concept demo' : 'Sobre esta demostración conceptual'}
      className="mx-auto mt-16 max-w-6xl border-t border-slate-200 px-4 pt-12 sm:px-6 dark:border-slate-800"
    >
      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 md:grid-cols-3 dark:border-slate-800 dark:bg-[#111827]">
        <div>
          <p className="mb-2 font-mono text-[11px] font-bold tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {isEn ? 'Objective · Concept Project' : 'Objetivo · Proyecto conceptual'}
          </p>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {isEn ? objectiveEn : objectiveEs}
          </p>
        </div>

        <div>
          <p className="mb-2 font-mono text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {isEn ? 'Interactive features' : 'Funcionalidades interactivas'}
          </p>
          <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            {features.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="font-mono text-xs text-blue-600 dark:text-blue-400">
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="mb-2 font-mono text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              {isEn ? 'Technologies' : 'Tecnologías'}
            </p>
            <p className="font-mono text-xs leading-relaxed font-medium text-slate-800 dark:text-slate-200">
              {stack.join(' · ')}
            </p>
          </div>
          <div>
            <Link
              to="/"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{isEn ? 'Return to portfolio' : 'Regresar al portafolio'}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
