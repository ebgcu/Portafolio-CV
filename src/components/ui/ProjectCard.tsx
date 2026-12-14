import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '@/components/ui/SafeImage';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import type { ProjectItem } from '@/types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const hasFinePointer = useMediaQuery('(pointer: fine)');
  const tiltEnabled = hasFinePointer && !prefersReducedMotion;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabled) {
      return;
    }
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    const intensity = featured ? 0.02 : 0.04;

    setRotate({
      x: Math.max(-7, Math.min(7, -y * intensity)),
      y: Math.max(-7, Math.min(7, x * intensity)),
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
                scale: rotate.x !== 0 || rotate.y !== 0 ? 1.012 : 1,
              }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 150, damping: 24, mass: 0.8 }}
        style={tiltEnabled ? { transformStyle: 'preserve-3d' } : undefined}
        className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_24px_-6px_rgba(15,23,42,0.07)] transition-[border-color,box-shadow] duration-500 ease-out hover:border-blue-300/90 hover:shadow-[0_20px_40px_-14px_rgba(37,99,235,0.14)] dark:border-slate-800 dark:bg-[#111827] dark:shadow-none dark:hover:border-slate-600 dark:hover:shadow-2xl ${
          featured ? 'md:grid md:grid-cols-12' : ''
        }`}
      >
        <div
          className={`w-full overflow-hidden bg-slate-950 ${
            featured
              ? 'min-h-[260px] sm:min-h-[320px] md:col-span-7 md:h-full'
              : 'h-56 bg-slate-100 sm:h-64 dark:bg-slate-800'
          }`}
          style={tiltEnabled ? { transform: 'translateZ(24px)' } : undefined}
        >
          {project.previewScreens ? (
            <div className="grid h-full grid-cols-12 gap-2.5 bg-[#060911] p-3 sm:gap-3 sm:p-4">
              <div className="col-span-8 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b1120]">
                <SafeImage
                  src={project.previewScreens.desktop}
                  alt={`${project.title} — vista web escritorio`}
                  fallbackTitle={project.title}
                  loading={featured ? 'eager' : 'lazy'}
                  fetchPriority={featured ? 'high' : 'auto'}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="col-span-4 flex flex-col gap-2.5 sm:gap-3">
                <div className="flex-1 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b1120]">
                  <SafeImage
                    src={project.previewScreens.mobile}
                    alt={`${project.title} — vista móvil`}
                    fallbackTitle={project.title}
                    loading={featured ? 'eager' : 'lazy'}
                    fetchPriority={featured ? 'high' : 'auto'}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="h-24 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b1120] sm:h-28">
                  <SafeImage
                    src={project.previewScreens.admin}
                    alt={`${project.title} — panel de administración`}
                    fallbackTitle={project.title}
                    loading={featured ? 'eager' : 'lazy'}
                    className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          ) : (
            <SafeImage
              src={project.coverImage}
              alt={project.imageAlt}
              fallbackTitle={project.title}
              loading={featured ? 'eager' : 'lazy'}
              fetchPriority={featured ? 'high' : 'auto'}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
        </div>

        <div
          className={`flex flex-grow flex-col p-6 sm:p-8 ${
            featured ? 'md:col-span-5 md:justify-between' : ''
          }`}
          style={tiltEnabled ? { transform: 'translateZ(32px)' } : undefined}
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
              <span>Ver caso de estudio</span>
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
