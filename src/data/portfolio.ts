import encuentraAdminImg from '@/assets/encuentra/encuentra-admin.webp';
import encuentraEmpleosImg from '@/assets/encuentra/encuentra-empleos.webp';
import encuentraPcLightImg from '@/assets/encuentra/encuentra-pc-light.webp';
import encuentraPcImg from '@/assets/encuentra/encuentra-pc.webp';
import encuentraPhoneImg from '@/assets/encuentra/encuentra-phone.webp';
import novaAdminProductsImg from '@/assets/nova/nova-admin-products.webp';
import novaAdminImg from '@/assets/nova/nova-admin.webp';
import novaDetailImg from '@/assets/nova/nova-detail.webp';
import novaGuiaImg from '@/assets/nova/nova-guia.webp';
import novaPcDarkImg from '@/assets/nova/nova-pc-dark.webp';
import novaPcImg from '@/assets/nova/nova-pc.webp';
import novaPhoneImg from '@/assets/nova/nova-phone.webp';
import type {
  ExperienceItem,
  Language,
  PersonalProjectItem,
  ProjectItem,
  ServiceItem,
  SkillGroup,
  SocialLinkItem,
} from '@/types/portfolio';
import { buildSafeMailtoUri } from '@/utils/security';

const CONTACT_EMAIL = 'edbetgar@gmail.com';
const CONTACT_MAILTO_ES = buildSafeMailtoUri({
  recipient: CONTACT_EMAIL,
  subject: 'Contacto desde el portafolio',
});
const CONTACT_MAILTO_EN = buildSafeMailtoUri({
  recipient: CONTACT_EMAIL,
  subject: 'Inquiry from portfolio',
});

export const STATIC_CV_PDF_PATH = './CV-Edgar-Betancourt.pdf';
export const STATIC_CV_PDF_FILENAME = 'CV-Edgar-Betancourt.pdf';

export interface PortfolioContent {
  readonly author: {
    readonly shortName: string;
    readonly fullName: string;
    readonly eyebrow: string;
    readonly role: string;
    readonly email: string;
    readonly mailtoUrl: string;
    readonly gmailComposeUrl: string;
    readonly telegramHandle: string;
    readonly telegramUrl: string;
    readonly location: string;
    readonly heroLead: string;
    readonly aboutParagraphs: readonly string[];
    readonly cvStory: string;
    readonly footerTagline: string;
    readonly closingEyebrow: string;
    readonly closingTitle: string;
    readonly closingBody: string;
    readonly closingBullets: readonly string[];
  };
  readonly projects: readonly ProjectItem[];
  readonly services: readonly ServiceItem[];
  readonly experience: readonly ExperienceItem[];
  readonly personalProjects: readonly PersonalProjectItem[];
  readonly education: {
    readonly period: string;
    readonly degree: string;
    readonly institution: string;
  };
  readonly skillGroups: readonly SkillGroup[];
  readonly uxResearch: readonly string[];
  readonly languages: readonly string[];
  readonly socialLinks: readonly SocialLinkItem[];
}

