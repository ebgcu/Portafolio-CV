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
  LanguageProficiency,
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

export const STATIC_CV_PDF = {
  es: {
    path: './CV-Edgar-Betancourt-ES.pdf',
    filename: 'CV-Edgar-Betancourt-ES.pdf',
  },
  en: {
    path: './CV-Edgar-Betancourt-EN.pdf',
    filename: 'CV-Edgar-Betancourt-EN.pdf',
  },
} as const;

export function getCvPdfAsset(language: Language) {
  return STATIC_CV_PDF[language];
}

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
    readonly heroHeadline: string;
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
  readonly conceptProjects: readonly ProjectItem[];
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
  readonly languageProficiencies: readonly LanguageProficiency[];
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
    location: 'Colaboración remota',
    heroHeadline:
      'Convierto ideas complejas en experiencias digitales claras, funcionales y listas para crecer.',
    heroLead:
      'Combino estrategia UX, diseño de interfaces y desarrollo frontend para crear productos digitales de principio a fin.',
    aboutParagraphs: [
      'Ingeniero Informático con más de 5 años de experiencia (desde diciembre de 2020) en diseño UI/UX y desarrollo frontend para productos web y móviles.',
      'He participado en plataformas de alcance nacional como Ticket y ENZONA, y he llevado productos propios desde la definición de flujos y sistemas de componentes en Figma hasta su implementación y despliegue en producción.',
      'Tecnologías de uso profesional: Figma, React, Vue, TypeScript, Tailwind CSS y Cloudflare Workers. Conocimientos complementarios o académicos: Angular, Next.js, Svelte, Astro, Node.js y Express.',
    ],
    cvStory:
      'Ingeniero Informático con más de 5 años de experiencia en diseño UI/UX y desarrollo frontend para aplicaciones web y móviles. Especializado en sistemas de componentes en Figma y construcción de interfaces con React, Vue, TypeScript y Tailwind CSS, con participación en plataformas nacionales de alto alcance (Ticket y ENZONA) y desarrollo integral de productos desplegados en Cloudflare Workers.',
    footerTagline:
      'Diseño UI/UX y desarrollo frontend para productos web y móviles en producción.',
    closingEyebrow: 'Disponibilidad · Colaboración remota',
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
  conceptProjects: [
    {
      id: 'planflow-saas',
      isConcept: true,
      previewVariant: 'saas',
      demoRoute: '/demo/saas-landing',
      title: 'PlanFlow — Landing Page SaaS',
      category: 'Proyecto conceptual · UI & Conversión',
      shortDescription:
        'Exploración de landing page para una herramienta SaaS de coordinación operativa: jerarquía editorial, tabla de precios mensual/anual interactiva y arquitectura adaptable.',
      imageAlt: 'Vista previa conceptual de la landing page SaaS PlanFlow',
      role: 'Product Designer & Frontend Developer',
      timeline: 'Exploración conceptual',
      tools: ['React', 'TypeScript', 'Tailwind CSS'],
      challenge:
        'Estructurar una página de producto SaaS capaz de explicar el valor de una herramienta compleja en segundos sin saturar con bloques repetitivos, jerga vacía ni testimonios inventados.',
      solution:
        'Se diseñó una narrativa progresiva de cinco bloques: propuesta de valor clara en el hero, beneficios operativos verificables, comparativa de funciones, selector interactivo mensual/anual con cálculo inmediato de ahorro y llamados a la acción consistentes en móvil y escritorio.',
      userFlow: [
        {
          step: '01 · Propuesta de valor',
          detail: 'Titular orientado al resultado, subtítulo conciso y CTA primario acompañado de acción secundaria sin fricción.',
        },
        {
          step: '02 · Funciones y ventajas',
          detail: 'Rejilla limpia de capacidades y sección de ventajas operativas reales del producto, evitando prueba social ficticia.',
        },
        {
          step: '03 · Planes interactivos',
          detail: 'Conmutador accesible de facturación mensual o anual que recalcula los importes al instante y destaca el plan recomendado.',
        },
        {
          step: '04 · Conversión responsive',
          detail: 'Cierre directo y navegación anclada con contraste adecuado y objetivos táctiles cómodos en pantallas pequeñas.',
        },
      ],
      designDecisions: [
        {
          discarded: 'Testimonios y logotipos de empresas inventados',
          chosen: 'Sección de ventajas operativas concretas',
          rationale: 'Mantiene la honestidad del proyecto conceptual y explica por qué el producto resulta útil sin fabricar credibilidad.',
        },
        {
          discarded: 'Tres planes idénticos con tablas interminables',
          chosen: 'Jerarquía visual clara entre plan inicial, equipo y organización',
          rationale: 'Reduce la carga cognitiva y permite comparar las diferencias clave de un solo vistazo.',
        },
      ],
      highlights: [
        {
          title: 'Selector de facturación interactivo',
          description: 'Cambio fluido entre ciclo mensual y anual con actualización inmediata de precios y ahorro porcentual.',
        },
        {
          title: 'Diseño totalmente responsive',
          description: 'Maquetación pensada para leerse con comodidad desde 360px hasta monitores de escritorio.',
        },
      ],
      results: [
        'Demuestra arquitectura de información orientada a conversión sin recurrir a relleno visual.',
        'Incluye demo interactiva completa en cliente con soporte de tema claro y oscuro.',
        'Implementación modular en React y TypeScript sin dependencias adicionales.',
      ],
      processImages: [],
    },
    {
      id: 'pulsepanel-analytics',
      isConcept: true,
      previewVariant: 'analytics',
      demoRoute: '/demo/analytics-dashboard',
      title: 'PulsePanel — Dashboard de Analítica',
      category: 'Proyecto conceptual · Datos & UI',
      shortDescription:
        'Panel de seguimiento comercial con KPIs, gráfico SVG interactivo, filtros por rango de fechas, tabla de actividad y estados reales de carga y vacío.',
      imageAlt: 'Vista previa conceptual del dashboard de analítica PulsePanel',
      role: 'Product Designer & Frontend Developer',
      timeline: 'Exploración conceptual',
      tools: ['React', 'TypeScript', 'Tailwind CSS', 'SVG'],
      challenge:
        'Presentar métricas clave, evolución temporal y registros recientes en una interfaz densa pero legible, contemplando los estados que suelen omitirse en maquetas estáticas (carga y ausencia de datos).',
      solution:
        'Se construyó un tablero modular con cuatro indicadores principales, un gráfico de barras y tendencia en SVG puro que responde al filtro de periodo (7, 30 y 90 días), tabla de actividad reciente y controles explícitos para simular el skeleton de carga y el estado vacío.',
      userFlow: [
        {
          step: '01 · Resumen ejecutivo',
          detail: 'Cuatro tarjetas KPI con valores tabulares y variación porcentual respecto al periodo anterior.',
        },
        {
          step: '02 · Filtrado temporal',
          detail: 'Selector de rango (7d / 30d / 90d) que sincroniza KPIs, gráfico de evolución y filas visibles.',
        },
        {
          step: '03 · Estados de sistema',
          detail: 'Modos seleccionables de datos, carga (skeleton) y estado vacío con acción clara para restablecer.',
        },
        {
          step: '04 · Inspección detallada',
          detail: 'Tabla responsive de operaciones de demostración con etiquetas de estado legibles en ambos temas.',
        },
      ],
      designDecisions: [
        {
          discarded: 'Librería pesada de gráficos para un prototipo ligero',
          chosen: 'Gráfico SVG accesible y nativo en React',
          rationale: 'Evita añadir dependencias innecesarias, mantiene la nitidez vectorial y permite tooltips interactivos con cero peso extra.',
        },
        {
          discarded: 'Mostrar solo el escenario ideal lleno de datos',
          chosen: 'Incluir controles reales para estado de carga y vacío',
          rationale: 'Refleja criterio de producto y frontend al resolver cómo se comporta la interfaz antes y después de recibir datos.',
        },
      ],
      highlights: [
        {
          title: 'Datos de demostración etiquetados',
          description: 'Aviso visible y discreto que aclara que todas las cifras son ficticias para fines de demostración.',
        },
        {
          title: 'Números tabulares y alto contraste',
          description: 'Alineación limpia con tabular-nums para facilitar la lectura comparativa en tablas y tarjetas.',
        },
      ],
      results: [
        'Demuestra dominio de visualización de datos ligera y manejo de estados de interfaz.',
        'Incluye demo interactiva con filtros de periodo, tooltip por barra y simulación de skeleton/vacío.',
        'Cero librerías externas adicionales y soporte completo para modo claro y oscuro.',
      ],
      processImages: [],
    },
    {
      id: 'citaclaro-booking',
      isConcept: true,
      previewVariant: 'booking',
      demoRoute: '/demo/booking-system',
      title: 'CitaClaro — Sistema de Reservas',
      category: 'Proyecto conceptual · Flujos & Formularios',
      shortDescription:
        'Flujo interactivo de reservas en cuatro pasos: selección de servicio, fecha, horario disponible, formulario con validación en línea y pantalla de confirmación.',
      imageAlt: 'Vista previa conceptual del sistema de reservas CitaClaro',
      role: 'Product Designer & Frontend Developer',
      timeline: 'Exploración conceptual',
      tools: ['React', 'TypeScript', 'Tailwind CSS'],
      challenge:
        'Reducir el abandono habitual en formularios de citas al dividir decisiones dependientes en pasos breves, claros y reversibles, con validación inmediata antes de confirmar.',
      solution:
        'Se diseñó un asistente paso a paso con indicador de progreso, resumen persistente de la selección, horarios con disponibilidad simulada, validación accesible de nombre, correo y teléfono, y confirmación final con código de referencia temporal y botón de reinicio.',
      userFlow: [
        {
          step: '01 · Servicio',
          detail: 'Tarjetas claras con duración estimada y descripción breve para elegir la sesión adecuada.',
        },
        {
          step: '02 · Fecha',
          detail: 'Selector visual de próximos días hábiles con estados de selección y accesibilidad por teclado.',
        },
        {
          step: '03 · Horario',
          detail: 'Franjas horarias diferenciando turnos libres y ocupados para evitar elecciones inválidas.',
        },
        {
          step: '04 · Datos y confirmación',
          detail: 'Validación en línea de campos obligatorios y comprobante final con código de demo y opción para crear otra cita.',
        },
      ],
      designDecisions: [
        {
          discarded: 'Formulario largo de una sola pantalla con todos los campos',
          chosen: 'Progresión guiada en cuatro pasos con navegación atrás/adelante',
          rationale: 'Mantiene el foco en una sola decisión por pantalla y reduce los errores de entrada.',
        },
        {
          discarded: 'Simular pasarela de pago o backend falso',
          chosen: 'Confirmación puramente en cliente claramente identificada como demo',
          rationale: 'Prioriza la transparencia y permite probar todo el recorrido sin riesgos ni integraciones ficticias.',
        },
      ],
      highlights: [
        {
          title: 'Validación en línea clara',
          description: 'Mensajes específicos asociados a cada campo mediante aria-invalid y aria-describedby.',
        },
        {
          title: 'Resumen en tiempo real',
          description: 'Panel lateral que acompaña la reserva mostrando servicio, fecha y hora antes de confirmar.',
        },
      ],
      results: [
        'Demuestra diseño de flujos transaccionales completos con retroalimentación clara en cada paso.',
        'Incluye validación real en cliente, gestión de horarios ocupados y código de referencia de demostración.',
        'Totalmente funcional en navegador sin backend, pagos ni dependencias externas.',
      ],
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
      organization: 'Freelance · Proyectos independientes y clientes en salud y comercio',
      current: true,
      highlights: [
        'Responsable del diseño UI/UX y desarrollo frontend de aplicaciones web completas en producción (Encuentra.cu y NOVA Store), desplegadas sobre Cloudflare Workers.',
        'Creación de landing pages y catálogos responsivos para iniciativas en salud y comercio (como Zeinnaturals y Labiofarm), cuidando claridad de flujos y rendimiento móvil.',
        'Definición de sistemas de componentes reutilizables entre Figma y código para acelerar iteraciones y sostener coherencia visual.',
      ],
      stack: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Cloudflare Workers'],
    },
    {
      period: '2025 — 2026',
      role: 'Especialista en Administración de Redes y Portales Web',
      organization: 'Emgef',
      highlights: [
        'Asumí la administración operativa de la infraestructura de red corporativa y soporte técnico directo a equipos internos.',
        'Gestioné el mantenimiento continuo, actualización estructural y mejoras de interfaz de los portales web institucionales.',
      ],
      stack: ['HTML/CSS', 'Administración de Redes', 'Mantenimiento Web'],
    },
    {
      period: '2024 — 2025',
      role: 'Especialista en Administración de Redes y Portales Web',
      organization: 'Salud Pública',
      highlights: [
        'Mantuve la disponibilidad operativa y actualización de contenidos e interfaz en portales web institucionales del sector salud.',
        'Administré la red local y ofrecí soporte técnico orientado a la continuidad de servicios digitales internos.',
      ],
      stack: ['HTML/CSS', 'Administración de Redes', 'Portales Institucionales'],
    },
    {
      period: 'Dic 2020 — 2024',
      role: 'Diseñador de Interfaces (UI/UX) & Desarrollador Frontend',
      organization: 'XETID',
      highlights: [
        'Ticket (Web y propuesta APK): Participé en un equipo multidisciplinario liderando el diseño UI/UX y programando componentes frontend en Vue integrados con APIs. La plataforma opera a escala nacional y, como contexto global del producto, llegó a miles de usuarios y cerca de 10 millones de CUP recaudados.',
        'ENZONA (Web y propuesta APK): Contribuí elaborando propuestas de diseño de interfaces enfocadas en usabilidad para una plataforma nacional de pagos electrónicos con alcance de millones de usuarios (rol centrado en diseño UI, sin desarrollo backend).',
        'Elaboré flujos interactivos, wireframes y prototipos en Figma orientados a reducir errores en servicios públicos digitales.',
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
    'Español — Nativo (comprensión, escritura y expresión oral)',
    'Inglés — Lectura y escritura técnica (expresión oral no especificada)',
  ],
  languageProficiencies: [
    {
      name: 'Español',
      reading: 'Nativo',
      writing: 'Nativo',
      speaking: 'Nativo',
    },
    {
      name: 'Inglés',
      reading: 'Lectura técnica (sin nivel certificado)',
      writing: 'Escritura técnica funcional (sin nivel certificado)',
      speaking: 'Por confirmar',
    },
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
    location: 'Remote collaboration',
    heroHeadline:
      'I turn complex ideas into clear, functional digital experiences built to scale.',
    heroLead:
      'I combine UX strategy, interface design, and frontend engineering to create digital products end to end.',
    aboutParagraphs: [
      'Computer Engineer with 5+ years of experience (since December 2020) across UI/UX design and frontend engineering for web and mobile products.',
      'I have contributed to national-scale platforms such as Ticket and ENZONA, and shipped end-to-end products from user flows and Figma component systems through production deployment.',
      'Professional stack: Figma, React, Vue, TypeScript, Tailwind CSS, and Cloudflare Workers. Complementary or academic familiarity: Angular, Next.js, Svelte, Astro, Node.js, and Express.',
    ],
    cvStory:
      'Computer Engineer with 5+ years of experience in UI/UX design and frontend engineering for web and mobile applications. Focused on Figma component systems and building production interfaces with React, Vue, TypeScript, and Tailwind CSS, including contributions to high-reach national platforms (Ticket and ENZONA) and end-to-end web products deployed on Cloudflare Workers.',
    footerTagline:
      'UI/UX design and frontend engineering for production web and mobile products.',
    closingEyebrow: 'Availability · Remote collaboration',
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
  conceptProjects: [
    {
      id: 'planflow-saas',
      isConcept: true,
      previewVariant: 'saas',
      demoRoute: '/demo/saas-landing',
      title: 'PlanFlow — SaaS Landing Page',
      category: 'Concept Project · UI & Conversion',
      shortDescription:
        'Landing page exploration for an operational coordination SaaS: clear editorial hierarchy, interactive monthly/annual pricing toggle, and responsive structure.',
      imageAlt: 'Concept preview of the PlanFlow SaaS landing page',
      role: 'Product Designer & Frontend Developer',
      timeline: 'Concept exploration',
      tools: ['React', 'TypeScript', 'Tailwind CSS'],
      challenge:
        'Structure a SaaS product page that communicates a complex workflow in seconds without repetitive blocks, hollow copy, or fabricated testimonials.',
      solution:
        'Built a progressive five-section narrative: outcome-led hero, tangible operational benefits, capability overview, interactive monthly/annual pricing toggle with instant savings calculation, and consistent CTAs across mobile and desktop.',
      userFlow: [
        {
          step: '01 · Value proposition',
          detail: 'Outcome-driven headline, concise supporting copy, and a clear primary CTA paired with a low-friction secondary action.',
        },
        {
          step: '02 · Features & benefits',
          detail: 'Focused grid of capabilities and concrete operational advantages instead of fake social proof.',
        },
        {
          step: '03 · Interactive pricing',
          detail: 'Accessible billing-cycle toggle recalculating rates instantly while highlighting the recommended tier.',
        },
        {
          step: '04 · Responsive conversion',
          detail: 'Direct closing section and anchor navigation with strong contrast and comfortable touch targets.',
        },
      ],
      designDecisions: [
        {
          discarded: 'Invented testimonials and fictional client logos',
          chosen: 'Concrete product benefits section',
          rationale: 'Preserves transparency for a concept project while still explaining why the product creates value.',
        },
        {
          discarded: 'Dense feature matrices across identical tiers',
          chosen: 'Clear visual hierarchy across Starter, Team, and Organization',
          rationale: 'Lowers cognitive load and makes meaningful differences easy to scan.',
        },
      ],
      highlights: [
        {
          title: 'Interactive billing switch',
          description: 'Smooth monthly/annual toggle updating prices and percentage savings immediately.',
        },
        {
          title: 'Fully responsive layout',
          description: 'Designed to stay readable and balanced from 360px phones to wide desktop monitors.',
        },
      ],
      results: [
        'Demonstrates conversion-focused information architecture without visual filler.',
        'Includes a working client-side demo supporting both light and dark themes.',
        'Modular React and TypeScript implementation with zero added dependencies.',
      ],
      processImages: [],
    },
    {
      id: 'pulsepanel-analytics',
      isConcept: true,
      previewVariant: 'analytics',
      demoRoute: '/demo/analytics-dashboard',
      title: 'PulsePanel — Analytics Dashboard',
      category: 'Concept Project · Data & UI',
      shortDescription:
        'Commercial tracking dashboard featuring KPI cards, an interactive SVG chart, date-range filters, an activity table, and real loading/empty states.',
      imageAlt: 'Concept preview of the PulsePanel analytics dashboard',
      role: 'Product Designer & Frontend Developer',
      timeline: 'Concept exploration',
      tools: ['React', 'TypeScript', 'Tailwind CSS', 'SVG'],
      challenge:
        'Display key metrics, time-series trends, and recent records inside a dense yet scannable interface while covering the states static mockups usually ignore (loading and empty data).',
      solution:
        'Designed a modular dashboard with four KPI cards, a pure SVG evolution chart synced to date-range filters (7d, 30d, 90d), a recent activity table, and explicit controls to preview the loading skeleton and empty state.',
      userFlow: [
        {
          step: '01 · Executive summary',
          detail: 'Four KPI cards using tabular numerals and relative delta against the previous period.',
        },
        {
          step: '02 · Date filtering',
          detail: 'Period switch (7d / 30d / 90d) updating KPIs, evolution chart, and visible table rows in sync.',
        },
        {
          step: '03 · System states',
          detail: 'Interactive toggles for populated data, loading skeleton, and empty state with a reset action.',
        },
        {
          step: '04 · Record inspection',
          detail: 'Responsive demo activity table with clear status labels across light and dark modes.',
        },
      ],
      designDecisions: [
        {
          discarded: 'Heavy third-party charting library for a lightweight prototype',
          chosen: 'Accessible native SVG chart in React',
          rationale: 'Avoids unnecessary bundle weight, stays razor-sharp at any scale, and supports hover/focus tooltips.',
        },
        {
          discarded: 'Showing only the ideal populated happy path',
          chosen: 'Dedicated controls for loading skeleton and empty state',
          rationale: 'Reflects real product and frontend engineering judgment for asynchronous interfaces.',
        },
      ],
      highlights: [
        {
          title: 'Clearly labeled demo data',
          description: 'Subtle visible notice clarifying that every figure is simulated for demonstration.',
        },
        {
          title: 'Tabular numerals & crisp contrast',
          description: 'Aligned numbers with tabular-nums to speed up scanning across cards and rows.',
        },
      ],
      results: [
        'Demonstrates lightweight data visualization and explicit UI state management.',
        'Ships with an interactive demo including period filters, bar tooltips, skeleton, and empty state.',
        'Zero external charting dependencies with full light/dark theme support.',
      ],
      processImages: [],
    },
    {
      id: 'citaclaro-booking',
      isConcept: true,
      previewVariant: 'booking',
      demoRoute: '/demo/booking-system',
      title: 'CitaClaro — Booking System',
      category: 'Concept Project · Flows & Forms',
      shortDescription:
        'Four-step interactive booking flow: service selection, date picker, available time slots, inline-validated client form, and confirmation screen.',
      imageAlt: 'Concept preview of the CitaClaro booking system',
      role: 'Product Designer & Frontend Developer',
      timeline: 'Concept exploration',
      tools: ['React', 'TypeScript', 'Tailwind CSS'],
      challenge:
        'Reduce drop-off common in appointment forms by splitting dependent choices into brief, reversible steps with clear inline validation before confirming.',
      solution:
        'Created a guided four-step assistant with progress indicator, live selection summary, simulated busy/available slots, accessible validation for name, email, and phone, and a confirmation card with a demo reference code and reset button.',
      userFlow: [
        {
          step: '01 · Service',
          detail: 'Concise cards showing estimated duration and scope to choose the right session.',
        },
        {
          step: '02 · Date',
          detail: 'Visual picker for upcoming business days with clear keyboard and selection states.',
        },
        {
          step: '03 · Time slot',
          detail: 'Slots clearly distinguishing open vs unavailable times to prevent invalid bookings.',
        },
        {
          step: '04 · Details & confirmation',
          detail: 'Real inline validation plus a confirmation screen with a demo code and option to start over.',
        },
      ],
      designDecisions: [
        {
          discarded: 'Single long form stacking every input at once',
          chosen: 'Four-step guided progression with back/next navigation',
          rationale: 'Keeps attention on one decision per screen and lowers input mistakes.',
        },
        {
          discarded: 'Faking a payment gateway or server request',
          chosen: 'Client-only confirmation transparently labeled as a demo',
          rationale: 'Keeps the prototype honest while letting visitors test the entire flow safely.',
        },
      ],
      highlights: [
        {
          title: 'Accessible inline validation',
          description: 'Field-specific messages wired with aria-invalid and aria-describedby.',
        },
        {
          title: 'Live booking summary',
          description: 'Side panel keeping service, date, and time visible throughout the flow.',
        },
      ],
      results: [
        'Demonstrates multi-step transactional UX with immediate feedback on every action.',
        'Includes client-side validation, unavailable slot handling, and generated demo confirmation code.',
        'Works entirely in-browser without backend services, payments, or external libraries.',
      ],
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
      organization: 'Freelance · Independent products & health/commerce clients',
      current: true,
      highlights: [
        'Owned UI/UX design and frontend engineering for complete production web apps (Encuentra.cu and NOVA Store), deployed on Cloudflare Workers.',
        'Built responsive landing pages and catalog views for health and commerce initiatives (such as Zeinnaturals and Labiofarm), focused on clear flows and mobile performance.',
        'Standardized reusable component systems between Figma and code to accelerate iteration and keep visual consistency.',
      ],
      stack: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Cloudflare Workers'],
    },
    {
      period: '2025 — 2026',
      role: 'Network & Web Portal Administrator',
      organization: 'Emgef',
      highlights: [
        'Owned operational administration of corporate network infrastructure and direct technical support for internal teams.',
        'Handled ongoing maintenance, structural updates, and UI improvements across institutional web portals.',
      ],
      stack: ['HTML/CSS', 'Network Administration', 'Web Maintenance'],
    },
    {
      period: '2024 — 2025',
      role: 'Network & Web Portal Administrator',
      organization: 'Public Health Sector',
      highlights: [
        'Maintained availability, content updates, and interface presentation for institutional health-sector web portals.',
        'Administered local network infrastructure and delivered technical support supporting internal digital services.',
      ],
      stack: ['HTML/CSS', 'Network Administration', 'Institutional Portals'],
    },
    {
      period: 'Dec 2020 — 2024',
      role: 'UI/UX Designer & Frontend Developer',
      organization: 'XETID',
      highlights: [
        'Ticket (Web & APK proposal): Contributed within a multidisciplinary team by leading UI/UX design and building Vue frontend components integrated with APIs. As overall platform context, Ticket operates nationwide, reaching thousands of users and nearly 10M CUP processed globally.',
        'ENZONA (Web & APK proposal): Created UI design proposals focused on usability for a national electronic payments platform serving millions of users (UI design scope, not backend engineering).',
        'Designed interactive flows, wireframes, and Figma prototypes aimed at reducing errors in public digital services.',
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
    'Spanish — Native (reading, writing, and speaking)',
    'English — Technical reading and writing (speaking level not specified)',
  ],
  languageProficiencies: [
    {
      name: 'Spanish',
      reading: 'Native',
      writing: 'Native',
      speaking: 'Native',
    },
    {
      name: 'English',
      reading: 'Technical reading (no certified level)',
      writing: 'Functional technical writing (no certified level)',
      speaking: 'To be confirmed',
    },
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
