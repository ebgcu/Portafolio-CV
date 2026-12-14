import encuentraAdminImg from '@/assets/encuentra/encuentra-admin.webp';
import encuentraPcImg from '@/assets/encuentra/encuentra-pc.webp';
import encuentraPhoneImg from '@/assets/encuentra/encuentra-phone.webp';
import encuentraDevicesImg from '@/assets/images/encuentra_cu_devices_1797224309135.webp';
import novaAdminImg from '@/assets/nova/nova-admin.webp';
import novaPcImg from '@/assets/nova/nova-pc.webp';
import novaPhoneImg from '@/assets/nova/nova-phone.webp';
import proyecto2Img from '@/assets/proyecto2.webp';
import type {
  ExperienceItem,
  PersonalProjectItem,
  ProjectItem,
  QuoteItem,
  SkillGroup,
  SocialLinkItem,
} from '@/types/portfolio';

export const AUTHOR = {
  brandMark: 'EB.',
  shortName: 'Edgar Betancourt',
  fullName: 'Edgar Betancourt Galvez',
  eyebrow: 'Product Designer (UI/UX) & Frontend Developer',
  role: 'Product Designer (UI/UX) & Frontend Developer',
  email: 'edbetgar@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=edbetgar%40gmail.com',
  telegramHandle: '@edg4rt',
  telegramUrl: 'https://t.me/edg4rt',
  location: 'Remoto (LATAM · UTC-5)',
  heroLead:
    'Diseño y construyo interfaces de producto con Figma, React, Vue y Tailwind. Uno la claridad del UI/UX con la implementación en código para crear experiencias accesibles, fluidas y listas para producción.',
  aboutParagraphs: [
    'Ingeniero Informático, Product Designer y Desarrollador Frontend con más de 5 años de experiencia creando productos digitales web y móviles. Mi enfoque combina la claridad del diseño UI/UX con la implementación técnica para resolver problemas reales de negocio.',
    'Participé en el diseño de interfaces y desarrollo frontend de plataformas nacionales de alto impacto como ENZONA y Ticket (XETID), en la administración de redes y portales web institucionales, y en proyectos independientes para los sectores de salud y comercio.',
    'Además de React, trabajo con Vue y Angular en prototipado y desarrollo frontend, así como con Next.js, Svelte, Astro o HTML/CSS/TypeScript vanilla con Vite para aplicaciones web y sitios estáticos, y Node.js con Express cuando se requiere backend.',
  ],
  cvStory:
    'Ingeniero Informático y Product Designer con más de 5 años de experiencia diseñando y construyendo productos digitales web y móviles centrados en el usuario. Especializado en diseño UI/UX, sistemas de diseño en Figma y desarrollo frontend con React, Vue, Angular, TypeScript y Tailwind CSS. Experiencia comprobada en plataformas nacionales de alto tráfico (ENZONA y Ticket), mantenimiento de portales institucionales y desarrollo integral de aplicaciones web en producción.',
  footerTagline:
    'Diseñando y construyendo experiencias digitales que la gente ama usar.',
  closingInvite:
    'Si tu equipo busca a alguien que piense el producto con el corazón del usuario y lo defienda en código hasta producción, conversemos.',
} as const;

