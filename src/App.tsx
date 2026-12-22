import { MotionConfig } from 'motion/react';
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { LanguageProvider, useLanguage } from '@/context/LanguageContext';
import { useTheme } from '@/hooks/useTheme';
import CV from '@/pages/CV';
import Home from '@/pages/Home';
import ProjectDetail from '@/pages/ProjectDetail';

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
            <Route path="*" element={<Home theme={theme} />} />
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
