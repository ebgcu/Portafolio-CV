# Portafolio — Edgar Betancourt Galvez

Portafolio profesional de **Edgar Betancourt Galvez** (*Product Designer & Frontend Developer*), refactorizado sobre **React 19**, **TypeScript 7**, **Vite 8**, **React Router 7** (`HashRouter`), **Motion** y **Tailwind CSS v4**, optimizado para diseño responsive, seguridad en cliente y despliegue directo en **GitHub Pages**.

## Estructura del proyecto

```text
├── .github/workflows/deploy.yml  # CI/CD automático hacia GitHub Pages
├── public/                       # Recursos estáticos (favicon, 404.html)
├── src/
│   ├── assets/                   # Imágenes del portafolio (proyecto1.png, proyecto2.png)
│   ├── components/
│   │   ├── layout/               # Navbar (responsive + tema) y Footer
│   │   └── ui/                   # MetallicText, MagneticButton, ProjectCard, FadeIn, SafeExternalLink, SafeImage
│   ├── data/portfolio.ts         # Datos centralizados (proyectos, experiencia, CV, habilidades)
│   ├── hooks/                    # useTheme, useMediaQuery
│   ├── pages/                    # Home, CV, ProjectDetail
│   ├── types/portfolio.ts        # Contratos estrictos de TypeScript
│   └── utils/security.ts         # Validación de URLs y almacenamiento seguro
├── .oxlintrc.json                # Reglas de análisis estático y accesibilidad (oxlint)
├── index.html                    # Entrada HTML5 semántica y metadatos SEO
└── vite.config.ts                # Configuración de Vite, base relativa y CSP de build
```

## Comandos principales

```bash
npm install        # Instala dependencias
npm run dev        # Servidor de desarrollo en http://localhost:3000
npm run lint       # Análisis estático con oxlint
npm run typecheck  # Verificación estricta de TypeScript 7
npm run build      # Compila y genera ./dist listo para producción
npm run deploy     # Publica ./dist en la rama gh-pages
```
