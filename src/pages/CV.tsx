import { ArrowUpRight, Printer } from 'lucide-react';
import { FadeIn } from '@/components/ui/FadeIn';
import { SafeExternalLink } from '@/components/ui/SafeExternalLink';
import {
  AUTHOR,
  EDUCATION,
  EXPERIENCE_HISTORY,
  LANGUAGES,
  PERSONAL_PROJECTS,
  SKILL_GROUPS,
  UX_RESEARCH,
} from '@/data/portfolio';

function handlePrint() {
  window.print();
}

export default function CV() {
  return (
    <div className="cv-document mx-auto max-w-4xl overflow-x-hidden px-4 pt-28 pb-20 sm:px-6 sm:pt-32 sm:pb-24 print:max-w-none print:overflow-visible print:px-0 print:pt-0 print:pb-0">
      <FadeIn direction="left" once={false} amount={0.08}>
        <div className="no-print mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.06)] sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#111827] dark:shadow-none">
          <div>
            <p className="text-sm font-semibold text-slate-950 dark:text-white">
              Formato optimizado para lectura ejecutiva, ATS e impresión PDF
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Estructura lineal de una columna sin bloqueos por animación. Al guardar como PDF, desactiva encabezados y pies del navegador.
            </p>
          </div>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Guardar / Imprimir CV</span>
          </button>
        </div>
      </FadeIn>

      <FadeIn direction="right" once={false} amount={0.08}>
        <section
          aria-label="Encabezado y perfil profesional"
          className="mb-10 border-b border-slate-200 pb-8 dark:border-slate-800 print:mb-6 print:border-slate-300 print:pb-5"
        >
          <h1 className="mb-1.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white print:text-3xl print:text-slate-950">
            {AUTHOR.fullName}
          </h1>
          <h2 className="mb-4 text-lg font-semibold text-blue-600 sm:text-xl dark:text-blue-400 print:mb-3 print:text-base print:text-blue-700">
            {AUTHOR.role}
          </h2>

          <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600 dark:text-slate-300 print:mb-4 print:text-xs print:text-slate-700">
            <SafeExternalLink
              href={AUTHOR.gmailComposeUrl}
              className="font-medium underline decoration-slate-300 underline-offset-4 transition-colors hover:text-blue-600 dark:decoration-slate-700 dark:hover:text-blue-400 print:no-underline"
            >
              {AUTHOR.email}
            </SafeExternalLink>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <SafeExternalLink
              href={AUTHOR.telegramUrl}
              className="font-medium underline decoration-slate-300 underline-offset-4 transition-colors hover:text-blue-600 dark:decoration-slate-700 dark:hover:text-blue-400 print:no-underline"
            >
              Telegram: {AUTHOR.telegramHandle}
            </SafeExternalLink>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <span>{AUTHOR.location}</span>
          </div>

          <p className="text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300 print:text-xs print:leading-relaxed print:text-slate-800">
            {AUTHOR.cvStory}
          </p>
        </section>
      </FadeIn>

      <div className="space-y-10 print:space-y-6">
        <section>
          <FadeIn direction="left" once={false} amount={0.08}>
            <h3 className="mb-5 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
              Experiencia Profesional
            </h3>
          </FadeIn>

          <div className="space-y-7 print:space-y-4">
            {EXPERIENCE_HISTORY.map((item, index) => (
              <FadeIn
                key={`${item.period}-${item.organization}`}
                direction={index % 2 === 0 ? 'right' : 'left'}
                delay={0.04}
                once={false}
                amount={0.08}
              >
                <article className="cv-avoid-break">
                  <div className="mb-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <div>
                      <h4 className="text-base font-bold text-slate-950 sm:text-lg dark:text-white print:text-sm print:text-slate-950">
                        {item.role}
                      </h4>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300 print:text-xs print:text-slate-700">
                        {item.organization}
                      </p>
                    </div>
                    <p className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400 print:text-slate-600">
                      {item.period}
                    </p>
                  </div>

                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 print:space-y-1 print:text-xs print:text-slate-800">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  {item.stack && item.stack.length > 0 && (
                    <p className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-400 print:mt-1.5 print:text-[10px] print:text-slate-600">
                      Stack: {item.stack.join(' · ')}
                    </p>
                  )}
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        <section>
          <FadeIn direction="right" once={false} amount={0.08}>
            <h3 className="mb-5 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
              Proyectos Destacados
            </h3>
          </FadeIn>

          <div className="space-y-5 print:space-y-3">
            {PERSONAL_PROJECTS.map((proj, index) => (
              <FadeIn
                key={proj.title}
                direction={index % 2 === 0 ? 'left' : 'right'}
                delay={0.04}
                once={false}
                amount={0.08}
              >
                <article className="cv-avoid-break">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold text-slate-950 dark:text-white print:text-sm print:text-slate-950">
                      {proj.title}
                    </h4>
                    {proj.url && (
                      <SafeExternalLink
                        href={proj.url}
                        className="inline-flex items-center gap-1 font-mono text-xs font-medium text-blue-600 hover:underline dark:text-blue-400 print:text-[10px] print:text-blue-700"
                      >
                        <span>{proj.url.replace(/^https?:\/\//, '')}</span>
                        <ArrowUpRight className="h-3 w-3 print:hidden" aria-hidden="true" />
                      </SafeExternalLink>
                    )}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300 print:text-xs print:text-slate-800">
                    {proj.description}
                  </p>
                  {proj.stack && (
                    <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400 print:text-[10px] print:text-slate-600">
                      Tecnologías: {proj.stack}
                    </p>
                  )}
                </article>
              </FadeIn>
            ))}
          </div>
        </section>

        <FadeIn direction="right" once={false} amount={0.08}>
          <section className="cv-avoid-break">
            <h3 className="mb-4 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
              Habilidades Técnicas y Nivel de Dominio
            </h3>

            <div className="space-y-2.5 text-sm print:space-y-1.5 print:text-xs">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="leading-relaxed">
                  <span className="font-semibold text-slate-950 dark:text-white print:text-slate-950">
                    {group.category}
                  </span>{' '}
                  <span className="font-mono text-xs text-blue-600 dark:text-blue-400 print:text-[10px] print:text-slate-600">
                    ({group.level}):
                  </span>{' '}
                  <span className="text-slate-700 dark:text-slate-300 print:text-slate-800">
                    {group.items.join(' · ')}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </FadeIn>

        <FadeIn direction="left" once={false} amount={0.08}>
          <section className="cv-avoid-break">
            <h3 className="mb-4 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
              Investigación UX
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 print:text-xs print:text-slate-800">
              {UX_RESEARCH.join(' · ')}
            </p>
          </section>
        </FadeIn>

        <FadeIn direction="right" once={false} amount={0.08}>
          <section className="cv-avoid-break">
            <h3 className="mb-4 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
              Educación
            </h3>
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div>
                <h4 className="text-base font-bold text-slate-950 dark:text-white print:text-sm print:text-slate-950">
                  {EDUCATION.degree}
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 print:text-xs print:text-slate-700">
                  {EDUCATION.institution}
                </p>
              </div>
              <p className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400 print:text-slate-600">
                {EDUCATION.period}
              </p>
            </div>
          </section>
        </FadeIn>

        <FadeIn direction="left" once={false} amount={0.08}>
          <section className="cv-avoid-break">
            <h3 className="mb-4 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
              Idiomas
            </h3>
            <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300 print:text-xs print:text-slate-800">
              {LANGUAGES.map((lang) => (
                <li key={lang}>{lang}</li>
              ))}
            </ul>
          </section>
        </FadeIn>
      </div>
    </div>
  );
}
