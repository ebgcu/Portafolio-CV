# Portafolio & CV — Edgar Betancourt Galvez

Portafolio profesional y CV web de **Edgar Betancourt Galvez** (*Product Designer UI/UX & Frontend Developer*), construido con **React 19**, **TypeScript 7**, **Vite 8**, **React Router 7** (`HashRouter`), **Motion** y **Tailwind CSS v4**.

🌐 **Sitio en vivo:** [https://ebgcu.github.io/Portafolio-CV/](https://ebgcu.github.io/Portafolio-CV/)

## Estructura del proyecto

```text
├── .github/workflows/deploy.yml  # CI/CD automático hacia GitHub Pages
├── public/                       # Recursos estáticos (CV-Edgar-Betancourt-ES.pdf, CV-Edgar-Betancourt-EN.pdf, favicon.png, og-image.jpg, 404.html)
├── src/
│   ├── assets/
│   │   ├── encuentra/            # Capturas WebP de Encuentra.cu (PC, móvil, admin)
│   │   ├── images/               # Fotografía editorial y composición multi-dispositivo (WebP)
│   │   ├── logo/                 # Logotipos EBG Creative Designs (dark/light WebP)
│   │   ├── nova/                 # Capturas WebP de NOVA Store (PC, móvil, admin)
│   │   └── vigest/               # Capturas WebP de VIGEST (PC, móvil, servicios, flujo, modal, admin)
│   ├── components/
│   │   ├── layout/               # Navbar (efecto cristal, tema, selector ES/EN) y Footer
│   │   └── ui/                   # CopyEmailButton, FadeIn, MagneticButton, MetallicText,
│   │                             # ProjectCard, SafeExternalLink, SafeImage, TechSlider
│   ├── context/LanguageContext.tsx # Estado bilingüe ES/EN persistido en localStorage
│   ├── data/portfolio.ts         # Datos bilingües (Encuentra.cu, NOVA Store, VIGEST, Ticket & ENZONA, CV)
│   ├── hooks/                    # useTheme, useMediaQuery, usePageMeta
│   ├── pages/                    # Home, CV (lineal ATS + descarga PDF directa), ProjectDetail
│   ├── types/portfolio.ts        # Contratos estrictos de TypeScript
│   └── utils/security.ts         # Sanitización de URLs, mailto seguro y almacenamiento local
├── .oxlintrc.json                # Reglas de análisis estático y accesibilidad (oxlint)
├── index.html                    # Entrada HTML5, OpenGraph, Twitter Card y JSON-LD
└── vite.config.ts                # Configuración de Vite, base relativa y CSP de build
```

## Comandos principales

```bash
npm ci             # Instala dependencias reproducibles desde package-lock.json
npm run dev        # Servidor de desarrollo en http://localhost:3000
npm run lint       # Análisis estático con oxlint (--deny-warnings)
npm run typecheck  # Verificación estricta de TypeScript 7
npm run build      # Compila y genera ./dist listo para producción
npm run deploy     # Publica ./dist manualmente en la rama gh-pages
```
