import { Link } from 'react-router-dom';
import { useLanguage } from '@/context/LanguageContext';
import { usePageMeta } from '@/hooks/usePageMeta';

export default function NotFound() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  usePageMeta({
    title: isEn
      ? 'Page not found — Edgar Betancourt'
      : 'Página no encontrada — Edgar Betancourt',
    description: isEn
      ? 'The requested page does not exist in Edgar Betancourt’s portfolio.'
      : 'La página solicitada no existe en el portafolio de Edgar Betancourt.',
    locale: isEn ? 'en_US' : 'es_ES',
    robots: 'noindex, follow',
  });

  return (
    <section className="flex min-h-[75svh] items-center justify-center px-4 pt-24 pb-16">
      <div className="max-w-md text-center">
        <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
          404
        </p>
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {isEn ? 'Page not found' : 'Página no encontrada'}
        </h1>
        <p className="mb-8 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          {isEn
            ? 'The link may be outdated or the route does not exist. You can return home or view my CV.'
            : 'Puede que el enlace esté desactualizado o que la ruta no exista. Puedes volver al inicio o ver mi CV.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            {isEn ? 'Back to home' : 'Volver al inicio'}
          </Link>
          <Link
            to="/cv"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {isEn ? 'View CV' : 'Ver CV'}
          </Link>
        </div>
      </div>
    </section>
  );
}
