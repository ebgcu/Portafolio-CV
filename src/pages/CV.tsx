import { ArrowUpRight, Download, Printer } from 'lucide-react';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { SafeExternalLink } from '@/components/ui/SafeExternalLink';
import { useLanguage } from '@/context/LanguageContext';
import {
  getPortfolioContent,
  STATIC_CV_PDF_FILENAME,
  STATIC_CV_PDF_PATH,
} from '@/data/portfolio';
import { usePageMeta } from '@/hooks/usePageMeta';

function handlePrint() {
  window.print();
}

export default function CV() {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const {
    author,
    education,
    experience,
    languageProficiencies,
    personalProjects,
    skillGroups,
    uxResearch,
  } = getPortfolioContent(language);

  usePageMeta({
    title: isEn
      ? 'Resume — Edgar Betancourt Galvez | Product Designer & Frontend'
      : 'CV — Edgar Betancourt Galvez | Product Designer & Frontend',
    description: isEn
      ? 'Resume of Edgar Betancourt Galvez: UI/UX & frontend work on Ticket and ENZONA (XETID), institutional portals, and production web apps.'
      : 'Currículum vitae de Edgar Betancourt Galvez: experiencia en Ticket, ENZONA (XETID), portales institucionales y proyectos web en producción.',
    locale: isEn ? 'en_US' : 'es_ES',
    canonicalPath: '#/cv',
  });

  return (
    <div className="cv-document mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-6 sm:pt-32 sm:pb-24 print:max-w-none print:overflow-visible print:px-0 print:pt-0 print:pb-0">
      <div className="no-print mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.06)] sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#111827] dark:shadow-none">
        <div>
          <p className="text-sm font-semibold text-slate-950 dark:text-white">
            {isEn
              ? 'One-column executive & ATS-friendly format'
              : 'Formato lineal de una columna optimizado para ATS'}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {isEn
              ? 'Download the static PDF in one click, or print directly from the browser.'
              : 'Descarga el PDF listo en un clic o imprime directamente desde el navegador.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={STATIC_CV_PDF_PATH}
            download={STATIC_CV_PDF_FILENAME}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{isEn ? 'Download PDF' : 'Descargar PDF'}</span>
          </a>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-transparent px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{isEn ? 'Print' : 'Imprimir'}</span>
          </button>
        </div>
      </div>

      <section
        aria-label={isEn ? 'Header and summary' : 'Encabezado y perfil profesional'}
        className="mb-10 border-b border-slate-200 pb-8 dark:border-slate-800 print:mb-6 print:border-slate-300 print:pb-5"
      >
        <h1 className="mb-1.5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white print:text-3xl print:text-slate-950">
          {author.fullName}
        </h1>
        <h2 className="mb-4 text-lg font-semibold text-blue-600 sm:text-xl dark:text-blue-400 print:mb-3 print:text-base print:text-blue-700">
          {author.role}
        </h2>

        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600 dark:text-slate-300 print:mb-4 print:text-xs print:text-slate-700">
          <SafeExternalLink
            href={author.mailtoUrl}
            aria-label={
              isEn
                ? `Send email to ${author.email}`
                : `Enviar correo a ${author.email}`
            }
            className="font-medium underline decoration-slate-300 underline-offset-4 transition-colors hover:text-blue-600 dark:decoration-slate-700 dark:hover:text-blue-400 print:no-underline"
          >
            {author.email}
          </SafeExternalLink>
          <CopyEmailButton
            label={isEn ? 'Copy' : 'Copiar'}
            copiedLabel={isEn ? 'Copied' : 'Copiado'}
            className="no-print min-h-[36px] px-1 text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          />
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
            ·
          </span>
          <SafeExternalLink
            href={author.telegramUrl}
            className="font-medium underline decoration-slate-300 underline-offset-4 transition-colors hover:text-blue-600 dark:decoration-slate-700 dark:hover:text-blue-400 print:no-underline"
          >
            Telegram: {author.telegramHandle}
          </SafeExternalLink>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
            ·
          </span>
          <span>{author.location}</span>
        </div>

        <p className="text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300 print:text-xs print:leading-relaxed print:text-slate-800">
          {author.cvStory}
        </p>
      </section>

      <div className="space-y-10 print:space-y-6">
        <section>
          <h3 className="mb-5 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
            {isEn ? 'Work Experience' : 'Experiencia Profesional'}
          </h3>

          <div className="space-y-7 print:space-y-4">
            {experience.map((item) => (
              <article
                key={`${item.period}-${item.organization}`}
                className="cv-avoid-break"
              >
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
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-5 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
            {isEn ? 'Selected Projects' : 'Proyectos Destacados'}
          </h3>

          <div className="space-y-5 print:space-y-3">
            {personalProjects.map((proj) => (
              <article key={proj.title} className="cv-avoid-break">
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
                    {isEn ? 'Stack: ' : 'Tecnologías: '}
                    {proj.stack}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="cv-avoid-break">
          <h3 className="mb-4 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
            {isEn ? 'Technical Skills & Proficiency' : 'Habilidades Técnicas y Nivel de Dominio'}
          </h3>

          <div className="space-y-2.5 text-sm print:space-y-1.5 print:text-xs">
            {skillGroups.map((group) => (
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

        <section className="cv-avoid-break">
          <h3 className="mb-4 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
            {isEn ? 'UX Research' : 'Investigación UX'}
          </h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 print:text-xs print:text-slate-800">
            {uxResearch.join(' · ')}
          </p>
        </section>

        <section className="cv-avoid-break">
          <h3 className="mb-4 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
            {isEn ? 'Education' : 'Educación'}
          </h3>
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <div>
              <h4 className="text-base font-bold text-slate-950 dark:text-white print:text-sm print:text-slate-950">
                {education.degree}
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 print:text-xs print:text-slate-700">
                {education.institution}
              </p>
            </div>
            <p className="font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400 print:text-slate-600">
              {education.period}
            </p>
          </div>
        </section>

        <section className="cv-avoid-break">
          <h3 className="mb-4 border-b border-slate-200 pb-2 text-xs font-bold tracking-widest text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400 print:mb-3 print:border-slate-300 print:text-slate-700">
            {isEn ? 'Languages' : 'Idiomas'}
          </h3>
          <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 print:space-y-2 print:text-xs print:text-slate-800">
            {languageProficiencies.map((lang) => (
              <div key={lang.name}>
                <p className="font-semibold text-slate-950 dark:text-white print:text-slate-950">
                  {lang.name}
                </p>
                <p className="mt-0.5 leading-relaxed">
                  {isEn ? 'Reading: ' : 'Lectura: '}
                  {lang.reading} · {isEn ? 'Writing: ' : 'Escritura: '}
                  {lang.writing} · {isEn ? 'Speaking: ' : 'Expresión oral: '}
                  {lang.speaking}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
