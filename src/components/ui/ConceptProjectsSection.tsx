import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ConceptPreview } from '@/components/ui/ConceptPreview';
import { FadeIn } from '@/components/ui/FadeIn';
import type { ProjectItem } from '@/types/portfolio';

interface ConceptProjectsSectionProps {
  projects: readonly ProjectItem[];
  isEn: boolean;
}

const DEMO_HIGHLIGHTS: Record<
  string,
  {
    readonly objectiveEs: string;
    readonly objectiveEn: string;
    readonly featuresEs: readonly string[];
    readonly featuresEn: readonly string[];
  }
> = {
  'planflow-saas': {
    objectiveEs: 'Explorar identidad editorial SaaS, mockup interactivo y precios claros.',
    objectiveEn: 'Explore editorial SaaS identity, live product mockup, and clear pricing UX.',
    featuresEs: ['Tablero Kanban, lista y actividad', 'Selector mensual/anual + asientos', 'Solicitud de demo validada'],
    featuresEn: ['Kanban, list & live activity', 'Monthly/annual + seat estimator', 'Validated demo request form'],
  },
  'pulsepanel-analytics': {
    objectiveEs: 'Interfaz analítica con navegación modular, gráficos múltiples y estados reales.',
    objectiveEn: 'Analytics workspace with sidebar nav, multi-chart SVG, and async states.',
    featuresEs: ['Sidebar + filtros 7d / 30d / 90d', 'Área, barras y anillo en SVG', 'Tabla filtrable, skeleton y vacío'],
    featuresEn: ['Sidebar + 7d / 30d / 90d filters', 'Area, bar & donut SVG charts', 'Sortable ledger, loading & empty'],
  },
  'citaclaro-booking': {
    objectiveEs: 'Guiar una reserva editorial en pasos claros con calendario mensual y pase final.',
    objectiveEn: 'Guide an editorial booking flow with a monthly calendar and confirmation pass.',
    featuresEs: ['Calendario mensual navegable', 'Franjas de mañana y tarde', 'Validación, código y archivo .ics'],
    featuresEn: ['Navigable monthly calendar', 'Morning & afternoon slots', 'Validation, code & .ics export'],
  },
};

export function ConceptProjectsSection({ projects, isEn }: ConceptProjectsSectionProps) {
  return (
    <section
      id="exploraciones"
      className="mx-auto w-full max-w-6xl scroll-mt-24 border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-24 dark:border-slate-800"
    >
      <FadeIn>
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {isEn ? 'Concept Projects · Interactive Demos' : 'Proyectos conceptuales · Demos interactivas'}
          </p>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {isEn
              ? 'Functional interface demonstrations'
              : 'Demostraciones interactivas de producto'}
          </h2>
          <p className="text-base text-slate-600 sm:text-lg dark:text-slate-400">
            {isEn
              ? 'Self-initiated interactive prototypes built to test UI systems, real controls, data states, and multi-step flows — clearly separated from client or production work.'
              : 'Prototipos interactivos propios con controles reales, estados de datos y flujos completos, separados claramente de los productos reales en producción.'}
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {projects.map((project, index) => {
          const info = DEMO_HIGHLIGHTS[project.id];
          const features = info ? (isEn ? info.featuresEn : info.featuresEs) : [];
          return (
            <FadeIn key={project.id} delay={index * 0.06} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_8px_28px_-10px_rgba(15,23,42,0.08)] dark:border-slate-800 dark:bg-[#111827] dark:shadow-none">
                <div className="aspect-[16/11] overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
                  <ConceptPreview
                    variant={project.previewVariant ?? 'saas'}
                    isEn={isEn}
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="mb-2 font-mono text-[11px] font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                    {isEn ? 'Concept Project' : 'Proyecto conceptual'}
                  </p>
                  <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {info ? (isEn ? info.objectiveEn : info.objectiveEs) : project.shortDescription}
                  </p>

                  {features.length > 0 && (
                    <ul className="mt-4 flex-1 space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="font-mono text-blue-600 dark:text-blue-400"
                          >
                            —
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-4 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                    {project.tools.join(' · ')}
                  </p>

                  <div className="mt-6 flex flex-col gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                    {project.demoRoute && (
                      <Link
                        to={project.demoRoute}
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                      >
                        <span>{isEn ? 'View demo' : 'Ver demostración'}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                    <Link
                      to={`/proyecto/${project.id}`}
                      className="inline-flex min-h-[36px] items-center justify-center text-xs font-semibold text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-950 dark:text-slate-400 dark:decoration-slate-700 dark:hover:text-white"
                    >
                      {isEn ? 'Read case study' : 'Ver caso de estudio'}
                    </Link>
                  </div>
                </div>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
