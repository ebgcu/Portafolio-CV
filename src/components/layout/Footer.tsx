import { Link } from 'react-router-dom';
import ebgLogoDark from '@/assets/logo/ebg-logo-dark.webp';
import ebgLogoLight from '@/assets/logo/ebg-logo-light.webp';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { FadeIn } from '@/components/ui/FadeIn';
import { SafeExternalLink } from '@/components/ui/SafeExternalLink';
import { useLanguage } from '@/context/LanguageContext';
import { getPortfolioContent } from '@/data/portfolio';
import type { SocialLinkItem, ThemeMode } from '@/types/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  theme: ThemeMode;
}

function SocialBrandIcon({ platform }: { platform?: SocialLinkItem['platform'] }) {
  if (platform === 'telegram') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 fill-[#26A5E4]"
        aria-hidden="true"
      >
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
      </svg>
    );
  }

  if (platform === 'gmail') {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0"
        aria-hidden="true"
      >
        <path
          fill="#4285F4"
          d="M2.25 18.75V8.625l3.75 2.812v7.313H3.75A1.5 1.5 0 0 1 2.25 17.25v1.5z"
        />
        <path
          fill="#34A853"
          d="M18 18.75v-7.313l3.75-2.812V17.25a1.5 1.5 0 0 1-1.5 1.5H18z"
        />
        <path
          fill="#FBBC05"
          d="M18 11.437V6.375l2.143-1.607A1.125 1.125 0 0 1 21.75 5.668v2.957L18 11.437z"
        />
        <path
          fill="#EA4335"
          d="M6 11.437V6.375l6 4.5 6-4.5v5.062l-6 4.5-6-4.5z"
        />
        <path
          fill="#C5221F"
          d="M2.25 8.625V5.668a1.125 1.125 0 0 1 1.607-.9L6 6.375v5.062L2.25 8.625z"
        />
      </svg>
    );
  }

  return null;
}

export function Footer({ theme }: FooterProps) {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const { author, socialLinks } = getPortfolioContent(language);

  return (
    <footer className="w-full border-t border-slate-200/90 bg-slate-100/80 pt-14 pb-8 transition-colors duration-300 dark:border-slate-800 dark:bg-[#0f172a]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <div className="mb-12 grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-12">
            <div className="space-y-3.5">
              <Link
                to="/"
                aria-label={
                  isEn
                    ? `${author.shortName} — EBG Creative Designs, go home`
                    : `${author.shortName} — EBG Creative Designs, ir al inicio`
                }
                className="inline-flex items-center transition-opacity hover:opacity-85"
              >
                <img
                  src={theme === 'dark' ? ebgLogoDark : ebgLogoLight}
                  alt="EBG Creative Designs"
                  width={688}
                  height={296}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-auto object-contain sm:h-11"
                />
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
                {author.footerTagline}
              </p>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold text-slate-950 dark:text-white">
                {isEn ? 'Navigation' : 'Navegación'}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/"
                    className="inline-flex min-h-[36px] items-center text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    {isEn ? 'Home' : 'Inicio'}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cv"
                    className="inline-flex min-h-[36px] items-center text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    {isEn ? 'View Resume' : 'Ver CV'}
                  </Link>
                </li>
                <li>
                  <SafeExternalLink
                    href={author.mailtoUrl}
                    className="inline-flex min-h-[36px] items-center text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  >
                    {isEn ? 'Contact' : 'Contacto'}
                  </SafeExternalLink>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold text-slate-950 dark:text-white">
                {isEn ? 'Direct contact' : 'Contacto directo'}
              </h4>
              <ul className="space-y-2.5 text-sm">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <SafeExternalLink
                      href={link.href}
                      aria-label={link.ariaLabel ?? link.label}
                      className="inline-flex min-h-[36px] items-center gap-2.5 text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                    >
                      <SocialBrandIcon platform={link.platform} />
                      <span>{link.label}</span>
                      {link.href.startsWith('https://') && (
                        <span aria-hidden="true">↗</span>
                      )}
                    </SafeExternalLink>
                  </li>
                ))}
                <li>
                  <CopyEmailButton
                    label={isEn ? 'Copy email' : 'Copiar correo'}
                    copiedLabel={isEn ? 'Copied' : 'Copiado'}
                    className="min-h-[36px] text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                  />
                </li>
              </ul>
            </div>
          </div>
        </FadeIn>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-7 text-xs text-slate-500 sm:flex-row sm:text-sm dark:border-slate-800 dark:text-slate-400">
          <p className="tabular-nums">
            © {CURRENT_YEAR} {author.fullName}.{' '}
            {isEn ? 'All rights reserved.' : 'Todos los derechos reservados.'}
          </p>
          <p>React · TypeScript · Tailwind CSS · GitHub Pages</p>
        </div>
      </div>
    </footer>
  );
}
