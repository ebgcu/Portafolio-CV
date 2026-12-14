import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import developerWorkspaceImg from '@/assets/images/developer_hoodie_workspace_1797228182637.jpg';
import { FadeIn } from '@/components/ui/FadeIn';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { MetallicText } from '@/components/ui/MetallicText';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { SafeExternalLink } from '@/components/ui/SafeExternalLink';
import { SafeImage } from '@/components/ui/SafeImage';
import { TechSlider } from '@/components/ui/TechSlider';
import { AUTHOR, PROJECTS } from '@/data/portfolio';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { ThemeMode } from '@/types/portfolio';

interface HomeProps {
  theme: ThemeMode;
}

export default function Home({ theme }: HomeProps) {
  const [isHoveringTech, setIsHoveringTech] = useState(false);
  const techListRef = useRef<HTMLUListElement>(null);
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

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
      <section className="relative flex min-h-[85svh] flex-col items-center justify-center overflow-hidden px-4 pt-32 pb-16 text-center sm:px-6 sm:pt-40 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#0f172a0b_1px,transparent_1px),linear-gradient(to_bottom,#0f172a0b_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,#ffffff0e_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0e_1px,transparent_1px)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[260px] w-[min(600px,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.06] blur-[100px] dark:bg-blue-500/10"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full max-w-3xl flex-col items-center space-y-7 text-center sm:space-y-8"
        >
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-slate-600 uppercase dark:text-slate-400">
            {AUTHOR.eyebrow}
          </p>

          <h1 className="w-full text-[clamp(2.25rem,8vw,5.25rem)] leading-[1.06] font-bold tracking-tighter text-balance">
            <MetallicText theme={theme}>{AUTHOR.shortName}</MetallicText>
          </h1>

          <figure className="mx-auto max-w-2xl pt-1 text-center">
            <div
              aria-hidden="true"
              className="mb-3 flex items-center justify-center gap-3"
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-slate-300 dark:to-slate-700" />
              <span className="font-serif text-3xl leading-none text-blue-600/85 select-none dark:text-blue-400/85">
                “
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-slate-300 dark:to-slate-700" />
            </div>

            <blockquote className="font-serif text-lg leading-[1.78] font-normal italic tracking-[0.01em] text-balance text-slate-700 sm:text-xl md:text-[1.35rem] dark:text-slate-200/95">
              {AUTHOR.heroLead}
            </blockquote>

            <div
              aria-hidden="true"
              className="mt-4 flex items-center justify-center"
            >
              <span className="h-px w-24 bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700" />
            </div>
          </figure>

          <div className="flex w-full flex-col items-center gap-8 pt-4">
            <MagneticButton
              href={AUTHOR.gmailComposeUrl}
              disabled={isHoveringTech}
            >
              Hablemos
            </MagneticButton>

            <ul
              ref={techListRef}
              aria-label="Tecnologías principales"
              className="mt-4 flex flex-wrap justify-center gap-6 opacity-75 transition-opacity duration-300 hover:opacity-100 sm:gap-8"
            >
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
                <span className="text-xs text-slate-500 transition-colors group-hover:text-slate-900 dark:group-hover:text-slate-200">
                  React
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
                <span className="text-xs text-slate-500 transition-colors group-hover:text-slate-900 dark:group-hover:text-slate-200">
                  Tailwind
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
                <span className="text-xs text-slate-500 transition-colors group-hover:text-slate-900 dark:group-hover:text-slate-200">
                  TypeScript
                </span>
              </li>

              <li className="group flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-slate-500 transition-colors duration-200 group-hover:fill-[#F24E1E] dark:fill-slate-400"
                  aria-hidden="true"
                >
                  <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.043 3.019 1.665 0 3.019-1.355 3.019-3.019v-3.019H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" />
                </svg>
                <span className="text-xs text-slate-500 transition-colors group-hover:text-slate-900 dark:group-hover:text-slate-200">
                  Figma
                </span>
              </li>

              <li className="group flex flex-col items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 fill-slate-500 transition-colors duration-200 group-hover:fill-slate-950 dark:fill-slate-400 dark:group-hover:fill-white"
                  aria-hidden="true"
                >
                  <path d="M11.5725 0c-.1763 0-.3098.0013-.3584.0067-.0516.0053-.2159.021-.3636.0328-3.4088.3073-6.1462 2.351-7.2838 5.4248C2.9993 8.0491 2.7278 10.1698 2.9285 12.3456c.3325 3.6042 2.2338 6.7304 5.2612 8.5696 3.4386 2.0897 7.5157 2.0879 10.9559-.0046 2.2338-1.3634 4.0061-3.3876 4.8791-5.8478.2179-.6147.3438-1.1999.4225-1.8814.0682-.5856.099-1.1858.0776-1.7859-.2135-5.9099-4.5468-11.093-10.4047-11.3911C11.8952.0031 11.7096 0 11.5725 0zm-.0772 1.2937c4.7627.2396 8.7373 3.8953 9.2066 8.6277.1177 1.1902.0485 2.2923-.2082 3.3791-.0845.3534-.1117.4581-.1648.6378-.3374 1.1444-.9338 2.1912-1.7213 3.0457-.2232.242-.3665.3906-.6004.6021-1.0164.921-2.2217 1.5956-3.5446 1.9783-.6047.1751-1.1887.2756-1.8247.3137-.1994.0119-.622.0141-.8321.0045-3.8047-.1744-7.0319-2.8773-7.7256-6.5603-.1297-.6889-.1807-1.3415-.1612-2.063.0312-1.1637.2529-2.2272.6622-3.2204.6878-1.6695 1.8542-3.0364 3.3623-3.9413.5874-.3528 1.2284-.6145 1.8994-.7756.5794-.1394 1.2185-.2074 1.8247-.2123.0578-.0005.1155-.0004.1732 0z" />
                  <path d="M15.2368 7.6753h-1.2897v6.1875h1.2897v-3.7697l3.0471 4.5752c.1208.1763.2086.2539.3041.2539.1197 0 .1938-.09.1938-.2267v-7.019c0-.1367-.0741-.2267-.1938-.2267h-.0941l-3.2571 4.8316V7.6753z" />
                </svg>
                <span className="text-xs text-slate-500 transition-colors group-hover:text-slate-900 dark:group-hover:text-slate-200">
                  Next.js
                </span>
              </li>
            </ul>
          </div>
        </motion.div>
      </section>

      <section id="proyectos" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <FadeIn>
          <div className="mb-10 text-left sm:mb-12">
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Proyectos Seleccionados
            </h2>
            <p className="text-base text-slate-600 sm:text-lg dark:text-slate-400">
              Una muestra de mi trabajo reciente.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <FadeIn
              key={project.id}
              delay={index * 0.14}
              className={project.featured ? 'md:col-span-2' : ''}
            >
              <ProjectCard project={project} featured={Boolean(project.featured)} />
            </FadeIn>
          ))}
        </div>
      </section>

      <section
        id="sobre-mi"
        className="mx-auto w-full max-w-6xl border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-24 dark:border-slate-800"
      >
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <FadeIn>
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-slate-950 sm:mb-8 sm:text-4xl dark:text-white">
                Sobre mí
              </h2>
              <div className="space-y-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
                {AUTHOR.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </FadeIn>
          </div>

          <div className="relative flex justify-center md:col-span-5 md:justify-end">
            <FadeIn delay={0.2}>
              <div className="relative aspect-[4/5] w-64 max-w-full overflow-hidden rounded-3xl border border-slate-200/90 bg-[#0b1120] shadow-[0_20px_50px_-15px_rgba(15,23,42,0.22)] sm:w-[280px] dark:border-slate-800 dark:shadow-none">
                <SafeImage
                  src={developerWorkspaceImg}
                  alt="Diseñador de producto y desarrollador trabajando con sudadera en oficina doméstica"
                  fallbackTitle={AUTHOR.shortName}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1120]/95 via-[#0b1120]/25 to-[#0b1120]/55"
                />
                <div className="relative z-10 flex h-full flex-col justify-between p-7">
                  <span className="font-mono text-xs font-medium text-blue-300">
                    {AUTHOR.location}
                  </span>
                  <div>
                    <p className="text-5xl font-bold tracking-tighter text-white">
                      {AUTHOR.brandMark}
                    </p>
                    <p className="mt-2 text-sm font-medium text-slate-200">
                      {AUTHOR.role}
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

      <TechSlider />

      <section
        aria-label="Propuesta de valor y cierre"
        className="mx-auto w-full max-w-4xl border-t border-slate-200/80 px-4 py-20 text-center sm:px-6 sm:py-28 dark:border-slate-800/80"
      >
        <FadeIn>
          <figure className="mx-auto max-w-3xl">
            <div
              aria-hidden="true"
              className="mb-5 flex items-center justify-center gap-3"
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-slate-300 dark:to-slate-700" />
              <span className="font-serif text-3xl leading-none text-blue-600/80 select-none dark:text-blue-400/80">
                “
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-slate-300 dark:to-slate-700" />
            </div>

            <blockquote className="font-serif text-xl leading-[1.7] font-normal italic text-balance text-slate-800 sm:text-2xl md:text-[1.65rem] dark:text-slate-100">
              {AUTHOR.closingQuote}
            </blockquote>

            <figcaption className="mt-7 space-y-5">
              <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                {AUTHOR.closingInvite}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold">
                <SafeExternalLink
                  href={AUTHOR.gmailComposeUrl}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-blue-600 underline decoration-blue-600/30 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-600 dark:text-blue-400 dark:decoration-blue-400/30 dark:hover:text-blue-300"
                >
                  <span>Escribir por Gmail</span>
                  <span aria-hidden="true">→</span>
                </SafeExternalLink>
                <span
                  aria-hidden="true"
                  className="text-slate-300 dark:text-slate-700"
                >
                  ·
                </span>
                <SafeExternalLink
                  href={AUTHOR.telegramUrl}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-950 dark:text-slate-300 dark:decoration-slate-700 dark:hover:text-white"
                >
                  <span>Mensaje directo en Telegram ({AUTHOR.telegramHandle})</span>
                  <span aria-hidden="true">→</span>
                </SafeExternalLink>
              </div>
            </figcaption>
          </figure>
        </FadeIn>
      </section>
    </>
  );
}
