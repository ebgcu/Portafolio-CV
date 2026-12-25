import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { CaseStudyArtifacts } from '@/components/ui/CaseStudyArtifacts';
import { ConceptPreview } from '@/components/ui/ConceptPreview';
import { FadeIn } from '@/components/ui/FadeIn';
import { SafeExternalLink } from '@/components/ui/SafeExternalLink';
import { SafeImage } from '@/components/ui/SafeImage';
import { useLanguage } from '@/context/LanguageContext';
import { getPortfolioContent } from '@/data/portfolio';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();
  const isEn = language === 'en';
  const { projects, conceptProjects } = getPortfolioContent(language);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const project = [...projects, ...conceptProjects].find((item) => item.id === id);

  usePageMeta({
    title: project
      ? `${project.title} — Edgar Betancourt`
      : isEn
        ? 'Project not found — Edgar Betancourt'
        : 'Proyecto no encontrado — Edgar Betancourt',
    description: project
      ? project.shortDescription
      : isEn
        ? 'The requested case study is not available in Edgar Betancourt’s portfolio.'
        : 'El caso de estudio solicitado no se encuentra disponible en el portafolio de Edgar Betancourt.',
    locale: isEn ? 'en_US' : 'es_ES',
    canonicalPath: project ? `#/proyecto/${encodeURIComponent(project.id)}` : '',
    robots: project ? 'index, follow' : 'noindex, follow',
  });

  if (!project) {
    return (
      <div className="flex min-h-[75svh] items-center justify-center px-4 pt-24">
        <div className="text-center">
          <h1 className="mb-4 text-3xl font-bold text-slate-950 sm:text-4xl dark:text-white">
            {isEn ? 'Project not found' : 'Proyecto no encontrado'}
          </h1>
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700 dark:text-blue-400"
          >
            {isEn ? 'Back to home' : 'Volver al inicio'}
          </Link>
        </div>
      </div>
    );
  }

  const heroSrc = project.detailHeroImage ?? project.coverImage;
  const heroAlt = project.detailHeroAlt ?? project.imageAlt;

  return (
    <article className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <header className="mx-auto mb-12 max-w-4xl px-4 sm:mb-16 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to="/"
            className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-sm text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
          >
            <span aria-hidden="true">←</span>
            <span>{isEn ? 'Back to home' : 'Volver al inicio'}</span>
          </Link>
          <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {project.category}
          </p>
          <h1 className="mb-6 text-3xl leading-tight font-bold tracking-tighter text-balance text-slate-950 sm:text-5xl md:text-6xl dark:text-white">
            {project.title}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-xl md:text-2xl dark:text-slate-400">
            {project.shortDescription}
          </p>

          {(project.liveUrl || project.demoRoute) && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {project.demoRoute && (
                <Link
                  to={project.demoRoute}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  <span>
                    {isEn ? 'Open interactive demo' : 'Probar demo interactiva'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
              {project.liveUrl && (
                <SafeExternalLink
                  href={project.liveUrl}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  <span>{isEn ? 'Visit live site' : 'Visitar sitio en vivo'}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </SafeExternalLink>
              )}
            </div>
          )}
        </motion.div>
      </header>

      {project.context && project.previewScreens ? (
        <FadeIn>
          <div className="mx-auto mb-16 max-w-6xl px-4 sm:mb-24 sm:px-6">
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.14)] sm:rounded-3xl lg:col-span-9 dark:border-slate-800 dark:bg-[#0d1322] dark:shadow-none">
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-[#060911]">
                  <SafeImage
                    src={project.previewScreens.desktop}
                    alt={heroAlt}
                    fallbackTitle={project.title}
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="border-t border-slate-200 px-4 py-3 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  {project.heroDesktopCaption ??
                    (isEn
                      ? `Desktop Web — Primary interface of ${project.title}.`
                      : `Vista Web Escritorio — Interfaz principal de ${project.title}.`)}
                </figcaption>
              </figure>

              <figure className="mx-auto w-full max-w-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.14)] sm:rounded-3xl lg:col-span-3 lg:max-w-none dark:border-slate-800 dark:bg-[#0d1322] dark:shadow-none">
                <div className="overflow-hidden bg-[#0b1120]">
                  <SafeImage
                    src={project.previewScreens.mobile}
                    alt={
                      isEn
                        ? `Mobile web view of ${project.title}`
                        : `Vista móvil de ${project.title}`
                    }
                    fallbackTitle={project.title}
                    loading="eager"
                    className="h-auto w-full object-contain object-top"
                  />
                </div>
                <figcaption className="border-t border-slate-200 px-3.5 py-2.5 text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  {project.heroMobileCaption ??
                    (isEn
                      ? `Mobile view of ${project.title}.`
                      : `Vista móvil de ${project.title}.`)}
                </figcaption>
              </figure>
            </div>
          </div>
        </FadeIn>
      ) : heroSrc ? (
        <FadeIn>
          <div className="mx-auto mb-16 max-w-6xl px-4 sm:mb-24 sm:px-6">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:rounded-3xl dark:border-slate-800 dark:bg-slate-900">
              <SafeImage
                src={heroSrc}
                alt={heroAlt}
                fallbackTitle={project.title}
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </FadeIn>
      ) : project.previewVariant ? (
        <FadeIn>
          <div className="mx-auto mb-16 max-w-5xl px-4 sm:mb-20 sm:px-6">
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 shadow-[0_14px_40px_-14px_rgba(15,23,42,0.14)] sm:rounded-3xl dark:border-slate-800 dark:shadow-none">
              <ConceptPreview
                variant={project.previewVariant}
                compact={false}
                isEn={isEn}
              />
            </div>
          </div>
        </FadeIn>
      ) : (
        project.visualCard && (
          <FadeIn>
            <div className="mx-auto mb-16 max-w-4xl px-4 sm:mb-20 sm:px-6">
              <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0f172a] via-[#0b1120] to-[#0c1a3a] p-8 sm:p-10">
                <p className="mb-2 font-mono text-xs font-medium tracking-widest text-blue-400 uppercase">
                  {project.visualCard.badge}
                </p>
                <p className="mb-6 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {project.visualCard.headline}
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.visualCard.items.map((entry) => (
                    <div
                      key={entry.name}
                      className="rounded-2xl border border-slate-700/70 bg-slate-900/70 p-5"
                    >
                      <p className="text-base font-semibold text-white">
                        {entry.name}
                      </p>
                      <p className="mt-1 font-mono text-xs text-slate-300">
                        {entry.scope}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        )
      )}

      <FadeIn>
        <div className="mx-auto mb-14 max-w-4xl px-4 sm:mb-20 sm:px-6">
          <div className="grid grid-cols-1 gap-6 border-y border-slate-200 py-8 md:grid-cols-3 md:gap-8 dark:border-slate-800">
            <div>
              <h2 className="mb-2 font-mono text-xs font-bold tracking-widest text-slate-600 uppercase dark:text-slate-400">
                {isEn ? 'Role' : 'Rol'}
              </h2>
              <p className="font-medium text-slate-900 dark:text-slate-100">
                {project.role}
              </p>
            </div>
            <div>
              <h2 className="mb-2 font-mono text-xs font-bold tracking-widest text-slate-600 uppercase dark:text-slate-400">
                {isEn ? 'Status / Timeline' : 'Estado / Plazo'}
              </h2>
              <p className="font-medium text-slate-900 tabular-nums dark:text-slate-100">
                {project.timeline}
              </p>
            </div>
            <div>
              <h2 className="mb-2 font-mono text-xs font-bold tracking-widest text-slate-600 uppercase dark:text-slate-400">
                {isEn ? 'Stack' : 'Tecnologías'}
              </h2>
              <p className="font-medium text-slate-900 dark:text-slate-100">
                {project.tools.join(' · ')}
              </p>
            </div>
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-slate-200/90 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]"
                >
                  <p className="text-xl font-bold tracking-tight text-blue-600 tabular-nums sm:text-2xl dark:text-blue-400">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </FadeIn>

      <div className="mx-auto max-w-3xl space-y-14 px-4 sm:space-y-16 sm:px-6">
        {project.context && (
          <FadeIn>
            <section>
              <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
                01 · {isEn ? 'Context' : 'Contexto'}
              </p>
              <h2 className="mb-4 text-2xl font-bold text-slate-950 sm:mb-6 sm:text-3xl dark:text-white">
                {isEn ? 'Why this product exists' : 'Origen y contexto'}
              </h2>
              <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
                {project.context}
              </p>
            </section>
          </FadeIn>
        )}

        <FadeIn>
          <section>
            {project.context && (
              <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
                02 · {isEn ? 'Problem' : 'Problema'}
              </p>
            )}
            <h2 className="mb-4 text-2xl font-bold text-slate-950 sm:mb-6 sm:text-3xl dark:text-white">
              {isEn ? 'The Challenge' : 'El Reto'}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              {project.challenge}
            </p>
          </section>
        </FadeIn>

        {project.objectives && project.objectives.length > 0 && (
          <FadeIn>
            <section>
              <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
                03 · {isEn ? 'Objectives' : 'Objetivos'}
              </p>
              <h2 className="mb-5 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {isEn ? 'What needed to be solved' : 'Qué debía resolver el producto'}
              </h2>
              <ul className="space-y-3 border-l-2 border-blue-600/30 pl-5 dark:border-blue-400/30">
                {project.objectives.map((goal) => (
                  <li
                    key={goal}
                    className="text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300"
                  >
                    {goal}
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>
        )}

        {project.contribution && (
          <FadeIn>
            <section>
              <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
                04 · {isEn ? 'My Contribution' : 'Mi Participación'}
              </p>
              <h2 className="mb-2 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {project.contribution.scopeLabel}
              </h2>
              <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
                {isEn
                  ? 'Clear separation between personal work and live product scope.'
                  : 'Separación clara entre mi trabajo personal y las capacidades visibles del producto.'}
              </p>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-blue-200/90 bg-blue-50/40 p-5 sm:p-6 dark:border-blue-900/60 dark:bg-blue-950/20">
                  <h3 className="mb-3 font-mono text-xs font-bold tracking-wider text-blue-700 uppercase dark:text-blue-300">
                    {isEn ? 'My direct contribution' : 'Contribución personal'}
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {project.contribution.personal.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1 font-mono text-xs text-blue-600 dark:text-blue-400"
                        >
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111827]">
                  <h3 className="mb-3 font-mono text-xs font-bold tracking-wider text-slate-600 uppercase dark:text-slate-400">
                    {isEn ? 'Product features & context' : 'Alcance visible del producto'}
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.contribution.productScope.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1 font-mono text-xs text-slate-400 dark:text-slate-500"
                        >
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </FadeIn>
        )}

        <FadeIn>
          <section>
            {project.context && (
              <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
                05 · {isEn ? 'Solution' : 'Solución'}
              </p>
            )}
            <h2 className="mb-4 text-2xl font-bold text-slate-950 sm:mb-6 sm:text-3xl dark:text-white">
              {isEn ? 'The Solution' : 'La Solución'}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              {project.solution}
            </p>
          </section>
        </FadeIn>

        {project.uxProcess && project.uxProcess.length > 0 && (
          <FadeIn>
            <section>
              <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
                06 · {isEn ? 'UX/UI Process' : 'Proceso UX/UI'}
              </p>
              <h2 className="mb-6 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {isEn ? 'How it was structured and built' : 'Etapas reales de trabajo'}
              </h2>
              <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {project.uxProcess.map((stage) => (
                  <div key={stage.phase} className="py-5">
                    <p className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {stage.phase}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-slate-950 dark:text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </FadeIn>
        )}

        {project.informationArchitecture && project.informationArchitecture.length > 0 && (
          <FadeIn>
            <section>
              <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
                07 · {isEn ? 'Information Architecture' : 'Arquitectura de Información'}
              </p>
              <h2 className="mb-6 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {isEn ? 'Layers & navigation map' : 'Capas y mapa de navegación'}
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {project.informationArchitecture.map((group) => (
                  <div
                    key={group.layer}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]"
                  >
                    <h3 className="mb-3 font-mono text-xs font-bold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                      {group.layer}
                    </h3>
                    <ul className="space-y-2 text-sm leading-snug text-slate-600 dark:text-slate-300">
                      {group.items.map((entry) => (
                        <li key={entry} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 font-mono text-xs text-slate-400 dark:text-slate-500"
                          >
                            ›
                          </span>
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </FadeIn>
        )}
      </div>

      {project.designArtifactsKey && (
        <FadeIn>
          <section className="mx-auto my-14 max-w-5xl px-4 sm:my-20 sm:px-6">
            <div className="mb-6">
              <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
                08 · {isEn ? 'Design Artifacts & System' : 'Wireframes, Flujos y Sistema UI'}
              </p>
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {isEn
                  ? 'Figma blueprint & component tokens'
                  : 'Wireframes, flujo UX y sistema de componentes'}
              </h2>
            </div>
            <CaseStudyArtifacts variant={project.designArtifactsKey} isEn={isEn} />
          </section>
        </FadeIn>
      )}

      <div className="mx-auto max-w-3xl space-y-14 px-4 sm:space-y-16 sm:px-6">
        {!project.designArtifactsKey && project.userFlow && project.userFlow.length > 0 && (
          <FadeIn>
            <section>
              <h2 className="mb-6 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {isEn ? 'User Flow' : 'Flujo de Usuario'}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.userFlow.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]"
                  >
                    <p className="mb-1.5 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {item.step}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </FadeIn>
        )}

        {project.designDecisions && project.designDecisions.length > 0 && (
          <FadeIn>
            <section>
              <h2 className="mb-6 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {isEn ? 'Key UX Decisions & Trade-offs' : 'Decisiones UX y Trade-offs'}
              </h2>
              <div className="space-y-4">
                {project.designDecisions.map((decision) => (
                  <div
                    key={decision.chosen}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111827]"
                  >
                    <p className="text-xs font-medium text-slate-600 line-through dark:text-slate-400">
                      {isEn ? 'Discarded: ' : 'Descartado: '}
                      {decision.discarded}
                    </p>
                    <p className="mt-1.5 text-base font-semibold text-slate-950 dark:text-white">
                      {isEn ? 'Chosen: ' : 'Elegido: '}
                      {decision.chosen}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {decision.rationale}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </FadeIn>
        )}

        {project.highlights && project.highlights.length > 0 && (
          <FadeIn>
            <section>
              <h2 className="mb-6 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {isEn ? 'Features & Scope' : 'Funcionalidades y Alcance'}
              </h2>
              <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {project.highlights.map((item, index) => (
                  <div key={item.title} className="py-5">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold text-blue-600 tabular-nums dark:text-blue-400">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <div>
                        <h3 className="font-semibold text-slate-950 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </FadeIn>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <FadeIn>
            <section className="space-y-8">
              <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {isEn ? 'Application Screens' : 'Vistas de la Aplicación'}
              </h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                {project.gallery.map((screen) => {
                  const colSpan =
                    screen.frame === 'desktop'
                      ? 'md:col-span-8'
                      : screen.frame === 'mobile'
                        ? 'md:col-span-4'
                        : 'md:col-span-12';

                  return (
                    <figure
                      key={screen.caption}
                      className={`overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_24px_-6px_rgba(15,23,42,0.07)] dark:border-slate-800 dark:bg-[#0d1322] dark:shadow-none ${colSpan}`}
                    >
                      <div className="overflow-hidden bg-slate-100 dark:bg-[#060911]">
                        <SafeImage
                          src={screen.src}
                          alt={screen.alt}
                          fallbackTitle={project.title}
                          className={`w-full object-top ${
                            screen.frame === 'mobile'
                              ? 'mx-auto max-h-[540px] object-contain p-3'
                              : 'h-auto object-cover'
                          }`}
                        />
                      </div>
                      <figcaption className="border-t border-slate-200 px-4 py-3 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
                        {screen.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </section>
          </FadeIn>
        )}

        {project.targetAudience && project.targetAudience.length > 0 && (
          <FadeIn>
            <section>
              <h2 className="mb-5 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {isEn ? 'Target Users' : 'Público Objetivo'}
              </h2>
              <ul className="space-y-3">
                {project.targetAudience.map((audience) => (
                  <li
                    key={audience}
                    className="flex items-baseline gap-3 text-base text-slate-600 sm:text-lg dark:text-slate-400"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-blue-600 dark:text-blue-400"
                    >
                      —
                    </span>
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>
        )}

        {project.technicalImplementation && project.technicalImplementation.length > 0 && (
          <FadeIn>
            <section>
              <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
                {isEn ? 'Frontend Implementation' : 'Implementación Técnica'}
              </p>
              <h2 className="mb-5 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {isEn ? 'Engineering choices' : 'Arquitectura y ejecución frontend'}
              </h2>
              <ul className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300">
                {project.technicalImplementation.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 font-mono text-xs text-blue-600 dark:text-blue-400"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>
        )}

        <FadeIn>
          <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_6px_24px_-6px_rgba(15,23,42,0.06)] sm:p-8 md:p-12 dark:border-slate-800 dark:bg-[#111827] dark:shadow-none">
            <h2 className="mb-6 text-2xl font-bold text-slate-950 sm:mb-8 sm:text-3xl dark:text-white">
              {isEn ? 'Outcome & Verifiable Impact' : 'Resultados e Impacto'}
            </h2>
            <ul className="space-y-4">
              {project.results.map((result) => (
                <li
                  key={result}
                  className="flex items-start gap-4 text-base text-slate-700 sm:text-lg dark:text-slate-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-bold text-blue-600 dark:text-blue-400"
                  >
                    ✓
                  </span>
                  <span>{result}</span>
                </li>
              ))}
            </ul>
            {project.resultsNote && (
              <p className="mt-6 border-t border-slate-200 pt-4 font-mono text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
                {project.resultsNote}
              </p>
            )}
          </section>
        </FadeIn>
      </div>

      <FadeIn>
        <div className="mx-auto mt-16 flex max-w-3xl flex-wrap items-center justify-center gap-4 px-4 sm:mt-24 sm:px-6">
          <Link
            to="/"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-slate-300 px-8 py-3 font-medium text-slate-900 transition-colors hover:border-slate-950 dark:border-slate-700 dark:text-slate-100 dark:hover:border-white"
          >
            {isEn ? 'Back to all case studies' : 'Volver a todos los proyectos'}
          </Link>

          {project.demoRoute && (
            <Link
              to={project.demoRoute}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <span>
                {isEn ? 'Open interactive demo' : 'Probar demo interactiva'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}

          {project.liveUrl && (
            <SafeExternalLink
              href={project.liveUrl}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-blue-600 px-8 py-3 font-medium text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <span>{isEn ? 'Visit live site' : 'Visitar sitio en vivo'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </SafeExternalLink>
          )}
        </div>
      </FadeIn>
    </article>
  );
}
