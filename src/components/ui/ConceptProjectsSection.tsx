import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ConceptPreview } from '@/components/ui/ConceptPreview';
import { FadeIn } from '@/components/ui/FadeIn';
import type { ProjectItem } from '@/types/portfolio';

interface ConceptProjectsSectionProps {
  projects: readonly ProjectItem[];
  isEn: boolean;
}

export function ConceptProjectsSection({ projects, isEn }: ConceptProjectsSectionProps) {
  return (
    <section
      id="exploraciones"
      className="mx-auto w-full max-w-6xl border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-24 dark:border-slate-800"
    >
      <FadeIn>
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {isEn ? 'Concept Projects' : 'Proyectos conceptuales'}
          </p>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {isEn
              ? 'Design & Development Explorations'
              : 'Exploraciones de diseño y desarrollo'}
          </h2>
          <p className="text-base text-slate-600 sm:text-lg dark:text-slate-400">
            {isEn
              ? 'Self-initiated interactive prototypes showcasing UI systems, data states, and multi-step flows — clearly separated from production work.'
              : 'Prototipos interactivos propios para demostrar sistemas de interfaz, estados de datos y flujos completos, separados de los productos en producción.'}
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {projects.map((project, index) => (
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
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.shortDescription}
                </p>
                <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {project.tools.join(' · ')}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-4 text-sm font-semibold dark:border-slate-800">
                  {project.demoRoute && (
                    <Link
                      to={project.demoRoute}
                      className="inline-flex items-center gap-1.5 text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      <span>{isEn ? 'Open demo' : 'Probar demo'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                  <Link
                    to={`/proyecto/${project.id}`}
                    className="text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-950 dark:text-slate-400 dark:decoration-slate-700 dark:hover:text-white"
                  >
                    {isEn ? 'Case study' : 'Ver caso'}
                  </Link>
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