const ES_CONTENT: PortfolioContent = {
  author: {
    shortName: 'Edgar Betancourt',
    fullName: 'Edgar Betancourt Galvez',
    eyebrow: 'Product Designer (UI/UX) & Frontend Developer',
    role: 'Product Designer (UI/UX) & Frontend Developer',
    email: CONTACT_EMAIL,
    mailtoUrl: CONTACT_MAILTO_ES,
    gmailComposeUrl:
      'https://mail.google.com/mail/?view=cm&fs=1&to=edbetgar%40gmail.com',
    telegramHandle: '@edg4rt',
    telegramUrl: 'https://t.me/edg4rt',
    location: 'Remoto (LATAM · UTC-5)',
    heroLead:
      'Diseño interfaces intuitivas y desarrollo productos web listos para producción.',
    aboutParagraphs: [
      'Ingeniero Informático, Product Designer y Desarrollador Frontend con más de 5 años de experiencia creando productos digitales web y móviles. Uno investigación de flujos, diseño de interfaces y código de producción para reducir fricción entre diseño e ingeniería.',
      'Más allá del diseño visual, disfruto construir productos completos de extremo a extremo: desde la arquitectura de información y el prototipado interactivo hasta el despliegue real en la web, cuidando rendimiento, accesibilidad y claridad en cada pantalla.',
      'Mi stack diario de producción es Figma, React, Vue, TypeScript, Tailwind CSS y Cloudflare Workers. Como base complementaria y académica también trabajo con Angular, Next.js, Svelte, Astro, Node.js y Express.',
    ],
    cvStory:
      'Ingeniero Informático y Product Designer con más de 5 años de experiencia diseñando y construyendo productos digitales web y móviles centrados en el usuario. Especializado en diseño UI/UX, sistemas de diseño en Figma y desarrollo frontend con React, Vue, TypeScript y Tailwind CSS. Experiencia comprobada en plataformas nacionales de alto tráfico (Ticket y ENZONA), mantenimiento de portales institucionales y desarrollo integral de aplicaciones web en Cloudflare Workers.',
    footerTagline:
      'Diseño UI/UX y desarrollo frontend para productos web y móviles en producción.',
    closingEyebrow: 'Disponibilidad · Remoto LATAM (UTC-5)',
    closingTitle:
      '¿Necesitas un perfil que diseñe el producto y lo entregue en código?',
    closingBody:
      'Trabajo mejor con startups, comercios y equipos que buscan acortar la brecha entre Figma y producción sin perder rigor visual ni velocidad de ejecución.',
    closingBullets: [
      'Rediseño de flujos críticos y sistemas de diseño listos para escalar',
      'Implementación frontend tipada en React, Vue, TypeScript y Tailwind CSS',
      'Despliegue ligero en Cloudflare Workers con foco mobile-first',
    ],
  },
  projects: [
    {
      id: 'encuentra-cu',
      title: 'Encuentra.cu — Directorio de Empleos, Negocios y Servicios',
      category: 'Producto Digital · UX & Cloudflare Workers',
      shortDescription:
        'Buscador unificado y directorio local en producción para Cuba que centraliza empleos, negocios y servicios verificados por provincia y municipio, integrado con NOVA.cu, temas claro/oscuro y consola de moderación en tiempo real.',
      coverImage: encuentraPcImg,
      detailHeroImage: encuentraPcImg,
      detailHeroAlt:
        'Vista web de escritorio de Encuentra.cu con ilustración editorial, buscador unificado y navegación por Empleos, Negocios y Servicios',
      imageAlt:
        'Vista principal de Encuentra.cu con buscador unificado y directorio de empleos, negocios y servicios',
      previewScreens: {
        desktop: encuentraPcImg,
        mobile: encuentraPhoneImg,
        admin: encuentraAdminImg,
      },
      role: 'Product Designer & Frontend / Serverless Developer',
      timeline: 'En producción',
      tools: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
      liveUrl: 'https://encuentralo.ebgcu.workers.dev',
      featured: true,
      status: 'live',
      challenge:
        'Encontrar un empleo, un técnico confiable o un negocio cercano en Cuba dependía de búsquedas dispersas en grupos sin filtros ni verificación. El reto era resolver "¿qué necesitas encontrar hoy?" en segundos, incluso en conexiones móviles limitadas.',
      solution:
        'Diseñé un directorio dual (oscuro y claro) centrado en una búsqueda unificada con sugerencias rápidas, filtros por provincia/municipio, búsqueda avanzada, perfil de usuario con favoritos y publicaciones propias, integración directa con la tienda asociada NOVA.cu y un panel de administración con 7 módulos.',
      userFlow: [
        {
          step: '01 · Búsqueda directa por zona',
          detail: 'Buscador unificado con sugerencias instantáneas, búsqueda avanzada y selector de provincia/municipio.',
        },
        {
          step: '02 · Exploración verificada',
          detail: 'Vistas dedicadas de Empleos, Negocios y Servicios con salario/experiencia, estado de verificación y filtros.',
        },
        {
          step: '03 · Publicación y favoritos',
          detail: 'Acceso desde la barra móvil para publicar anuncios, guardar favoritos y administrar fichas desde el perfil.',
        },
        {
          step: '04 · Moderación centralizada',
          detail: 'Panel Admin con 7 secciones (Dashboard, Negocios, Servicios, Empleos, Reportes, Usuarios y Configuración).',
        },
      ],
      designDecisions: [
        {
          discarded: 'Tres portales separados (Empleos, Negocios, Servicios) antes de buscar',
          chosen: 'Barra de búsqueda única con filtros combinables por categoría y municipio',
          rationale:
            'Quien entra llega con una intención concreta ("electricista", "dependiente", "cafetería"). Unificar la entrada evita elegir la pestaña equivocada.',
        },
        {
          discarded: 'Menú hamburguesa oculto para publicar o navegar en teléfono',
          chosen: 'Barra inferior fija de 5 accesos (Inicio, Empleos, Negocios, Servicios, Publicar)',
          rationale:
            'Facilita el uso con una mano en móvil y mantiene visible el botón principal de publicación en todo momento.',
        },
      ],
      metrics: [
        { value: '7 módulos', label: 'Consola Admin de moderación' },
        { value: '2 temas', label: 'Modo oscuro y claro nativo' },
        { value: '3 áreas', label: 'Empleos, negocios y servicios' },
        { value: 'Edge', label: 'Despliegue en Cloudflare Workers' },
      ],
      highlights: [
        {
          title: 'Búsqueda unificada y avanzada',
          description:
            'Punto de entrada único con sugerencias rápidas, filtros por provincia/municipio y navegación limpia entre Empleos, Negocios y Servicios.',
        },
        {
          title: 'Confianza y ecosistema conectado',
          description:
            'Indicadores de perfil verificado, reseñas por estrellas y enlace directo con la tienda asociada NOVA.cu.',
        },
        {
          title: 'Experiencia de usuario completa',
          description:
            'Cuenta personal con favoritos, gestión de publicaciones propias, configuración de ahorro de datos y soporte claro/oscuro.',
        },
        {
          title: 'Panel administrativo de 7 módulos',
          description:
            'KPIs en tiempo real, porcentaje de verificación, actividad reciente y moderación de reportes desde el Dashboard.',
        },
      ],
      targetAudience: [
        'Candidatos que buscan ofertas de empleo claras con salario, modalidad y verificación.',
        'Personas que necesitan negocios o servicios técnicos confiables en su municipio.',
        'Emprendedores y comercios locales que desean publicar y ganar visibilidad verificada.',
      ],
      gallery: [
        {
          src: encuentraPcImg,
          alt: 'Vista web de escritorio en modo oscuro de Encuentra.cu con ilustración editorial y buscador unificado',
          caption: 'Vista Web Escritorio (Modo oscuro) — Buscador unificado, sugerencias rápidas y acceso a NOVA.cu',
          frame: 'desktop',
        },
        {
          src: encuentraPhoneImg,
          alt: 'Vista móvil de Encuentra.cu optimizada para teléfono con barra inferior de 5 accesos',
          caption: 'Vista Móvil — Ergonomía a una mano con barra inferior fija (Inicio, Empleos, Negocios, Servicios, Publicar)',
          frame: 'mobile',
        },
        {
          src: encuentraAdminImg,
          alt: 'Panel de Administración de Encuentra.cu con KPIs en vivo, porcentaje de verificación y actividad reciente',
          caption: 'Panel Administrativo — Dashboard con KPIs en vivo, porcentaje de verificación y moderación',
          frame: 'admin',
        },
        {
          src: encuentraPcLightImg,
          alt: 'Vista web de escritorio en modo claro de Encuentra.cu mostrando consistencia visual en ambos temas',
          caption: 'Modo Claro — Adaptación completa de contraste, ilustración y jerarquía tipográfica',
          frame: 'wide',
        },
        {
          src: encuentraEmpleosImg,
          alt: 'Listado de empleos en Encuentra.cu con filtros, badges de verificado y salarios en CUP y USD',
          caption: 'Directorio de Empleos — Tarjetas escaneables con rango salarial, modalidad, verificación y guardado rápido',
          frame: 'wide',
        },
      ],
      results: [
        'Sustituyó la búsqueda dispersa en grupos por un directorio indexable con filtro por provincia y municipio.',
        'Integró descubrimiento público, gestión de perfil personal y moderación administrativa en un solo ecosistema.',
        'Carga ligera sobre Cloudflare Workers con soporte nativo para ahorro de datos y modo claro/oscuro.',
      ],
      processImages: [],
    },
    {
      id: 'nova-store',
      status: 'live',
      title: 'NOVA Store — Tienda Online y Panel Operativo',
      category: 'E-commerce · UI/UX & Full-Stack Frontend',
      shortDescription:
        'Marketplace de energía solar, transporte eléctrico y hogar con catálogo filtrable, reserva sin pago por adelantado, guía de compra, modo claro/oscuro y panel admin de 10 módulos con control de proveedores y liquidaciones.',
      coverImage: novaPcImg,
      detailHeroImage: novaPcImg,
      detailHeroAlt:
        'Vista principal de NOVA Store en escritorio con carrusel promocional, pestañas de categoría y catálogo filtrable',
      imageAlt:
        'Interfaz de NOVA Store mostrando la tienda online y el panel administrativo',
      previewScreens: {
        desktop: novaPcImg,
        mobile: novaPhoneImg,
        admin: novaAdminImg,
      },
      role: 'Product Designer & Frontend Developer',
      timeline: 'En producción',
      tools: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
      liveUrl: 'https://nova.ebgcu.workers.dev',
      challenge:
        'Los comercios locales que venden equipos de alto valor suelen perder pedidos y trazabilidad al coordinar catálogo, stock y proveedores por mensajes sueltos, generando errores de despacho y poca confianza en compradores.',
      solution:
        'Unifiqué escaparate editorial, flujo de reserva transparente (sin cobro adelantado) y consola administrativa completa de 10 módulos con soporte claro/oscuro, roles, métricas de comisiones, gestión de proveedores, cierres mensuales y exportación PDF/CSV.',
      userFlow: [
        {
          step: '01 · Catálogo y detalle',
          detail: 'Carrusel administrable, pestañas por categoría (Accesorios, Electrodomésticos, Energía, Transporte), filtros y ordenamiento.',
        },
        {
          step: '02 · Reserva sin pago previo',
          detail: 'Guía de Compra de 4 pasos que explica la reserva, llamada de confirmación y validación mediante ID de factura.',
        },
        {
          step: '03 · Seguimiento de órdenes',
          detail: 'Panel Admin con estados (Nuevo, Procesado, En espera, Entregado, Cancelado), filtro por proveedor y exportación PDF/CSV.',
        },
        {
          step: '04 · Cierre mensual y comisiones',
          detail: 'Control de proveedores autónomos o internos con cuota mensual, comisión por venta entregada y liquidación.',
        },
      ],
      designDecisions: [
        {
          discarded: 'Aplicaciones separadas para tienda pública y backoffice',
          chosen: 'SPA unificada con rutas protegidas por rol y diseño consistente en ambos temas',
          rationale:
            'Reutiliza tokens visuales, navegación y estado de catálogo, reduciendo mantenimiento y errores de sincronización.',
        },
        {
          discarded: 'Checkout tradicional que exigía tarjeta o pago en línea desde el inicio',
          chosen: 'Reserva online sin pago por adelantado respaldada por Guía de Compra visible',
          rationale:
            'Se adapta al contexto real de compra en Cuba, reduciendo fricción y abandono en productos de ticket alto.',
        },
      ],
      metrics: [
        { value: '10 módulos', label: 'Panel Admin completo' },
        { value: 'Multi-prov.', label: 'Control de proveedores y comisiones' },
        { value: 'PDF / CSV', label: 'Exportación y facturas de cierre' },
        { value: '2 temas', label: 'Modo claro y oscuro nativo' },
      ],
      highlights: [
        {
          title: 'Escaparate editorial dual-theme',
          description:
            'Catálogo limpio con carrusel administrable, búsqueda, filtros avanzados, indicador de disponibilidad y modo claro/oscuro.',
        },
        {
          title: 'Flujo de reserva transparente',
          description:
            'Ficha de producto con reglas de envío, alerta de disponibilidad y Guía de Compra en 4 pasos sin pagos adelantados.',
        },
        {
          title: 'Consola operativa de 10 módulos',
          description:
            'Dashboard, Pedidos, Métricas, Productos, Categorías, Carrusel, Proveedores, Usuarios y Roles, Notificaciones y Mantenimiento.',
        },
        {
          title: 'Control multi-proveedor y cierres',
          description:
            'Gestión de proveedores internos/autónomos, cálculo de comisiones en USD por mes de entrega y exportación de reportes.',
        },
      ],
      targetAudience: [
        'Compradores que buscan energía solar, movilidad eléctrica y artículos del hogar con reserva clara.',
        'Proveedores locales que necesitan trazabilidad de sus productos y liquidaciones mensuales.',
        'Administradores que controlan pedidos, estados, catálogo, carrusel y métricas en un solo lugar.',
      ],
      gallery: [
        {
          src: novaPcImg,
          alt: 'Vista web de escritorio en modo claro de NOVA Store con carrusel hero y catálogo de 26 productos',
          caption: 'Vista Web Escritorio (Modo claro) — Carrusel administrable, pestañas limpias y catálogo con filtros',
          frame: 'desktop',
        },
        {
          src: novaPhoneImg,
          alt: 'Vista móvil de NOVA Store con barra de navegación inferior para Tienda, Carrito y Acceder',
          caption: 'Vista Móvil — Navegación inferior ergonómica y cuadrícula táctil optimizada',
          frame: 'mobile',
        },
        {
          src: novaAdminImg,
          alt: 'Panel General de Administración de NOVA Store con KPIs de pedidos, comisiones y barra lateral de 10 módulos',
          caption: 'Panel Administrativo — Resumen de comisiones en USD, flujo de pedidos y 10 módulos de gestión',
          frame: 'admin',
        },
        {
          src: novaAdminProductsImg,
          alt: 'Tabla de gestión de productos de NOVA Store con miniaturas, proveedor, envío, precio en USD y visibilidad',
          caption: 'Gestión de Catálogo — Control de productos, precios USD, proveedor, visibilidad y valoraciones',
          frame: 'admin',
        },
        {
          src: novaPcDarkImg,
          alt: 'Vista web de escritorio en modo oscuro de NOVA Store mostrando consistencia en tema oscuro',
          caption: 'Modo Oscuro — Contraste y jerarquía preservados en toda la experiencia comercial',
          frame: 'wide',
        },
        {
          src: novaDetailImg,
          alt: 'Ficha de detalle de producto en NOVA Store con precio, modalidad de envío y reserva sin pago previo',
          caption: 'Ficha de Producto — Cobertura de entrega, reserva sin pago adelantado y alerta de stock',
          frame: 'wide',
        },
        {
          src: novaGuiaImg,
          alt: 'Guía de Compra en 4 pasos de NOVA Store explicando el proceso de reserva y confirmación',
          caption: 'Guía de Compra — Onboarding transparente en 4 pasos para generar confianza en la reserva',
          frame: 'wide',
        },
      ],
      results: [
        'Unificó escaparate comercial, guía de compra y backoffice multi-proveedor en una sola aplicación serverless.',
        'Permitió gestionar catálogo, estados de pedidos y liquidaciones mensuales con exportación directa a PDF y CSV.',
        'Integrada directamente con Encuentra.cu como tienda asociada del ecosistema.',
      ],
      processImages: [],
    },
    {
      id: 'vigest',
      status: 'upcoming',
      title: 'VIGEST — Gestión de Transporte',
      category: 'Diseño UI/UX & Frontend · Próximamente',
      shortDescription:
        'Proyecto individual de gestión y despacho de transporte. El contenido completo, las pantallas y el caso de estudio se añadirán próximamente.',
      imageAlt:
        'Tarjeta de presentación del próximo caso de estudio VIGEST — Gestión de Transporte',
      visualCard: {
        badge: 'Próximamente · Caso en preparación',
        headline: 'VIGEST — Gestión y Despacho de Transporte',
        items: [
          {
            name: 'Alcance previsto',
            scope: 'Flujos de solicitud, asignación y seguimiento de flota',
          },
          {
            name: 'Estado',
            scope: 'Documentación visual y capturas en preparación',
          },
        ],
      },
      role: 'Product Designer & Frontend Developer',
      timeline: 'Próximamente',
      tools: ['Figma', 'React'],
      challenge:
        'El detalle del problema operativo, el contexto y los requerimientos clave de VIGEST se documentarán próximamente en este espacio.',
      solution:
        'Esta ficha está reservada para el caso de estudio completo de VIGEST: arquitectura de flujos, decisiones de interfaz y capturas reales.',
      highlights: [
        {
          title: 'Caso de estudio en preparación',
          description:
            'Próximamente se incorporará la descripción detallada, los flujos de usuario y las vistas finales del proyecto.',
        },
      ],
      results: [],
      processImages: [],
    },
  ],
  services: [
    {
      number: '01',
      title: 'Diseño de Productos UI/UX',
      audience: 'Para equipos de producto y startups',
      description:
        'Transformo flujos complejos en interfaces claras, accesibles y listas para escalar mediante wireframes, prototipos y sistemas de diseño en Figma.',
      deliverables: [
        'Arquitectura de información y flujos críticos',
        'Prototipos interactivos en Figma',
        'Sistemas de componentes y tokens visuales',
      ],
    },
    {
      number: '02',
      title: 'Desarrollo Frontend Web',
      audience: 'Para empresas que necesitan sumar velocidad',
      description:
        'Implemento interfaces rápidas, responsivas y mantenibles con React, Vue, TypeScript y Tailwind CSS, cuidando accesibilidad y rendimiento real.',
      deliverables: [
        'Código tipado y modular en React o Vue',
        'Temas claro/oscuro y diseño mobile-first',
        'Consumo de APIs y despliegue en Cloudflare',
      ],
    },
    {
      number: '03',
      title: 'Producto Integral (Diseño + Código)',
      audience: 'Para negocios y fundadores',
      description:
        'Acompaño tu idea de principio a fin: desde la definición visual hasta la aplicación en producción con panel administrativo, sin fricción entre áreas.',
      deliverables: [
        'Conceptualización UX + diseño de interfaz',
        'Implementación completa lista para producción',
        'Entrega optimizada y documentación clara',
      ],
    },
  ],
  experience: [
    {
      period: '2026 — Presente',
      role: 'Product Designer & Frontend Developer',
      organization: 'Freelance · Zeinnaturals, Labiofarm y proyectos independientes',
      current: true,
      highlights: [
        'Diseñé y desarrollé landing pages y aplicaciones web responsivas orientadas a captación de leads, catálogos comerciales y gestión de usuarios en salud y comercio.',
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
        'Administré la infraestructura de red corporativa garantizando continuidad operativa y soporte técnico a equipos internos.',
        'Ejecuté el mantenimiento continuo, actualización estructural y soporte de interfaz de los portales web institucionales.',
      ],
      stack: ['HTML/CSS', 'Administración de Redes', 'Mantenimiento Web'],
    },
    {
      period: '2024 — 2025',
      role: 'Especialista en Administración de Redes y Portales Web',
      organization: 'Salud Pública',
      highlights: [
        'Mantuve operativos y actualizados los portales web institucionales del sector salud, velando por disponibilidad y correcta presentación de contenidos.',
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
  ],
  personalProjects: [
    {
      title: 'Encuentra.cu — Directorio de Empleos, Negocios y Servicios',
      url: 'https://encuentralo.ebgcu.workers.dev',
      stack: 'Figma · React · TypeScript · Tailwind CSS · Cloudflare Workers',
      description:
        'Plataforma web tipo directorio con buscador unificado, perfiles verificados, vistas adaptadas PC/móvil y panel administrativo en tiempo real en producción.',
    },
    {
      title: 'NOVA Store — Tienda Online y Panel Administrativo',
      url: 'https://nova.ebgcu.workers.dev',
      stack: 'Figma · React · TypeScript · Tailwind CSS · Cloudflare Workers',
      description:
        'E-commerce unificado con carrito interactivo, autenticación por roles, seguimiento de pedidos por proveedor y exportación de reportes en PDF.',
    },
    {
      title: 'VIGEST — Gestión de Transporte (Proyecto de Diseño)',
      stack: 'Figma · React',
      description:
        'Proyecto individual de diseño de flujos complejos de solicitud y despacho de flotas junto con prototipado de interfaz web.',
    },
  ],
  education: {
    period: 'Sep 2015 — Nov 2020',
    degree: 'Ingeniería Informática (Graduado)',
    institution: 'Universidad Central "Marta Abreu" de las Villas (UCLV)',
  },
  skillGroups: [
    {
      category: 'Diseño UI/UX & Visual',
      level: 'Principal',
      items: [
        'Figma',
        'Design Systems',
        'Prototipado',
        'Wireframing',
        'Adobe Photoshop',
        'Illustrator',
      ],
    },
    {
      category: 'Frontend Core',
      level: 'Producción',
      items: [
        'React',
        'Vue',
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
      items: ['Angular', 'Next.js', 'Svelte', 'Astro', 'Node.js', 'Express', 'Adobe XD'],
    },
  ],
  uxResearch: [
    'Entrevistas con usuarios',
    'Testing de usabilidad',
    'Arquitectura de información',
    'Prototipado iterativo de flujos',
  ],
  languages: [
    'Español (Nativo)',
    'Inglés (Comprensión lectora y comunicación escrita técnica fluida)',
  ],
  socialLinks: [
    {
      platform: 'telegram',
      label: '@edg4rt',
      ariaLabel: 'Telegram @edg4rt',
      href: 'https://t.me/edg4rt',
    },
    {
      platform: 'gmail',
      label: CONTACT_EMAIL,
      ariaLabel: `Enviar correo a ${CONTACT_EMAIL}`,
      href: CONTACT_MAILTO_ES,
    },
  ],
};

const EN_CONTENT: PortfolioContent = {
  author: {
    shortName: 'Edgar Betancourt',
    fullName: 'Edgar Betancourt Galvez',
    eyebrow: 'Product Designer (UI/UX) & Frontend Developer',
    role: 'Product Designer (UI/UX) & Frontend Developer',
    email: CONTACT_EMAIL,
    mailtoUrl: CONTACT_MAILTO_EN,
    gmailComposeUrl:
      'https://mail.google.com/mail/?view=cm&fs=1&to=edbetgar%40gmail.com',
    telegramHandle: '@edg4rt',
    telegramUrl: 'https://t.me/edg4rt',
    location: 'Remote (LATAM · UTC-5)',
    heroLead:
      'I design intuitive interfaces and ship production-ready web products.',
    aboutParagraphs: [
      'Computer Engineer, Product Designer, and Frontend Developer with 5+ years of experience building web and mobile digital products. I bridge flow research, interface craft, and production code to remove friction between design and engineering.',
      'Beyond visual craft, I enjoy building complete end-to-end products: from information architecture and interactive prototyping to live web deployment, focusing on speed, accessibility, and clarity across every screen.',
      'My daily production stack is Figma, React, Vue, TypeScript, Tailwind CSS, and Cloudflare Workers. I also hold foundational and academic experience with Angular, Next.js, Svelte, Astro, Node.js, and Express.',
    ],
    cvStory:
      'Computer Engineer and Product Designer with 5+ years of experience designing and shipping user-centered web and mobile products. Specialized in UI/UX design, Figma design systems, and frontend engineering with React, Vue, TypeScript, and Tailwind CSS. Proven track record across high-traffic national platforms (Ticket and ENZONA), institutional web maintenance, and serverless web apps on Cloudflare Workers.',
    footerTagline:
      'UI/UX design and frontend engineering for production web and mobile products.',
    closingEyebrow: 'Availability · Remote LATAM (UTC-5)',
    closingTitle:
      'Need someone who can design the product and ship it in code?',
    closingBody:
      'I work best with startups, commerce teams, and founders who want to close the gap between Figma and production without sacrificing visual craft or delivery speed.',
    closingBullets: [
      'Critical flow redesigns and scalable component systems in Figma',
      'Typed frontend implementation in React, Vue, TypeScript, and Tailwind CSS',
      'Lightweight Cloudflare Workers deployments built mobile-first',
    ],
  },
  projects: [
    {
      id: 'encuentra-cu',
      title: 'Encuentra.cu — Jobs, Businesses & Services Directory',
      category: 'Digital Product · UX & Cloudflare Workers',
      shortDescription:
        'Live unified search and local directory for Cuba centralizing jobs, businesses, and verified services by province and municipality, integrated with NOVA.cu, dark/light themes, and a real-time moderation console.',
      coverImage: encuentraPcImg,
      detailHeroImage: encuentraPcImg,
      detailHeroAlt:
        'Desktop web view of Encuentra.cu with custom illustration, unified search bar, and Jobs, Businesses & Services navigation',
      imageAlt:
        'Desktop view of Encuentra.cu showing unified search and directory for jobs, businesses, and services',
      previewScreens: {
        desktop: encuentraPcImg,
        mobile: encuentraPhoneImg,
        admin: encuentraAdminImg,
      },
      role: 'Product Designer & Frontend / Serverless Developer',
      timeline: 'In production',
      tools: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
      liveUrl: 'https://encuentralo.ebgcu.workers.dev',
      featured: true,
      status: 'live',
      challenge:
        'Finding a job, a reliable technician, or a nearby business in Cuba meant scrolling through scattered social groups with no filters or verification. The challenge was answering "what do you need to find today?" in seconds, even on constrained mobile networks.',
      solution:
        'I designed a dual-theme (dark & light) directory anchored by unified search with quick suggestions, province/municipality filters, advanced search, user profiles with favorites and listings, direct integration with partner store NOVA.cu, and a 7-module admin panel.',
      userFlow: [
        {
          step: '01 · Direct local search',
          detail: 'Unified search with instant suggestions, advanced search, and province/municipality selector.',
        },
        {
          step: '02 · Verified browsing',
          detail: 'Dedicated Jobs, Businesses, and Services views with pay/experience details, verification badges, and filters.',
        },
        {
          step: '03 · Publish & save',
          detail: 'One-tap mobile bottom bar access to publish listings, save favorites, and manage posts from the profile.',
        },
        {
          step: '04 · Centralized moderation',
          detail: 'Admin console with 7 modules (Dashboard, Businesses, Services, Jobs, Reports, Users, and Settings).',
        },
      ],
      designDecisions: [
        {
          discarded: 'Three separate portals (Jobs, Businesses, Services) prior to searching',
          chosen: 'Single global search bar with combinable category and municipality filters',
          rationale:
            'Users arrive with an intent ("electrician", "clerk", "cafe"). Unifying entry prevents wrong-tab friction.',
        },
        {
          discarded: 'Hidden hamburger drawer for publishing or switching categories on mobile',
          chosen: 'Fixed 5-item bottom bar (Home, Jobs, Businesses, Services, Publish)',
          rationale:
            'Supports one-handed mobile browsing and keeps the primary publish CTA always within reach.',
        },
      ],
      metrics: [
        { value: '7 modules', label: 'Moderation Admin console' },
        { value: '2 themes', label: 'Native dark & light modes' },
        { value: '3 areas', label: 'Jobs, businesses & services' },
        { value: 'Edge', label: 'Deployed on Cloudflare Workers' },
      ],
      highlights: [
        {
          title: 'Unified & advanced search',
          description:
            'Single entry point with quick suggestions, province/municipality filters, and clean navigation across Jobs, Businesses, and Services.',
        },
        {
          title: 'Trust & connected ecosystem',
          description:
            'Verified-profile indicators, star ratings, and direct linking to partner storefront NOVA.cu.',
        },
        {
          title: 'Complete user account UX',
          description:
            'Personal profile with favorites, listing management, data-saver preferences, and dark/light modes.',
        },
        {
          title: '7-module admin dashboard',
          description:
            'Real-time KPIs, verification percentage, recent activity feed, and report moderation from one console.',
        },
      ],
      targetAudience: [
        'Job seekers looking for structured offers with clear pay, work mode, and verification.',
        'People needing trustworthy local businesses or home-service technicians in their area.',
        'Small businesses and freelancers seeking verified local visibility.',
      ],
      gallery: [
        {
          src: encuentraPcImg,
          alt: 'Desktop dark mode view of Encuentra.cu with editorial illustration and unified search',
          caption: 'Desktop Web (Dark Mode) — Unified search, quick suggestions, and NOVA.cu partner link',
          frame: 'desktop',
        },
        {
          src: encuentraPhoneImg,
          alt: 'Mobile web view of Encuentra.cu with fixed 5-action bottom tab bar',
          caption: 'Mobile View — One-handed ergonomics with fixed bottom bar (Home, Jobs, Businesses, Services, Publish)',
          frame: 'mobile',
        },
        {
          src: encuentraAdminImg,
          alt: 'Encuentra.cu admin panel showing live KPIs, verification rate, and recent directory activity',
          caption: 'Admin Panel — Live KPIs, verification rate gauge, and moderation feed',
          frame: 'admin',
        },
        {
          src: encuentraPcLightImg,
          alt: 'Desktop light mode view of Encuentra.cu showcasing full dual-theme visual consistency',
          caption: 'Light Mode — Full contrast, illustration, and typographic hierarchy adaptation',
          frame: 'wide',
        },
        {
          src: encuentraEmpleosImg,
          alt: 'Encuentra.cu Jobs directory listing with filters, verified badges, and CUP/USD salaries',
          caption: 'Jobs Directory — Scannable cards with salary range, work mode, verification, and quick save',
          frame: 'wide',
        },
      ],
      results: [
        'Replaced scattered social-group searches with an indexable directory filtered by province and municipality.',
        'Unified public discovery, personal profile management, and admin moderation in one ecosystem.',
        'Fast Cloudflare Workers footprint with built-in data-saver preferences and dual-theme UI.',
      ],
      processImages: [],
    },
    {
      id: 'nova-store',
      status: 'live',
      title: 'NOVA Store — Online Store & Operations Panel',
      category: 'E-commerce · UI/UX & Full-Stack Frontend',
      shortDescription:
        'Solar energy, electric mobility, and home marketplace featuring filterable catalog, no-prepayment reservations, buying guide, dark/light themes, and a 10-module admin console with supplier tracking and settlements.',
      coverImage: novaPcImg,
      detailHeroImage: novaPcImg,
      detailHeroAlt:
        'Desktop view of NOVA Store featuring promotional hero carousel, category tabs, and filterable product catalog',
      imageAlt:
        'NOVA Store interface displaying the online storefront and admin dashboard',
      previewScreens: {
        desktop: novaPcImg,
        mobile: novaPhoneImg,
        admin: novaAdminImg,
      },
      role: 'Product Designer & Frontend Developer',
      timeline: 'In production',
      tools: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
      liveUrl: 'https://nova.ebgcu.workers.dev',
      challenge:
        'Local merchants selling higher-ticket items often lose orders and traceability by managing catalogs, stock, and suppliers through scattered chats, causing fulfillment errors and low buyer confidence.',
      solution:
        'I combined an editorial storefront, a transparent reservation flow (no upfront payment), and a 10-module admin console with light/dark modes, role-based access, commission metrics, supplier settlements, monthly closing, and PDF/CSV exports.',
      userFlow: [
        {
          step: '01 · Browse & product detail',
          detail: 'Managed hero carousel, category tabs (Accessories, Appliances, Energy, Transport), filters, and sorting.',
        },
        {
          step: '02 · No-prepayment reservation',
          detail: '4-step Buying Guide explaining online reservation, phone confirmation, and invoice-ID verification.',
        },
        {
          step: '03 · Order lifecycle tracking',
          detail: 'Admin console with order statuses, supplier filters, instant sync, and PDF/CSV exports.',
        },
        {
          step: '04 · Monthly closing & commissions',
          detail: 'Tracks autonomous or internal suppliers with monthly fees, delivered-sales commission, and settlement.',
        },
      ],
      designDecisions: [
        {
          discarded: 'Separate apps for public storefront and backoffice',
          chosen: 'Unified SPA with role-gated admin routes and cohesive dual-theme styling',
          rationale:
            'Shares visual tokens, navigation, and catalog state — reducing maintenance and sync errors.',
        },
        {
          discarded: 'Traditional checkout requiring upfront online card payment',
          chosen: 'Pay-on-delivery reservation paired with an explicit 4-step Buying Guide',
          rationale:
            'Matches real local purchasing behavior in Cuba and lowers abandonment on high-ticket goods.',
        },
      ],
      metrics: [
        { value: '10 modules', label: 'Complete Admin console' },
        { value: 'Multi-supp.', label: 'Supplier tracking & commissions' },
        { value: 'PDF / CSV', label: 'Exports & closing invoices' },
        { value: '2 themes', label: 'Native light & dark modes' },
      ],
      highlights: [
        {
          title: 'Dual-theme editorial storefront',
          description:
            'Clean catalog with admin-managed carousel, search, filters, stock urgency badges, and light/dark modes.',
        },
        {
          title: 'Transparent reservation flow',
          description:
            'Product detail page covering delivery scope, no-prepayment policy, and a clear 4-step Buying Guide.',
        },
        {
          title: '10-module operations console',
          description:
            'Dashboard, Orders, Metrics, Products, Categories, Carousel, Suppliers, Users & Roles, Notifications, and Maintenance.',
        },
        {
          title: 'Multi-supplier closing & commissions',
          description:
            'Handles internal and autonomous suppliers, USD commission accounting per delivery month, and report exports.',
        },
      ],
      targetAudience: [
        'Shoppers looking for solar energy, electric mobility, and home appliances with clear reservation steps.',
        'Local suppliers needing product traceability and monthly commission settlements.',
        'Store admins managing orders, catalog, banners, roles, and metrics in one place.',
      ],
      gallery: [
        {
          src: novaPcImg,
          alt: 'Desktop light mode view of NOVA Store with hero carousel and 26-product catalog',
          caption: 'Desktop Web (Light Mode) — Managed carousel, clean category tabs, and filterable catalog',
          frame: 'desktop',
        },
        {
          src: novaPhoneImg,
          alt: 'Mobile view of NOVA Store with bottom navigation bar for Store, Cart, and Account',
          caption: 'Mobile View — Ergonomic bottom navigation and touch-friendly product grid',
          frame: 'mobile',
        },
        {
          src: novaAdminImg,
          alt: 'NOVA Store Admin Dashboard with order KPIs, commission summary, and 10-module sidebar',
          caption: 'Admin Panel — USD commission tracking, order-flow gauge, and 10 operational modules',
          frame: 'admin',
        },
        {
          src: novaAdminProductsImg,
          alt: 'NOVA Store catalog management table showing thumbnails, supplier, delivery, USD price, and visibility',
          caption: 'Catalog Management — Products, USD pricing, supplier assignment, visibility, and ratings',
          frame: 'admin',
        },
        {
          src: novaPcDarkImg,
          alt: 'Desktop dark mode view of NOVA Store showing cohesive dark-theme contrast',
          caption: 'Dark Mode — Consistent contrast and hierarchy across the storefront',
          frame: 'wide',
        },
        {
          src: novaDetailImg,
          alt: 'Product detail view in NOVA Store with price, delivery rules, and no-prepayment reservation',
          caption: 'Product Detail — Delivery coverage, no-prepayment reservation, and live stock indicator',
          frame: 'wide',
        },
        {
          src: novaGuiaImg,
          alt: '4-step Buying Guide page on NOVA Store explaining reservation and confirmation',
          caption: 'Buying Guide — Transparent 4-step onboarding to build trust before reserving',
          frame: 'wide',
        },
      ],
      results: [
        'Unified commercial storefront, buying guide, and multi-supplier backoffice in one serverless app.',
        'Streamlined catalog management, order statuses, and monthly supplier settlements with PDF/CSV exports.',
        'Directly linked inside Encuentra.cu as the ecosystem’s partner store.',
      ],
      processImages: [],
    },
    {
      id: 'vigest',
      status: 'upcoming',
      title: 'VIGEST — Fleet & Transport Management',
      category: 'UI/UX Design & Frontend · Coming Soon',
      shortDescription:
        'Individual project for transport management and dispatch. Full content, screens, and case study details will be added soon.',
      imageAlt:
        'Placeholder showcase card for the upcoming VIGEST case study',
      visualCard: {
        badge: 'Coming Soon · Case in progress',
        headline: 'VIGEST — Fleet & Dispatch Management',
        items: [
          {
            name: 'Planned scope',
            scope: 'Request, assignment, and fleet tracking workflows',
          },
          {
            name: 'Status',
            scope: 'Visual documentation and screens coming soon',
          },
        ],
      },
      role: 'Product Designer & Frontend Developer',
      timeline: 'Coming soon',
      tools: ['Figma', 'React'],
      challenge:
        'The operational problem, context, and key requirements for VIGEST will be documented here soon.',
      solution:
        'This page is reserved for the full VIGEST case study: workflow architecture, UI decisions, and live screens.',
      highlights: [
        {
          title: 'Case study in progress',
          description:
            'Detailed copy, user flows, and final screenshots will be added shortly.',
        },
      ],
      results: [],
      processImages: [],
    },
  ],
  services: [
    {
      number: '01',
      title: 'UI/UX Product Design',
      audience: 'For product teams & startups',
      description:
        'I turn complex workflows into clear, accessible, scalable interfaces through wireframes, interactive prototypes, and Figma design systems.',
      deliverables: [
        'Information architecture & critical user flows',
        'Interactive prototypes in Figma',
        'Component systems & design tokens',
      ],
    },
    {
      number: '02',
      title: 'Frontend Web Engineering',
      audience: 'For teams scaling delivery speed',
      description:
        'I build fast, responsive, maintainable web interfaces using React, Vue, TypeScript, and Tailwind CSS with real accessibility and speed.',
      deliverables: [
        'Typed, modular React or Vue codebases',
        'Light/dark themes & mobile-first layouts',
        'API integration & Cloudflare deployments',
      ],
    },
    {
      number: '03',
      title: 'End-to-End Product Build',
      audience: 'For businesses & founders',
      description:
        'I take products from concept to production: visual direction, user interface, admin console, and live deployment with zero handoff friction.',
      deliverables: [
        'UX structure & interface design',
        'Production-ready frontend delivery',
        'Optimized build & clear handoff docs',
      ],
    },
  ],
  experience: [
    {
      period: '2026 — Present',
      role: 'Product Designer & Frontend Developer',
      organization: 'Freelance · Zeinnaturals, Labiofarm & independent clients',
      current: true,
      highlights: [
        'Designed and built responsive landing pages and web apps focused on lead capture, commercial catalogs, and user management in health and commerce.',
        'Conceptualized, designed, and deployed end-to-end products (Encuentra.cu and NOVA Store) on Cloudflare Workers with a mobile-first focus.',
        'Standardized reusable component systems between Figma and code to speed up iteration and keep visual consistency.',
      ],
      stack: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Cloudflare Workers'],
    },
    {
      period: '2025 — 2026',
      role: 'Network & Web Portal Administrator',
      organization: 'Emgef',
      highlights: [
        'Administered corporate network infrastructure ensuring uptime and direct technical support for internal teams.',
        'Handled ongoing maintenance, structural updates, and UI support for institutional web portals.',
      ],
      stack: ['HTML/CSS', 'Network Administration', 'Web Maintenance'],
    },
    {
      period: '2024 — 2025',
      role: 'Network & Web Portal Administrator',
      organization: 'Public Health Sector',
      highlights: [
        'Maintained and updated institutional health-sector web portals, ensuring availability and clear content presentation.',
        'Managed local network infrastructure and direct IT support for internal digital services.',
      ],
      stack: ['HTML/CSS', 'Network Administration', 'Institutional Portals'],
    },
    {
      period: 'Dec 2020 — 2024',
      role: 'UI/UX Designer & Frontend Developer',
      organization: 'XETID',
      highlights: [
        'Ticket (Web & APK proposal): Led UI/UX design within a multidisciplinary team and built Vue frontend components with API integrations; reached thousands of users and nearly 10M CUP processed.',
        'ENZONA (Web & APK proposal): Created UI design proposals for the national centralized electronic payments and banking platform (2–3M+ users).',
        'Designed interactive flows, Figma prototypes, and usability-focused screens for high-traffic public services.',
      ],
      stack: ['Figma', 'Vue', 'HTML/CSS', 'API Integration', 'UI Prototyping'],
    },
  ],
  personalProjects: [
    {
      title: 'Encuentra.cu — Jobs, Businesses & Services Directory',
      url: 'https://encuentralo.ebgcu.workers.dev',
      stack: 'Figma · React · TypeScript · Tailwind CSS · Cloudflare Workers',
      description:
        'Live directory platform featuring unified search, verified profiles, dedicated desktop/mobile UX, and real-time moderation admin.',
    },
    {
      title: 'NOVA Store — Online Store & Operations Panel',
      url: 'https://nova.ebgcu.workers.dev',
      stack: 'Figma · React · TypeScript · Tailwind CSS · Cloudflare Workers',
      description:
        'Unified e-commerce platform with interactive cart, role-based auth, supplier order tracking, and direct PDF report exports.',
    },
    {
      title: 'VIGEST — Fleet & Transport Management (Design Concept)',
      stack: 'Figma · React',
      description:
        'Individual design project covering complex transport request and dispatch workflows with a web UI prototype.',
    },
  ],
  education: {
    period: 'Sep 2015 — Nov 2020',
    degree: 'B.Sc. in Computer Engineering',
    institution: 'Universidad Central "Marta Abreu" de las Villas (UCLV)',
  },
  skillGroups: [
    {
      category: 'UI/UX & Visual Design',
      level: 'Core',
      items: [
        'Figma',
        'Design Systems',
        'Prototyping',
        'Wireframing',
        'Adobe Photoshop',
        'Illustrator',
      ],
    },
    {
      category: 'Frontend Core',
      level: 'Production',
      items: [
        'React',
        'Vue',
        'TypeScript',
        'Tailwind CSS',
        'Vite',
        'HTML5 / CSS3',
      ],
    },
    {
      category: 'Deployment & Web',
      level: 'Production',
      items: ['Cloudflare Workers', 'REST APIs', 'Responsive Design', 'Motion'],
    },
    {
      category: 'Complementary Stack',
      level: 'Foundational / Academic',
      items: ['Angular', 'Next.js', 'Svelte', 'Astro', 'Node.js', 'Express', 'Adobe XD'],
    },
  ],
  uxResearch: [
    'User interviews',
    'Usability testing',
    'Information architecture',
    'Iterative flow prototyping',
  ],
  languages: [
    'Spanish (Native)',
    'English (Fluent technical reading and written communication)',
  ],
  socialLinks: [
    {
      platform: 'telegram',
      label: '@edg4rt',
      ariaLabel: 'Telegram @edg4rt',
      href: 'https://t.me/edg4rt',
    },
    {
      platform: 'gmail',
      label: CONTACT_EMAIL,
      ariaLabel: `Send email to ${CONTACT_EMAIL}`,
      href: CONTACT_MAILTO_EN,
    },
  ],
};

export function getPortfolioContent(language: Language): PortfolioContent {
  return language === 'en' ? EN_CONTENT : ES_CONTENT;
}

export const AUTHOR = ES_CONTENT.author;
export const PROJECTS = ES_CONTENT.projects;
export const EXPERIENCE_HISTORY = ES_CONTENT.experience;
export const PERSONAL_PROJECTS = ES_CONTENT.personalProjects;
export const EDUCATION = ES_CONTENT.education;
export const SKILL_GROUPS = ES_CONTENT.skillGroups;
export const UX_RESEARCH = ES_CONTENT.uxResearch;
export const LANGUAGES = ES_CONTENT.languages;
export const SOCIAL_LINKS = ES_CONTENT.socialLinks;
