import { MotionConfig } from 'motion/react';
import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/hooks/useTheme';
import CV from '@/pages/CV';
import Home from '@/pages/Home';
import ProjectDetail from '@/pages/ProjectDetail';

function NotFound() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <section className="flex min-h-[75svh] items-center justify-center px-4 pt-24">
      <div className="text-center">
        <p className="mb-3 font-mono text-sm font-semibold tracking-[0.2em] text-blue-600 dark:text-blue-400">
          404
        </p>
        <h1 className="mb-4 text-3xl font-bold text-slate-950 sm:text-4xl dark:text-white">
          {isEn ? 'Page not found' : 'Página no encontrada'}
        </h1>
        <p className="mb-7 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {isEn
            ? "The page you're looking for doesn't exist or may have moved."
            : 'La página que buscas no existe o puede haberse movido.'}
        </p>
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          {isEn ? 'Back to home' : 'Volver al inicio'}
        </Link>
      </div>
    </section>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const { language } = useLanguage();

  return (
    <>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#f8fafc] font-sans text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {language === 'en' ? 'Skip to main content' : 'Saltar al contenido principal'}
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="contenido-principal" className="flex-grow">
          <Routes>
            <Route path="/" element={<Home theme={theme} />} />
            <Route path="/cv" element={<CV />} />
            <Route path="/proyecto/:id" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer theme={theme} />
      </div>
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