export const CLOSING_QUOTES: readonly QuoteItem[] = [
  {
    quote:
      'Un producto es más que el producto: es un conjunto cohesivo e integrado de experiencias.',
    author: 'Don Norman',
    role: 'Padre del concepto UX',
  },
  {
    quote:
      'La simplicidad no consiste únicamente en la ausencia de desorden; se trata de aportar orden a la complejidad.',
    author: 'Jony Ive',
    role: 'Exdirector de diseño de Apple',
  },
  {
    quote:
      'A menudo, las personas no saben lo que quieren hasta que se lo muestras.',
    author: 'Steve Jobs',
    role: 'Cofundador de Apple',
  },
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'encuentra-cu',
    title: 'Encuentra.cu — Directorio de Empleos, Negocios y Servicios en Cuba',
    category: 'Producto Digital · UX & Cloudflare Workers',
    shortDescription:
      'Plataforma web tipo directorio y buscador unificado que centraliza ofertas de empleo, negocios locales y servicios profesionales en Cuba con perfiles verificados y búsqueda por cercanía.',
    coverImage: encuentraPcImg,
    detailHeroImage: encuentraDevicesImg,
    detailHeroAlt:
      'Composición multi-dispositivo de Encuentra.cu con monitor grande mostrando el panel de administración, laptop con la vista web principal y teléfono móvil con la vista responsive',
    imageAlt:
      'Vista web principal de Encuentra.cu con buscador unificado y directorio de empleos, negocios y servicios',
    previewScreens: {
      desktop: encuentraPcImg,
      mobile: encuentraPhoneImg,
      admin: encuentraAdminImg,
    },
    role: 'Product Designer & Frontend / Serverless Developer',
    timeline: 'En producción',
    tools: ['React', 'Tailwind CSS', 'Cloudflare Workers', 'UX Design'],
    liveUrl: 'https://encuentralo.ebgcu.workers.dev',
    featured: true,
    challenge:
      'En el día a día en Cuba, encontrar oportunidades laborales, contratar a un profesional confiable o descubrir negocios locales solía requerir búsquedas dispersas en grupos y redes sin filtros claros ni verificación. El reto era responder de forma inmediata a la pregunta central del usuario: "¿Qué necesitas resolver hoy?".',
    solution:
      'Diseñé una interfaz minimalista orientada a la acción inmediata, centrada en una barra de búsqueda unificada, navegación inferior ergonómica en móvil y un panel administrativo completo para moderar fichas, usuarios y reportes en tiempo real sobre Cloudflare Workers.',
    highlights: [
      {
        title: 'Búsqueda unificada',
        description:
          'Motor de búsqueda principal como punto de entrada único para consultar empleos, negocios y servicios sin distracciones.',
      },
      {
        title: 'Filtros de confianza y geolocalización',
        description:
          'Opciones destacadas de "Perfiles verificados" y "Cerca de ti" orientadas a la utilidad real y la seguridad del usuario.',
      },
      {
        title: 'Experiencia web PC y móvil adaptada',
        description:
          'Vista escritorio con directorio estructurado y vista móvil con barra de acceso rápido (Inicio, Buscar, Publicar, Favoritos y Perfil).',
      },
      {
        title: 'Panel de Administración centralizado',
        description:
          'Dashboard en tiempo real con métricas de usuarios, negocios, servicios, empleos, moderación de fichas verificadas y reportes en Cloudflare Workers.',
      },
    ],
    targetAudience: [
      'Demandantes de empleo en Cuba que buscan oportunidades laborales actualizadas.',
      'Personas que necesitan contratar un servicio profesional o local (fontaneros, técnicos y especialistas).',
      'Pequeños y medianos negocios que desean darse a conocer y captar clientes cercanos.',
      'Emprendedores independientes que ofrecen servicios y buscan una vitrina confiable.',
    ],
    gallery: [
      {
        src: encuentraPcImg,
        alt: 'Vista web de escritorio de Encuentra.cu mostrando el buscador y directorio principal',
        caption: 'Vista Web Escritorio — Buscador unificado, categorías y publicaciones verificadas',
        frame: 'desktop',
      },
      {
        src: encuentraPhoneImg,
        alt: 'Vista móvil de Encuentra.cu optimizada para teléfono con barra inferior de navegación',
        caption: 'Vista Móvil (Phone) — Diseño ergonómico con acceso rápido para publicar y buscar',
        frame: 'mobile',
      },
      {
        src: encuentraAdminImg,
        alt: 'Panel de Administración de Encuentra.cu con métricas generales y actividad reciente del directorio',
        caption: 'Panel de Administración — Métricas en tiempo real, verificación de fichas y moderación',
        frame: 'admin',
      },
    ],
    results: [
      'Diseño de experiencia centrado en la simplicidad y la resolución rápida de necesidades locales.',
      'Implementación técnica moderna, ligera y escalable sobre Cloudflare Workers.',
      'Adaptación directa al contexto cubano mediante verificación de perfiles, vista móvil dedicada y panel de moderación.',
    ],
    processImages: [],
  },
  {
    id: 'nova-store',
    title: 'NOVA Store — Tienda Online y Panel Administrativo',
    category: 'E-commerce · UI/UX & Full-Stack Frontend',
    shortDescription:
      'Plataforma unificada de comercio electrónico y gestión operativa para NOVA Store con carrito interactivo, control por roles, seguimiento de pedidos y exportación de reportes en PDF.',
    coverImage: novaPcImg,
    detailHeroImage: novaPcImg,
    detailHeroAlt:
      'Vista principal de NOVA Store en escritorio con carrusel promocional, filtros por categoría y catálogo interactivo',
    imageAlt:
      'Interfaz de NOVA Store mostrando la tienda online y el panel administrativo de gestión de pedidos',
    previewScreens: {
      desktop: novaPcImg,
      mobile: novaPhoneImg,
      admin: novaAdminImg,
    },
    role: 'Product Designer & Frontend Developer',
    timeline: 'En producción',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
    liveUrl: 'https://nova.ebgcu.workers.dev',
    challenge:
      'Los comercios en crecimiento suelen operar con catálogos separados de su gestión de órdenes, lo que genera errores de inventario, demoras al procesar envíos y falta de trazabilidad por proveedor.',
    solution:
      'Diseñé y desarrollé una plataforma unificada que integra la experiencia de compra (catálogo responsivo, carrito de compras y modo claro/oscuro) con un panel administrativo autenticado por roles, filtrado de pedidos por proveedor, emisión de factura/envío y exportación directa a PDF sobre Cloudflare Workers.',
    highlights: [
      {
        title: 'Experiencia unificada Tienda + Admin',
        description:
          'Escaparate comercial y consola administrativa integrados en una sola aplicación rápida y responsiva.',
      },
      {
        title: 'Autenticación y control por roles',
        description:
          'Acceso protegido con sesiones de usuario y permisos diferenciados para gestión administrativa.',
      },
      {
        title: 'Flujo operativo de pedidos y proveedores',
        description:
          'Procesamiento de órdenes, estados de factura y envío listos, y filtrado avanzado por proveedor.',
      },
      {
        title: 'Exportación de reportes a PDF',
        description:
          'Generación de documentos PDF con todos los pedidos o filtrados por proveedor directamente desde el panel.',
      },
    ],
    targetAudience: [
      'Compradores finales que buscan explorar productos y gestionar su carrito desde móvil o escritorio.',
      'Administradores de tienda encargados de validar, procesar y despachar pedidos.',
      'Equipos operativos que requieren reportes descargables por proveedor y control de facturación.',
    ],
    gallery: [
      {
        src: novaPcImg,
        alt: 'Vista web de escritorio de NOVA Store mostrando el carrusel destacado, filtros por categoría y catálogo de productos',
        caption: 'Vista Web Escritorio — Escaparate comercial, buscador y catálogo con descuentos en vivo',
        frame: 'desktop',
      },
      {
        src: novaPhoneImg,
        alt: 'Vista móvil de NOVA Store adaptada para teléfono con menú rápido, carrito y tarjetas optimizadas',
        caption: 'Vista Móvil (Phone) — Experiencia responsive para compra rápida desde teléfono',
        frame: 'mobile',
      },
      {
        src: novaAdminImg,
        alt: 'Panel de Administración de NOVA Store mostrando la gestión de pedidos, filtros por proveedor y exportación a PDF',
        caption: 'Panel de Administración — Gestión de pedidos, estados, proveedores y exportación a PDF',
        frame: 'admin',
      },
    ],
    results: [
      'Centralización completa del flujo de venta y administración operativa en un mismo entorno.',
      'Despliegue serverless ligero en Cloudflare Workers con respuesta inmediata.',
      'Interfaz adaptable con soporte de tema claro/oscuro y exportación directa a PDF.',
    ],
    processImages: [],
  },
  {
    id: 'proximo-proyecto',
    title: 'Próximo Proyecto',
    category: 'En desarrollo',
    shortDescription:
      'Caso de estudio en preparación enfocado en arquitectura de producto digital, visualización de datos y flujos asistidos.',
    coverImage: proyecto2Img,
    imageAlt: 'Vista previa conceptual del próximo proyecto de producto digital',
    role: 'Product Designer & Frontend Developer',
    timeline: 'En curso',
    tools: ['Figma', 'React', 'TypeScript', 'Tailwind CSS'],
    challenge:
      'Estructurar flujos complejos de toma de decisiones con mínima fricción visual y alta claridad operativa en pantallas móviles y escritorio.',
    solution:
      'Prototipado iterativo de componentes modulares con enfoque mobile-first, validación de accesibilidad y arquitectura frontend tipada.',
    results: [
      'Sistema de tokens y componentes base en fase de pruebas.',
      'Arquitectura estática optimizada para despliegues rápidos.',
    ],
    processImages: [proyecto2Img],
    isUpcoming: true,
  },
];

