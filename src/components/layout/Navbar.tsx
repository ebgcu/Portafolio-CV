import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ebgLogoDark from '@/assets/logo/ebg-logo-dark.webp';
import ebgLogoLight from '@/assets/logo/ebg-logo-light.webp';
import { SafeExternalLink } from '@/components/ui/SafeExternalLink';
import { useLanguage } from '@/context/LanguageContext';
import { getPortfolioContent } from '@/data/portfolio';
import type { ThemeMode } from '@/types/portfolio';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage } = useLanguage();
  const isEn = language === 'en';
  const { author } = getPortfolioContent(language);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const isHome = location.pathname === '/';
  const isCV = location.pathname === '/cv';

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-[background-color,box-shadow,padding,backdrop-filter] duration-500 ease-out ${
        scrolled || mobileMenuOpen
          ? 'bg-[#f8fafc]/68 py-3.5 shadow-[0_10px_32px_-8px_rgba(15,23,42,0.12),inset_0_-1px_0_0_rgba(15,23,42,0.06)] backdrop-blur-xl backdrop-saturate-150 dark:bg-[#0b1120]/62 dark:shadow-[0_14px_36px_-8px_rgba(0,0,0,0.65),inset_0_-1px_0_0_rgba(255,255,255,0.07)]'
          : 'bg-transparent py-5 shadow-none backdrop-blur-none'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          aria-label={
            isEn
              ? `${author.shortName} — EBG Creative Designs, go home`
              : `${author.shortName} — EBG Creative Designs, ir al inicio`
          }
          className="inline-flex shrink-0 items-center transition-opacity hover:opacity-85"
        >
          <img
            src={theme === 'dark' ? ebgLogoDark : ebgLogoLight}
            alt="EBG Creative Designs"
            width={688}
            height={296}
            decoding="async"
            fetchPriority="high"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
          <nav
            aria-label={isEn ? 'Main navigation' : 'Navegación principal'}
            className="hidden items-center gap-6 text-sm font-medium md:flex"
          >
            <Link
              to="/"
              className={`transition-colors whitespace-nowrap shrink-0 ${
                isHome
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400'
              }`}
            >
              {isEn ? 'Home' : 'Inicio'}
            </Link>
            <Link
              to="/cv"
              className={`transition-colors whitespace-nowrap shrink-0 ${
                isCV
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400'
              }`}
            >
              {isEn ? 'Resume' : 'CV'}
            </Link>
            <SafeExternalLink
              href={author.mailtoUrl}
              className="text-slate-600 transition-colors hover:text-blue-600 whitespace-nowrap shrink-0 dark:text-slate-400 dark:hover:text-blue-400"
            >
              {isEn ? 'Contact' : 'Contacto'}
            </SafeExternalLink>
          </nav>

          <div className="flex items-center gap-1.5 border-slate-200/80 sm:gap-2 md:border-l md:pl-5 dark:border-slate-800">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={
                isEn ? 'Cambiar idioma a español' : 'Switch language to English'
              }
              className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-lg px-2.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-blue-400"
            >
              <span className={isEn ? 'text-slate-400 dark:text-slate-500' : 'text-blue-600 dark:text-blue-400'}>
                ES
              </span>
              <span className="mx-1 text-slate-300 dark:text-slate-600">/</span>
              <span className={isEn ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'}>
                EN
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? isEn
                    ? 'Switch to light mode'
                    : 'Cambiar a modo claro'
                  : isEn
                    ? 'Switch to dark mode'
                    : 'Cambiar a modo oscuro'
              }
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-blue-400"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Moon className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                mobileMenuOpen
                  ? isEn
                    ? 'Close menu'
                    : 'Cerrar menú'
                  : isEn
                    ? 'Open menu'
                    : 'Abrir menú'
              }
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 shadow-xs transition-colors hover:bg-slate-100 md:hidden dark:border-slate-800 dark:bg-transparent dark:text-slate-200 dark:shadow-none dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label={isEn ? 'Mobile navigation' : 'Navegación móvil'}
          className="mt-2 border-t border-slate-200/60 bg-[#f8fafc]/80 px-4 py-3 backdrop-blur-xl backdrop-saturate-150 md:hidden dark:border-white/10 dark:bg-[#0b1120]/75"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800/60"
              >
                {isEn ? 'Home' : 'Inicio'}
              </Link>
            </li>
            <li>
              <Link
                to="/cv"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800/60"
              >
                {isEn ? 'Resume' : 'CV'}
              </Link>
            </li>
            <li>
              <SafeExternalLink
                href={author.mailtoUrl}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-800 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800/60"
              >
                {isEn ? 'Contact' : 'Contacto'}
              </SafeExternalLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
