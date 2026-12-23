import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

type DemoAccent = 'blue' | 'indigo' | 'teal' | 'emerald';

const BANNER_STYLES: Record<
  DemoAccent,
  {
    wrapper: string;
    label: string;
    sep: string;
    note: string;
    link: string;
    button: string;
    footerLabel: string;
    footerDash: string;
    footerLink: string;
  }
> = {
  blue: {
    wrapper: 'border-blue-200/80 bg-blue-50/70 dark:border-blue-900/60 dark:bg-blue-950/30',
    label: 'text-blue-700 dark:text-blue-300',
    sep: 'text-blue-300 dark:text-blue-800',
    note: 'text-blue-800 dark:text-blue-200',
    link: 'text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-white',
    button:
      'border-blue-200 bg-white text-slate-800 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500 dark:hover:text-blue-300',
    footerLabel: 'text-blue-600 dark:text-blue-400',
    footerDash: 'text-blue-600 dark:text-blue-400',
    footerLink: 'text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300',
  },
  indigo: {
    wrapper: 'border-indigo-200/80 bg-indigo-50/65 dark:border-indigo-900/60 dark:bg-indigo-950/30',
    label: 'text-indigo-700 dark:text-indigo-300',
    sep: 'text-indigo-300 dark:text-indigo-800',
    note: 'text-indigo-900/80 dark:text-indigo-200',
    link: 'text-indigo-700 hover:text-indigo-950 dark:text-indigo-300 dark:hover:text-white',
    button:
      'border-indigo-200 bg-white text-slate-800 hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-500 dark:hover:text-indigo-300',
    footerLabel: 'text-indigo-600 dark:text-indigo-400',
    footerDash: 'text-indigo-600 dark:text-indigo-400',
    footerLink: 'text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300',
  },
  teal: {
    wrapper: 'border-teal-200/80 bg-teal-50/60 dark:border-teal-900/60 dark:bg-teal-950/25',
    label: 'text-teal-800 dark:text-teal-300',
    sep: 'text-teal-300 dark:text-teal-800',
    note: 'text-teal-900/80 dark:text-teal-200',
    link: 'text-teal-800 hover:text-teal-950 dark:text-teal-300 dark:hover:text-white',
    button:
      'border-teal-200 bg-white text-slate-800 hover:border-teal-400 hover:text-teal-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-500 dark:hover:text-teal-300',
    footerLabel: 'text-teal-700 dark:text-teal-400',
    footerDash: 'text-teal-700 dark:text-teal-400',
    footerLink: 'text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300',
  },
  emerald: {
    wrapper: 'border-emerald-200/80 bg-[#f1f6f3] dark:border-emerald-900/60 dark:bg-emerald-950/25',
    label: 'text-emerald-800 dark:text-emerald-300',
    sep: 'text-emerald-300 dark:text-emerald-800',
    note: 'text-emerald-950/80 dark:text-emerald-200',
    link: 'text-emerald-800 hover:text-emerald-950 dark:text-emerald-300 dark:hover:text-white',
    button:
      'border-emerald-200 bg-white text-stone-800 hover:border-emerald-500 hover:text-emerald-800 dark:border-emerald-900/70 dark:bg-[#111916] dark:text-stone-100 dark:hover:border-emerald-500 dark:hover:text-emerald-300',
    footerLabel: 'text-emerald-800 dark:text-emerald-400',
    footerDash: 'text-emerald-700 dark:text-emerald-400',
    footerLink: 'text-emerald-800 hover:text-emerald-950 dark:text-emerald-400 dark:hover:text-emerald-300',
  },
};

interface DemoBannerProps {
  readonly isEn: boolean;
  readonly caseStudyPath: string;
  readonly noteEs: string;
  readonly noteEn: string;
  readonly accent?: DemoAccent;
}

export function DemoBanner({
  isEn,
  caseStudyPath,
  noteEs,
  noteEn,
  accent = 'blue',
}: DemoBannerProps) {
  const theme = BANNER_STYLES[accent];
  return (
    <div className={`border-y ${theme.wrapper}`}>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className={`font-mono text-[11px] font-bold tracking-wider uppercase ${theme.label}`}>
            {isEn ? 'Concept Project' : 'Proyecto conceptual'}
          </span>
          <span aria-hidden="true" className={`hidden sm:inline ${theme.sep}`}>
            ·
          </span>
          <p className={`font-mono font-medium ${theme.note}`}>
            {isEn ? noteEn : noteEs}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to={caseStudyPath}
            className={`font-semibold underline underline-offset-4 transition-colors ${theme.link}`}
          >
            {isEn ? 'Read case study' : 'Ver caso de estudio'}
          </Link>
          <Link
            to="/"
            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-semibold transition-colors ${theme.button}`}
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
  readonly accent?: DemoAccent;
}

export function DemoSummaryFooter({
  isEn,
  objectiveEs,
  objectiveEn,
  featuresEs,
  featuresEn,
  stack,
  accent = 'blue',
}: DemoSummaryFooterProps) {
  const features = isEn ? featuresEn : featuresEs;
  const theme = BANNER_STYLES[accent];

  return (
    <section
      aria-label={isEn ? 'About this concept demo' : 'Sobre esta demostración conceptual'}
      className="mx-auto mt-16 max-w-6xl border-t border-slate-200 px-4 pt-12 sm:px-6 dark:border-slate-800"
    >
      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 md:grid-cols-3 dark:border-slate-800 dark:bg-[#111827]">
        <div>
          <p className={`mb-2 font-mono text-[11px] font-bold tracking-wider uppercase ${theme.footerLabel}`}>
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
                <span aria-hidden="true" className={`font-mono text-xs ${theme.footerDash}`}>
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
              className={`inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold transition-colors ${theme.footerLink}`}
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
