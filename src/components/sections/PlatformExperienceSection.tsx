import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeIn } from '@/components/ui/FadeIn';
import type { PlatformExperienceItem } from '@/types/portfolio';

interface PlatformExperienceSectionProps {
  readonly items: readonly PlatformExperienceItem[];
  readonly isEn: boolean;
}

export function PlatformExperienceSection({
  items,
  isEn,
}: PlatformExperienceSectionProps) {
  return (
    <section
      id="experiencia"
      aria-labelledby="platform-experience-heading"
      className="mx-auto w-full max-w-6xl border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-24 dark:border-slate-800"
    >
      <FadeIn>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
              {isEn
                ? 'Professional Experience · XETID (Dec 2020 — 2024)'
                : 'Experiencia Profesional · XETID (Dic 2020 — 2024)'}
            </p>
            <h2
              id="platform-experience-heading"
              className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
            >
              {isEn
                ? 'Contributions to national platforms'
                : 'Participación en plataformas nacionales'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              {isEn
                ? 'Documented scope of my individual work within multidisciplinary teams—explicitly separating personal contributions from team ownership and global platform outcomes.'
                : 'Alcance real de mi trabajo dentro de equipos multidisciplinarios, separando con claridad mi contribución personal de la autoría del equipo y los resultados globales de cada plataforma.'}
            </p>
          </div>

          <Link
            to="/cv"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <span>{isEn ? 'View full CV timeline' : 'Ver trayectoria en el CV'}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {items.map((item, index) => (
          <FadeIn key={item.id} delay={index * 0.08}>
            <article className="flex h-full flex-col rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_-6px_rgba(15,23,42,0.06)] sm:p-8 dark:border-slate-800 dark:bg-[#111827] dark:shadow-none">
              <div className="border-b border-slate-200 pb-5 dark:border-slate-800">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-mono text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                    {item.organization} · {item.period}
                  </p>
                  <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {item.scopeLabel}
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {item.role}
                </p>
              </div>

              <div className="mt-6 flex-1 space-y-6">
                <div>
                  <h4 className="mb-1.5 font-mono text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {isEn ? 'Product context' : 'Contexto del producto'}
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {item.context}
                  </p>
                </div>

                <div className="rounded-2xl border border-blue-200/90 bg-blue-50/40 p-4 sm:p-5 dark:border-blue-900/60 dark:bg-blue-950/20">
                  <h4 className="mb-2.5 font-mono text-[11px] font-bold tracking-wider text-blue-700 uppercase dark:text-blue-300">
                    {isEn ? 'My role & responsibilities' : 'Mi contribución real'}
                  </h4>
                  <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {item.responsibilities.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-mono text-xs text-blue-600 dark:text-blue-400"
                        >
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 border-t border-blue-200/70 pt-3 text-xs leading-relaxed text-slate-700 dark:border-blue-900/50 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {isEn ? 'UI/UX & Frontend scope: ' : 'UI/UX y Frontend: '}
                    </span>
                    {item.designAndFrontend}
                  </p>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {isEn ? 'Decisions attributable to my work' : 'Decisiones atribuibles a mi trabajo'}
                  </h4>
                  <ul className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.decisions.map((decision) => (
                      <li key={decision} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-mono text-xs text-slate-400 dark:text-slate-500"
                        >
                          ›
                        </span>
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {isEn ? 'Confirmed tools & technologies' : 'Tecnologías y herramientas confirmadas'}
                  </h4>
                  <p className="font-mono text-xs leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                    {item.confirmedTech.join(' · ')}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                  <h4 className="mb-1.5 font-mono text-[11px] font-bold tracking-wider text-slate-600 uppercase dark:text-slate-400">
                    {isEn ? 'Team & platform ownership' : 'Equipo y propiedad de la plataforma'}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                    {item.teamAndOwnership}
                  </p>
                  {item.platformContextNote && (
                    <p className="mt-2 font-mono text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                      {item.platformContextNote}
                    </p>
                  )}
                </div>
              </div>

              <p className="mt-5 border-t border-slate-200 pt-3.5 font-mono text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
                {item.screenshotNote}
              </p>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