export const EXPERIENCE_HISTORY: readonly ExperienceItem[] = [
  {
    period: '2026 — Presente',
    role: 'Product Designer & Frontend Developer',
    organization: 'Freelance · Zeinnaturals, Labiofarm y proyectos independientes',
    current: true,
    highlights: [
      'Diseñé y desarrollé landing pages y aplicaciones web responsivas orientadas a captación de leads, catálogos comerciales y gestión de usuarios en los sectores de salud y comercio.',
      'Conceptualicé, diseñé y desplegué en producción productos web completos (Encuentra.cu y NOVA Store) sobre Cloudflare Workers con enfoque mobile-first.',
      'Estandaricé sistemas de componentes reutilizables entre Figma y código para acelerar iteraciones y mantener consistencia visual.',
    ],
    stack: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Cloudflare Workers'],
  },
  {
    period: '2025 — 2026',
    role: 'Especialista en Administración de Redes y Portales Web',
    organization: 'Emgef',
    highlights: [
      'Administré la infraestructura de red corporativa garantizando continuidad operativa y soporte técnico a los equipos internos.',
      'Ejecuté el mantenimiento continuo, actualización estructural y soporte de interfaz de los portales web institucionales.',
    ],
    stack: ['HTML/CSS', 'Administración de Redes', 'Mantenimiento Web'],
  },
  {
    period: '2024 — 2025',
    role: 'Especialista en Administración de Redes y Portales Web',
    organization: 'Salud Pública',
    highlights: [
      'Mantuve operativos y actualizados los portales web institucionales del sector salud, velando por su disponibilidad y correcta presentación de contenidos.',
      'Gestioné la red local y brindé soporte técnico directo para asegurar la continuidad de los servicios digitales internos.',
    ],
    stack: ['HTML/CSS', 'Administración de Redes', 'Portales Institucionales'],
  },
  {
    period: 'Dic 2020 — 2024',
    role: 'Diseñador de Interfaces (UI/UX) & Desarrollador Frontend',
    organization: 'XETID',
    highlights: [
      'Ticket (Web y propuesta APK): Lideré el equipo de diseño UI/UX dentro de un equipo multidisciplinario y programé componentes frontend en Vue junto con integraciones de API; la plataforma alcanzó miles de usuarios y recaudó cerca de 10 millones de CUP.',
      'ENZONA (Web y propuesta APK): Elaboré propuestas de diseño de interfaces para la plataforma nacional centralizada de pagos electrónicos y cuentas bancarias (+2–3 millones de usuarios).',
      'Diseñé flujos interactivos, prototipos en Figma y vistas centradas en usabilidad para servicios públicos de alto tráfico.',
    ],
    stack: ['Figma', 'Vue', 'HTML/CSS', 'Consumo de APIs', 'Prototipado UI'],
  },
];

