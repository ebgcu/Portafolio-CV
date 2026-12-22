import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '@/components/ui/SafeImage';
import { useLanguage } from '@/context/LanguageContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const hasFinePointer = useMediaQuery('(pointer: fine)');
  const tiltEnabled = hasFinePointer && !prefersReducedMotion;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    const intensity = featured ? 0.015 : 0.025;

    setRotate({
      x: Math.max(-5, Math.min(5, -y * intensity)),
      y: Math.max(-5, Math.min(5, x * intensity)),
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <Link
      to={`/proyecto/${encodeURIComponent(project.id)}`}
      className="block h-full [perspective:1000px]"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={
          tiltEnabled
            ? {
                rotateX: rotate.x,
                rotateY: rotate.y,
                scale: rotate.x !== 0 || rotate.y !== 0 ? 1.008 : 1,
              }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 200, damping: 26, mass: 0.6 }}
        style={tiltEnabled ? { transformStyle: 'preserve-3d' } : undefined}
        className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_24px_-6px_rgba(15,23,42,0.07)] transition-[border-color,box-shadow] duration-300 ease-out hover:border-blue-300/90 hover:shadow-[0_18px_36px_-14px_rgba(37,99,235,0.14)] dark:border-slate-800 dark:bg-[#111827] dark:shadow-none dark:hover:border-slate-600 dark:hover:shadow-2xl ${
          featured ? 'md:grid md:grid-cols-12' : ''
        }`}
      >
        <div
          className={`w-full overflow-hidden bg-slate-950 ${
            featured
              ? 'min-h-[260px] sm:min-h-[320px] md:col-span-7 md:h-full'
              : 'h-56 bg-slate-950 sm:h-64'
          }`}
        >
          {project.previewScreens ? (
            <div className="grid h-full grid-cols-12 gap-2.5 bg-[#060911] p-3 sm:gap-3 sm:p-4">
              <div className="col-span-8 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b1120]">
                <SafeImage
                  src={project.previewScreens.desktop}
                  alt={`${project.title} — ${isEn ? 'desktop web view' : 'vista web escritorio'}`}
                  fallbackTitle={project.title}
                  loading={featured ? 'eager' : 'lazy'}
                  fetchPriority={featured ? 'high' : 'auto'}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="col-span-4 flex flex-col gap-2.5 sm:gap-3">
                <div className="flex-1 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b1120]">
                  <SafeImage
                    src={project.previewScreens.mobile}
                    alt={`${project.title} — ${isEn ? 'mobile view' : 'vista móvil'}`}
                    fallbackTitle={project.title}
                    loading={featured ? 'eager' : 'lazy'}
                    fetchPriority={featured ? 'high' : 'auto'}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="h-24 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b1120] sm:h-28">
                  <SafeImage
                    src={project.previewScreens.admin}
                    alt={`${project.title} — ${isEn ? 'admin panel' : 'panel de administración'}`}
                    fallbackTitle={project.title}
                    loading={featured ? 'eager' : 'lazy'}
                    className="h-full w-full object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          ) : project.visualCard ? (
            <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#0f172a] via-[#0b1120] to-[#0c1a3a] p-6 text-left sm:p-7">
              <div>
                <p className="mb-2 font-mono text-[11px] font-medium tracking-widest text-blue-400 uppercase">
                  {project.visualCard.badge}
                </p>
                <p className="text-lg font-bold tracking-tight text-white sm:text-xl">
                  {project.visualCard.headline}
                </p>
              </div>
              <div className="mt-4 space-y-2.5">
                {project.visualCard.items.map((entry) => (
                  <div
                    key={entry.name}
                    className="rounded-xl border border-slate-700/70 bg-slate-900/70 px-3.5 py-2.5"
                  >
                    <p className="text-xs font-semibold text-white sm:text-sm">
                      {entry.name}
                    </p>
                    <p className="font-mono text-[11px] text-slate-300">
                      {entry.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <SafeImage
              src={project.coverImage}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              loading={featured ? 'eager' : 'lazy'}
              fetchPriority={featured ? 'high' : 'auto'}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          )}
        </div>

        <div
          className={`flex flex-grow flex-col p-6 sm:p-8 ${
            featured ? 'md:col-span-5 md:justify-between' : ''
          }`}
        >
          <div>
            <p className="mb-2 font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
              {project.category} · {project.timeline}
            </p>
            <h3
              className={`mb-3 font-bold tracking-tight text-slate-900 dark:text-slate-100 ${
                featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
              }`}
            >
              {project.title}
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              {project.shortDescription}
            </p>
          </div>

          <div className="mt-auto space-y-4">
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {project.tools.join(' · ')}
            </p>
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
              <span>{isEn ? 'Read case study' : 'Ver caso de estudio'}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1.5"
              >
                →
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
