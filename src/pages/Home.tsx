import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import developerWorkspaceImg from '@/assets/images/developer_hoodie_workspace_1797228182637.webp';
import ebgLogoDark from '@/assets/logo/ebg-logo-dark.webp';
import { PlatformExperienceSection } from '@/components/sections/PlatformExperienceSection';
import { ConceptProjectsSection } from '@/components/ui/ConceptProjectsSection';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { FadeIn } from '@/components/ui/FadeIn';
import { LabSection } from '@/components/ui/LabSection';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { MetallicText } from '@/components/ui/MetallicText';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { SafeExternalLink } from '@/components/ui/SafeExternalLink';
import { SafeImage } from '@/components/ui/SafeImage';
import { TechSlider } from '@/components/ui/TechSlider';
import { useLanguage } from '@/context/LanguageContext';
import { getPortfolioContent } from '@/data/portfolio';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { usePageMeta } from '@/hooks/usePageMeta';
import type { ThemeMode } from '@/types/portfolio';

interface HomeProps {
  theme: ThemeMode;
}

export default function Home({ theme }: HomeProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const { author, projects, conceptProjects, services, platformExperience } =
    getPortfolioContent(language);
  const [isHoveringTech, setIsHoveringTech] = useState(false);
  const [projectFilter, setProjectFilter] = useState<'all' | 'live' | 'upcoming'>('all');
  const techListRef = useRef<HTMLUListElement>(null);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const filteredProjects =
    projectFilter === 'all'
      ? projects
      : projects.filter((project) => project.status === projectFilter);

  usePageMeta({
    title: isEn
      ? 'Edgar Betancourt — Product Designer & Frontend Developer'
      : 'Edgar Betancourt — Product Designer & Frontend Developer',
    description: isEn
      ? 'Portfolio of Edgar Betancourt Galvez: Product Designer & Frontend Developer specializing in Figma, React, Vue, TypeScript, Tailwind CSS, and Cloudflare Workers.'
      : 'Portafolio de Edgar Betancourt Galvez: Product Designer y Desarrollador Frontend especializado en Figma, React, Vue, TypeScript, Tailwind CSS y Cloudflare Workers.',
    locale: isEn ? 'en_US' : 'es_ES',
    canonicalPath: '',
  });

  useEffect(() => {
    const listEl = techListRef.current;
    if (!listEl) {
      return undefined;
    }
    const handleEnter = () => setIsHoveringTech(true);
    const handleLeave = () => setIsHoveringTech(false);
    listEl.addEventListener('pointerenter', handleEnter);
    listEl.addEventListener('pointerleave', handleLeave);
    return () => {
      listEl.removeEventListener('pointerenter', handleEnter);
      listEl.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <>
      <section className="relative flex min-h-[82svh] flex-col items-center justify-center overflow-hidden px-4 pt-32 pb-16 text-center sm:px-6 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#0f172a0b_1px,transparent_1px),linear-gradient(to_bottom,#0f172a0b_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff0e_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0e_1px,transparent_1px)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[260px] w-[min(600px,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.06] blur-[100px] dark:bg-blue-500/10"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full max-w-3xl flex-col items-center space-y-6 text-center sm:space-y-7"
        >
          <div className="flex flex-col items-center gap-2">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-emerald-500"
              />
              <span>
                {isEn
                  ? 'Available for remote roles & flexible collaboration'
                  : 'Disponible para trabajo y colaboración remota flexible'}
              </span>
            </p>
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-slate-600 uppercase dark:text-slate-400">
              {author.eyebrow}
            </p>
          </div>

          <h1 className="w-full text-[clamp(2.25rem,7.5vw,5rem)] leading-[1.06] font-bold tracking-tighter text-balance">
            <MetallicText theme={theme}>{author.shortName}</MetallicText>
          </h1>

          <div className="mx-auto max-w-2xl space-y-3">
            <p className="text-base leading-snug font-semibold tracking-tight text-balance text-slate-900 sm:text-xl dark:text-slate-100">
              {author.heroHeadline}
            </p>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-balance text-slate-600 sm:text-base dark:text-slate-400">
              {author.heroLead}
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-8 pt-2">
            <MagneticButton
              href={author.mailtoUrl}
              disabled={isHoveringTech}
            >
              {isEn ? "Let's talk" : 'Hablemos'}
            </MagneticButton>

            <ul
              ref={techListRef}
              aria-label={isEn ? 'Core production stack' : 'Stack principal de producción'}
              className="mt-2 flex flex-wrap justify-center gap-6 opacity-80 transition-opacity duration-200 hover:opacity-100 sm:gap-8"
            >
              <li className="group flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-slate-500 transition-colors duration-200 group-hover:fill-[#F24E1E] dark:fill-slate-400"
                  aria-hidden="true"
                >
                  <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.043 3.019 1.665 0 3.019-1.355 3.019-3.019v-3.019H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" />
                </svg>
                <span className="text-xs text-slate-600 transition-colors group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200">
                  Figma
                </span>
              </li>

              <li className="group flex flex-col items-center gap-2">
                <svg
                  viewBox="-11.5 -10.23174 23 20.46348"
                  className="h-6 w-6 fill-slate-500 transition-colors duration-200 group-hover:fill-[#61DAFB] dark:fill-slate-400"
                  aria-hidden="true"
                >
                  <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                  <g stroke="currentColor" strokeWidth="1" fill="none">
                    <ellipse rx="11" ry="4.2" />
                    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                  </g>
                </svg>
                <span className="text-xs text-slate-600 transition-colors group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200">
                  React
                </span>
              </li>

              <li className="group flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-slate-500 transition-colors duration-200 group-hover:fill-[#4FC08D] dark:fill-slate-400"
                  aria-hidden="true"
                >
                  <path d="M19.197 1.608h-3.688L12 7.685 8.491 1.608H1.5l10.5 18.184L22.5 1.608h-3.303zM4.94 3.608h2.393L12 11.693l4.667-8.085h2.393L12 15.838 4.94 3.608z" />
                </svg>
                <span className="text-xs text-slate-600 transition-colors group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200">
                  Vue
                </span>
              </li>

              <li className="group flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-slate-500 transition-colors duration-200 group-hover:fill-[#3178C6] dark:fill-slate-400"
                  aria-hidden="true"
                >
                  <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.14a4.925 4.925 0 0 0-1.228-.435 8.68 8.68 0 0 0-1.59-.135c-.576 0-1.05.088-1.422.264-.372.176-.558.47-.558.882 0 .28.108.505.324.676.216.17.54.32.972.45l.94.276c1.048.314 1.81.72 2.286 1.216.476.496.714 1.17.714 2.022 0 1.16-.406 2.04-1.218 2.64-.812.6-1.964.9-3.456.9-1.32 0-2.43-.15-3.33-.45v-2.22c.96.42 1.992.63 3.096.63.6 0 1.08-.1 1.44-.3.36-.2.54-.5.54-.9 0-.32-.12-.56-.36-.72-.24-.16-.6-.3-1.08-.42l-.96-.24c-.96-.24-1.68-.6-2.16-1.08-.48-.48-.72-1.14-.72-1.98 0-1.02.36-1.8 1.08-2.34.72-.54 1.74-.81 3.06-.81zm-9.108.15h7.62v2.22h-2.58v8.22h-2.52V12.12h-2.52z" />
                </svg>
                <span className="text-xs text-slate-600 transition-colors group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200">
                  TypeScript
                </span>
              </li>

              <li className="group flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-slate-500 transition-colors duration-200 group-hover:fill-[#06B6D4] dark:fill-slate-400"
                  aria-hidden="true"
                >
                  <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
                </svg>
                <span className="text-xs text-slate-600 transition-colors group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200">
                  Tailwind
                </span>
              </li>

              <li className="group flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-slate-500 transition-colors duration-200 group-hover:fill-[#F38020] dark:fill-slate-400"
                  aria-hidden="true"
                >
                  <path d="M16.509 16.447c.147-.507.09-.976-.16-1.321-.231-.317-.614-.503-1.08-.525l-8.803-.114a.18.18 0 0 1-.146-.077.185.185 0 0 1-.024-.163.237.237 0 0 1 .209-.156l8.884-.115c1.053-.048 2.195-.902 2.596-1.946l.507-1.32a.394.394 0 0 0 .017-.213C17.926 7.89 15.616 6 12.86 6c-2.548 0-4.716 1.647-5.493 3.937a2.52 2.52 0 0 0-1.76-.491c-1.179.118-2.126 1.07-2.238 2.25a2.58 2.58 0 0 0 .068.867C1.508 12.62 0 14.2 0 16.14c0 .172.013.341.036.508a.198.198 0 0 0 .195.171h15.963a.245.245 0 0 0 .234-.175l.08-.197zM19.354 11.454c-.082 0-.163.003-.244.008a.157.157 0 0 0-.139.11l-.346 1.196c-.148.507-.09.976.16 1.321.23.318.613.503 1.079.525l1.884.114c.06.004.112.035.145.077.033.046.042.104.024.163a.237.237 0 0 1-.209.156l-1.958.114c-1.058.049-2.2.903-2.6 1.947l-.141.367c-.026.07.024.144.098.144h6.736a.184.184 0 0 0 .178-.135A4.642 4.642 0 0 0 24 16.101c0-2.566-2.08-4.647-4.646-4.647z" />
                </svg>
                <span className="text-xs text-slate-600 transition-colors group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200">
                  Cloudflare
                </span>
              </li>
            </ul>
          </div>
        </motion.div>
      </section>

      <section id="proyectos" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
        <FadeIn>
          <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 md:flex-row md:items-end">
            <div className="text-left">
              <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                {isEn ? 'Selected Case Studies' : 'Casos de Estudio'}
              </h2>
              <p className="text-base text-slate-600 sm:text-lg dark:text-slate-400">
                {isEn
                  ? 'Production work and real UX/frontend scope — no placeholders.'
                  : 'Productos reales en producción y participación verificable.'}
              </p>
            </div>

            {projects.some((project) => project.status === 'upcoming') && (
              <div
                role="tablist"
                aria-label={isEn ? 'Filter projects' : 'Filtrar proyectos'}
                className="flex items-center gap-6 border-b border-slate-200 dark:border-slate-800"
              >
                {(
                  [
                    { id: 'all', label: isEn ? 'All' : 'Todos' },
                    { id: 'live', label: isEn ? 'In production' : 'En producción' },
                    { id: 'upcoming', label: isEn ? 'In progress' : 'En preparación' },
                  ] as const
                ).map((tab, index, tabs) => {
                  const isActive = projectFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setProjectFilter(tab.id)}
                      onKeyDown={(event) => {
                        let nextIndex = -1;
                        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
                        else if (event.key === 'ArrowLeft')
                          nextIndex = (index - 1 + tabs.length) % tabs.length;
                        else if (event.key === 'Home') nextIndex = 0;
                        else if (event.key === 'End') nextIndex = tabs.length - 1;
                        const nextTab = nextIndex !== -1 ? tabs[nextIndex] : undefined;
                        if (nextTab) {
                          event.preventDefault();
                          setProjectFilter(nextTab.id);
                          const buttons =
                            event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                              '[role="tab"]',
                            );
                          buttons?.[nextIndex]?.focus();
                        }
                      }}
                      className={`-mb-px inline-flex min-h-[40px] cursor-pointer items-center border-b-2 pb-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                        isActive
                          ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                          : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <FadeIn
              key={project.id}
              delay={index * 0.06}
              className={project.featured && projectFilter === 'all' ? 'md:col-span-2' : ''}
            >
              <ProjectCard
                project={project}
                featured={Boolean(project.featured && projectFilter === 'all')}
              />
            </FadeIn>
          ))}
        </div>
      </section>

      <ConceptProjectsSection projects={conceptProjects} isEn={isEn} />

      <section
        id="servicios"
        className="mx-auto w-full max-w-6xl scroll-mt-24 border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-24 dark:border-slate-800"
      >
        <FadeIn>
          <div className="mb-10 max-w-2xl sm:mb-12">
            <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
              {isEn ? 'Services' : 'Servicios'}
            </p>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {isEn
                ? 'How I can help your team or business'
                : 'Cómo puedo aportar a tu equipo o proyecto'}
            </h2>
            <p className="text-base text-slate-600 sm:text-lg dark:text-slate-400">
              {isEn
                ? 'Flexible collaboration for product teams hiring talent and founders shipping from scratch.'
                : 'Colaboración clara tanto para empresas que suman talento como para negocios que lanzan su producto.'}
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {services.map((service, index) => (
            <FadeIn key={service.number} delay={index * 0.06}>
              <div className="flex h-full flex-col border-t-2 border-slate-200 pt-6 dark:border-slate-800">
                <p className="mb-2 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {service.number} · {service.audience}
                </p>
                <h3 className="mb-3 text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                  {service.title}
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                  {service.description}
                </p>
                <ul className="mt-auto space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 font-mono text-xs text-blue-600 dark:text-blue-400"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section
        id="sobre-mi"
        className="mx-auto w-full max-w-6xl scroll-mt-24 border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-24 dark:border-slate-800"
      >
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <FadeIn>
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-950 sm:mb-8 sm:text-4xl dark:text-white">
                {isEn ? 'About me' : 'Sobre mí'}
              </h2>
              <div className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
                {author.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="relative flex justify-center md:col-span-5 md:justify-end">
            <FadeIn delay={0.1}>
              <div className="relative aspect-[4/5] w-64 max-w-full overflow-hidden rounded-3xl border border-slate-200/90 bg-[#0b1120] shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)] sm:w-[280px] dark:border-slate-800 dark:shadow-none">
                <SafeImage
                  src={developerWorkspaceImg}
                  alt={
                    isEn
                      ? 'Product designer and developer working in a home office'
                      : 'Diseñador de producto y desarrollador trabajando con sudadera en oficina doméstica'
                  }
                  fallbackTitle={author.shortName}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1120]/95 via-[#0b1120]/25 to-[#0b1120]/55"
                />
                <div className="relative z-10 flex h-full flex-col justify-between p-7">
                  <span className="font-mono text-xs font-medium text-blue-300">
                    {author.location}
                  </span>
                  <div>
                    <img
                      src={ebgLogoDark}
                      alt="EBG Creative Designs"
                      width={688}
                      height={296}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-auto object-contain sm:h-11"
                    />
                    <p className="mt-2.5 text-sm font-medium text-slate-200">
                      {author.role}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-0 -z-10 hidden aspect-[4/5] w-[280px] translate-x-4 translate-y-4 rounded-3xl border border-slate-300/80 bg-blue-50/50 md:block dark:border-slate-800 dark:bg-transparent"
            />
          </div>
        </div>
      </section>

      <PlatformExperienceSection items={platformExperience} isEn={isEn} />

      <LabSection />

      <TechSlider />

      <section
        aria-labelledby="closing-cta-heading"
        className="mx-auto w-full max-w-4xl border-t border-slate-200/80 px-4 py-20 sm:px-6 sm:py-24 dark:border-slate-800/80"
      >
        <FadeIn>
          <div className="rounded-3xl border border-slate-200/90 bg-white p-7 text-left shadow-[0_12px_36px_-12px_rgba(15,23,42,0.08)] sm:p-10 md:p-12 dark:border-slate-800 dark:bg-[#111827] dark:shadow-none">
            <p className="mb-3 font-mono text-xs font-medium tracking-widest text-blue-600 uppercase dark:text-blue-400">
              {author.closingEyebrow}
            </p>
            <h2
              id="closing-cta-heading"
              className="mb-4 max-w-2xl text-2xl font-bold tracking-tight text-balance text-slate-950 sm:text-3xl md:text-4xl dark:text-white"
            >
              {author.closingTitle}
            </h2>
            <p className="mb-6 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {author.closingBody}
            </p>

            <ul className="mb-8 space-y-2.5 text-sm text-slate-700 sm:text-base dark:text-slate-300">
              {author.closingBullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-bold text-blue-600 dark:text-blue-400"
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold">
              <SafeExternalLink
                href={author.mailtoUrl}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-white shadow-xs transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                <span>{isEn ? 'Send email' : 'Enviar correo'}</span>
                <span aria-hidden="true">→</span>
              </SafeExternalLink>
              <CopyEmailButton
                label={isEn ? 'Copy email' : 'Copiar correo'}
                copiedLabel={isEn ? 'Copied!' : '¡Copiado!'}
                className="min-h-[44px] rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-slate-800 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:border-slate-600"
              />
              <SafeExternalLink
                href={author.gmailComposeUrl}
                className="inline-flex min-h-[40px] items-center gap-1 text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-950 dark:text-slate-400 dark:decoration-slate-700 dark:hover:text-white"
              >
                <span>Gmail Web</span>
                <span aria-hidden="true">↗</span>
              </SafeExternalLink>
              <SafeExternalLink
                href={author.telegramUrl}
                className="inline-flex min-h-[40px] items-center gap-1 text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-950 dark:text-slate-300 dark:decoration-slate-700 dark:hover:text-white"
              >
                <span>Telegram ({author.telegramHandle})</span>
                <span aria-hidden="true">↗</span>
              </SafeExternalLink>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
}