export const PERSONAL_PROJECTS: readonly PersonalProjectItem[] = [
  {
    title: 'Encuentra.cu — Directorio de Empleos, Negocios y Servicios',
    url: 'https://encuentralo.ebgcu.workers.dev',
    stack: 'React · TypeScript · Tailwind CSS · Cloudflare Workers',
    description:
      'Plataforma web tipo directorio con buscador unificado, perfiles verificados, vistas adaptadas PC/móvil y panel administrativo en tiempo real en producción.',
  },
  {
    title: 'NOVA Store — Tienda Online y Panel Administrativo',
    url: 'https://nova.ebgcu.workers.dev',
    stack: 'React · TypeScript · Tailwind CSS · Cloudflare Workers',
    description:
      'E-commerce unificado con carrito interactivo, autenticación por roles, seguimiento de pedidos por proveedor y exportación de reportes en PDF.',
  },
  {
    title: 'VIGEST — Gestión de Transporte (Proyecto de Diseño)',
    stack: 'Figma · React',
    description:
      'Proyecto individual de diseño de flujos complejos de solicitud y despacho de flotas junto con prototipado de interfaz web.',
  },
];

export const EDUCATION = {
  period: 'Sep 2015 — Nov 2020',
  degree: 'Ingeniería Informática (Graduado)',
  institution: 'Universidad Central "Marta Abreu" de las Villas (UCLV)',
} as const;

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    category: 'Diseño UI/UX & Visual',
    level: 'Principal',
    items: [
      'Figma',
      'Adobe XD',
      'Design Systems',
      'Prototipado',
      'Wireframing',
      'Adobe Photoshop',
      'Illustrator',
    ],
  },
  {
    category: 'Frontend Core',
    level: 'Producción / Prototipado',
    items: [
      'React',
      'Vue',
      'Angular',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'HTML5 / CSS3',
    ],
  },
  {
    category: 'Despliegue & Web',
    level: 'Producción',
    items: ['Cloudflare Workers', 'APIs REST', 'Diseño Responsivo', 'Motion'],
  },
  {
    category: 'Tecnologías Complementarias',
    level: 'Base / Académico',
    items: ['Next.js', 'Svelte', 'Astro', 'Node.js', 'Express'],
  },
];

export const UX_RESEARCH: readonly string[] = [
  'Entrevistas con usuarios',
  'Testing de usabilidad',
  'Arquitectura de información',
  'Prototipado iterativo de flujos',
];

export const LANGUAGES: readonly string[] = [
  'Español (Nativo)',
  'Inglés (Comprensión lectora y comunicación escrita técnica fluida)',
];

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    platform: 'telegram',
    label: '@edg4rt',
    ariaLabel: 'Telegram @edg4rt',
    href: 'https://t.me/edg4rt',
  },
  {
    platform: 'gmail',
    label: 'edbetgar@gmail.com',
    ariaLabel: 'Gmail edbetgar@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=edbetgar%40gmail.com',
  },
];
