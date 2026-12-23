import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Suspense, lazy, useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useTheme } from '@/hooks/useTheme';
import CV from '@/pages/CV';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';
import ProjectDetail from '@/pages/ProjectDetail';

const SaasLandingDemo = lazy(() => import('@/pages/demos/SaasLandingDemo'));
const AnalyticsDashboardDemo = lazy(() => import('@/pages/demos/AnalyticsDashboardDemo'));
const BookingSystemDemo = lazy(() => import('@/pages/demos/BookingSystemDemo'));

function ScrollToTop() {
  const { pathname } = useLocation();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const { language } = useLanguage();
  const location = useLocation();
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  return (
    <>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#f8fafc] font-sans text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
        <a
          href="#contenido-principal"
          onClick={(event) => {
            event.preventDefault();
            const mainEl = document.getElementById('contenido-principal');
            if (mainEl) {
              mainEl.focus({ preventScroll: false });
              mainEl.scrollIntoView();
            }
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          {language === 'en' ? 'Skip to main content' : 'Saltar al contenido principal'}
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="contenido-principal" tabIndex={-1} className="flex-grow focus:outline-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <Suspense
                fallback={
                  <output
                    aria-live="polite"
                    className="flex min-h-[60svh] items-center justify-center font-mono text-xs text-slate-500 dark:text-slate-400"
                  >
                    {language === 'en' ? 'Loading demo...' : 'Cargando demo...'}
                  </output>
                }
              >
                <Routes location={location}>
                  <Route path="/" element={<Home theme={theme} />} />
                  <Route path="/cv" element={<CV />} />
                  <Route path="/proyecto/:id" element={<ProjectDetail />} />
                  <Route path="/demo/saas-landing" element={<SaasLandingDemo />} />
                  <Route path="/demo/analytics-dashboard" element={<AnalyticsDashboardDemo />} />
                  <Route path="/demo/booking-system" element={<BookingSystemDemo />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </motion.div>
          </AnimatePresence>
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
