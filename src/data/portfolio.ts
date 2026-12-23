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
  PlatformExperienceItem,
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
  readonly platformExperience: readonly PlatformExperienceItem[];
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
      category: 'Producto Digital · UX, UI & Cloudflare Workers',
      shortDescription:
        'Directorio local y buscador unificado en producción para Cuba que centraliza empleos, negocios y servicios por provincia y municipio, con soporte claro/oscuro, enlace con NOVA.cu y panel de moderación.',
      coverImage: encuentraPcImg,
      detailHeroImage: encuentraPcImg,
      detailHeroAlt:
        'Vista web de escritorio en modo oscuro de Encuentra.cu con selector de ubicación, ilustración editorial, buscador unificado y navegación principal',
      imageAlt:
        'Vista principal de Encuentra.cu con buscador unificado y directorio de empleos, negocios y servicios',
      previewScreens: {
        desktop: encuentraPcImg,
        mobile: encuentraPhoneImg,
        admin: encuentraAdminImg,
      },
      heroDesktopCaption:
        'Vista Web Escritorio (Modo oscuro) — Selector de ubicación, buscador unificado y navegación principal.',
      heroMobileCaption: 'Móvil — Barra inferior fija de 5 accesos.',
      designArtifactsKey: 'encuentra',
      role: 'Product Designer & Frontend / Edge Developer',
      timeline: 'En producción (producto propio)',
      tools: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
      liveUrl: 'https://encuentralo.ebgcu.workers.dev',
      featured: true,
      status: 'live',
      context:
        'Encuentra.cu nace como un producto propio orientado al contexto real de búsqueda local en Cuba, donde gran parte de las ofertas de empleo, comercios y oficios circulan en chats y grupos informales sin estructura, sin filtro geográfico confiable y con fricción en dispositivos móviles y conexiones lentas.',
      challenge:
        'Resolver «¿qué necesitas encontrar hoy?» en segundos desde una sola entrada, evitando que el usuario tenga que adivinar si su búsqueda pertenece a un portal de empleos, negocios o servicios, y ofrecer señales visibles de confianza (ubicación exacta, estado de verificación y moneda) sin saturar la pantalla.',
      objectives: [
        'Centralizar empleos, negocios y servicios bajo un punto de entrada único con filtro por provincia y municipio.',
        'Garantizar navegación cómoda con una mano en móvil, manteniendo accesible la acción de publicar.',
        'Transmitir confianza visual mediante fichas escaneables con verificación, moneda (CUP/USD) y vigencia.',
        'Contar con una consola administrativa integrada para supervisar publicaciones, reportes y usuarios.',
      ],
      contribution: {
        scopeLabel: 'Proyecto individual de extremo a extremo',
        personal: [
          'Definición de la arquitectura de información para unificar tres verticales (Empleos, Negocios y Servicios) y la consola administrativa.',
          'Diseño de interfaz UI/UX en modo oscuro y claro: jerarquía del hero, buscador unificado, tarjetas escaneables, ilustración editorial y barra inferior móvil.',
          'Implementación frontend responsive en React, TypeScript y Tailwind CSS, además del despliegue sobre Cloudflare Workers.',
          'Integración visual y de navegación con la tienda asociada NOVA.cu y el sistema de moderación de 7 módulos.',
        ],
        productScope: [
          'Las funcionalidades visibles incluyen buscador unificado con sugerencias rápidas y búsqueda avanzada, selector de provincia/municipio y filtros en listados.',
          'Cada ficha pública muestra categoría, zona, verificación, valoración (cuando existe) y acciones de guardar o ver detalle.',
          'El panel Admin agrupa Dashboard, Negocios, Servicios, Empleos, Reportes, Usuarios y Configuración. Las cifras visibles en la captura corresponden al catálogo inicial del entorno de producción, no a volumen comercial masivo.',
        ],
      },
      solution:
        'Se construyó un ecosistema web en producción con portada enfocada en intención de búsqueda, vistas dedicadas por vertical, versión móvil con barra fija de 5 accesos, soporte nativo de temas claro/oscuro, conexión directa con NOVA.cu y consola administrativa de 7 módulos.',
      uxProcess: [
        {
          phase: '01 · Arquitectura y flujos',
          title: 'Simplificar la entrada antes de diseñar pantallas',
          detail:
            'Se definió una estructura de una sola puerta (búsqueda + zona + tres categorías visibles) para reemplazar la navegación fragmentada. Más abajo se incluye la reconstrucción conceptual de wireframes, flujos y sistema de componentes.',
        },
        {
          phase: '02 · Sistema UI y temas',
          title: 'Jerarquía dual claro/oscuro y componentes reutilizables',
          detail:
            'Se diseñó una paleta de alto contraste (azul eléctrico sobre grafito en oscuro y blanco limpio en claro), tarjetas consistentes para ofertas/negocios/servicios y estados claros de verificación y vigencia.',
        },
        {
          phase: '03 · Implementación y edge',
          title: 'Construcción responsive y despliegue ligero',
          detail:
            'Se implementó la interfaz en React, TypeScript y Tailwind CSS priorizando ergonomía móvil, y se desplegó en Cloudflare Workers para mantener una huella ligera y rápida.',
        },
        {
          phase: '04 · Revisión visual en producción',
          title: 'Ajustes sobre vistas reales (desktop, móvil y admin)',
          detail:
            'Se refinó el contraste entre modos claro y oscuro, el equilibrio de la barra inferior móvil de 5 accesos y la lectura tabular de KPIs y salarios en el listado de empleos y el Dashboard.',
        },
      ],
      informationArchitecture: [
        {
          layer: 'Capa pública (descubrimiento)',
          items: [
            'Inicio (ubicación actual, buscador unificado, sugerencias rápidas y acceso por categoría)',
            'Empleos (buscador + selector de zona + filtros + tarjetas con salario CUP/USD y guardado)',
            'Negocios (locales, comida y comercios)',
            'Servicios (técnicos, oficios y a domicilio)',
            'Publicar y enlace a tienda asociada NOVA.cu',
          ],
        },
        {
          layer: 'Capa de usuario (cuenta)',
          items: [
            'Acceso desde botón Entrar en cabecera',
            'Acción de Guardar en tarjetas de ofertas y fichas',
            'Selector persistente de tema claro/oscuro',
          ],
        },
        {
          layer: 'Consola Admin (7 módulos)',
          items: [
            'Panel: Dashboard (KPIs, estado del directorio y actividad reciente)',
            'Directorio: Negocios, Servicios, Empleos',
            'Gestión: Reportes y Usuarios',
            'Sistema: Configuración',
          ],
        },
      ],
      userFlow: [
        {
          step: '01 · Ubicación e intención',
          detail: 'El usuario confirma su provincia/municipio arriba del hero o escribe directamente en el buscador unificado con sugerencias rápidas.',
        },
        {
          step: '02 · Filtrado y comparación',
          detail: 'Explora Empleos, Negocios o Servicios con filtros desplegables, moneda clara (CUP/USD), verificación y días de vigencia.',
        },
        {
          step: '03 · Guardado o publicación',
          detail: 'Guarda ofertas desde cada tarjeta o accede en un toque a «+ Publicar» desde la barra inferior móvil.',
        },
        {
          step: '04 · Supervisión y moderación',
          detail: 'Desde el Panel Admin se supervisan publicaciones activas, pendientes, verificadas, reportes y usuarios en una sola consola.',
        },
      ],
      designDecisions: [
        {
          discarded: 'Tres portales separados antes de permitir buscar',
          chosen: 'Buscador único con sugerencias rápidas y acceso directo a categorías',
          rationale:
            'Quien llega con una necesidad concreta («electricista», «dependiente», «pizza») no debe equivocarse de pestaña. Las tres categorías quedan visibles debajo como exploración secundaria.',
        },
        {
          discarded: 'Menú hamburguesa oculto para navegar y publicar en móvil',
          chosen: 'Barra inferior fija de 5 accesos con botón «+ Publicar» destacado',
          rationale:
            'Mantiene las tres verticales, el inicio y la acción principal al alcance del pulgar en pantallas pequeñas, evitando clics innecesarios.',
        },
        {
          discarded: 'Dejar la ubicación escondida dentro de filtros avanzados',
          chosen: 'Selector de provincia y municipio visible sobre el titular principal',
          rationale:
            'En un directorio local la cercanía define la utilidad de cada resultado; mostrar «La Habana · Plaza de la Revolución · Cambiar» da contexto inmediato desde el primer segundo.',
        },
        {
          discarded: 'Saturar las tarjetas de empleos con descripciones extensas',
          chosen: 'Tarjetas escaneables con salario en negrita, modalidad, verificación y vigencia',
          rationale:
            'Permite comparar varias ofertas en paralelo identificando rápido si pagan en CUP o USD, si son remotas/híbridas/presenciales y si están verificadas.',
        },
      ],
      technicalImplementation: [
        'Frontend modular en React, TypeScript y Tailwind CSS con sistema de tokens preparado para tema oscuro y tema claro desde una misma base de componentes.',
        'Layout adaptable real: barra superior horizontal en escritorio y barra inferior fija ergonómica en móvil, sin desbordamiento horizontal.',
        'Integración de la vista pública, el enlace al ecosistema comercial NOVA.cu y la consola administrativa con 7 módulos y resumen visual de estado.',
        'Despliegue ligero sobre Cloudflare Workers, orientado a tiempos de carga ágiles en escenarios móviles con ancho de banda limitado.',
      ],
      metrics: [
        { value: '7 módulos', label: 'Consola Admin de moderación' },
        { value: '2 temas', label: 'Modo oscuro y claro nativo' },
        { value: '3 áreas', label: 'Empleos, negocios y servicios' },
        { value: 'Edge', label: 'Despliegue en Cloudflare Workers' },
      ],
      highlights: [
        {
          title: 'Búsqueda unificada y geográfica',
          description:
            'Punto de entrada único con sugerencias rápidas, búsqueda avanzada y selector de provincia/municipio visible sobre el hero.',
        },
        {
          title: 'Señales de confianza consistentes',
          description:
            'Etiquetas de perfil verificado, valoración por estrellas cuando existe, moneda explícita (CUP/USD) y vigencia en días.',
        },
        {
          title: 'Dual-theme con identidad propia',
          description:
            'Adaptación completa entre modo oscuro y claro manteniendo jerarquía visual, legibilidad e ilustración editorial.',
        },
        {
          title: 'Panel operativo integrado',
          description:
            'Dashboard administrativo con conteo por categoría, anillo de estado del directorio, actividad reciente y navegación de 7 módulos.',
        },
      ],
      targetAudience: [
        'Candidatos que buscan ofertas de empleo claras con salario, modalidad y verificación.',
        'Personas que necesitan negocios o servicios técnicos confiables en su municipio.',
        'Emprendedores y comercios locales que desean publicar y ganar visibilidad verificada.',
      ],
      gallery: [
        {
          src: encuentraPcLightImg,
          alt: 'Vista web de escritorio en modo claro de Encuentra.cu mostrando adaptación de contraste, tipografía e ilustración',
          caption: 'Modo claro (Desktop) — Misma jerarquía del buscador unificado, sugerencias rápidas y tarjetas de categoría con contraste adaptado.',
          frame: 'wide',
        },
        {
          src: encuentraEmpleosImg,
          alt: 'Listado de empleos en Encuentra.cu con filtros, badges de verificado y salarios en CUP y USD',
          caption: 'Directorio de Empleos — Tarjetas escaneables con ubicación, modalidad, rango salarial (CUP/USD), verificación, vigencia y botón Guardar.',
          frame: 'wide',
        },
        {
          src: encuentraAdminImg,
          alt: 'Panel de Administración de Encuentra.cu con menú de 7 módulos, tarjetas resumen, actividad reciente y estado del directorio',
          caption: 'Panel Administrativo (7 módulos) — Supervisión de Negocios, Servicios, Empleos, Reportes, Usuarios y Configuración. Cifras correspondientes al catálogo inicial.',
          frame: 'wide',
        },
      ],
      results: [
        'Se entregó y desplegó en producción un directorio web funcional que unifica descubrimiento de empleos, negocios y servicios por zona.',
        'Se consolidaron tres superficies en una sola base visual coherente: portada de búsqueda, listado filtrable y consola administrativa de 7 módulos.',
        'Se validó visualmente la paridad de interfaz en escritorio oscuro, escritorio claro y móvil con barra de navegación inferior de 5 accesos.',
      ],
      resultsNote:
        'Nota: no se publican cifras de tráfico, retención ni métricas de negocio porque no existen mediciones públicas verificadas en este portafolio.',
      processImages: [],
    },
    {
      id: 'nova-store',
      status: 'live',
      title: 'NOVA Store — Tienda Online y Panel Operativo',
      category: 'E-commerce · UI/UX & Full-Stack Frontend',
      shortDescription:
        'Marketplace de energía solar, transporte eléctrico y hogar con catálogo filtrable, reserva sin pago por adelantado, guía de compra en 4 pasos, modo claro/oscuro y consola operativa de 10 módulos con control de proveedores y liquidaciones.',
      coverImage: novaPcImg,
      detailHeroImage: novaPcImg,
      detailHeroAlt:
        'Vista web de escritorio en modo claro de NOVA Store con carrusel promocional, pestañas de categoría y catálogo filtrable',
      imageAlt:
        'Interfaz de NOVA Store mostrando la tienda online y el panel administrativo',
      previewScreens: {
        desktop: novaPcImg,
        mobile: novaPhoneImg,
        admin: novaAdminImg,
      },
      heroDesktopCaption:
        'Vista Web Escritorio (Modo claro) — Carrusel administrable, pestañas por categoría y catálogo con filtros.',
      heroMobileCaption: 'Móvil — Barra inferior de 3 accesos (Tienda, Carrito, Acceder).',
      designArtifactsKey: 'nova',
      role: 'Product Designer & Frontend / Edge Developer',
      timeline: 'En producción (producto propio)',
      tools: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
      liveUrl: 'https://nova.ebgcu.workers.dev',
      context:
        'NOVA Store surge como tienda asociada del ecosistema Encuentra.cu para resolver la venta y coordinación de equipos de energía solar, movilidad eléctrica y hogar en Cuba, donde la coordinación por chats sueltos suele provocar pérdida de pedidos, falta de cobertura clara y errores de liquidación con proveedores.',
      challenge:
        'Generar confianza inmediata al reservar productos de ticket alto sin exigir pago en línea por adelantado, manteniendo en una misma aplicación un escaparate editorial claro y una consola operativa capaz de controlar catálogo, roles, pedidos y comisiones multi-proveedor en USD.',
      objectives: [
        'Ofrecer un catálogo visual y filtrable (Accesorios, Electrodomésticos, Energía y Transporte) con paridad en modo claro y oscuro.',
        'Explicar sin ambigüedad la reserva sin pago previo, la cobertura de envío y la validación mediante factura o ID de compra.',
        'Centralizar pedidos, productos, categorías, carrusel, proveedores, usuarios/roles y notificaciones en una sola consola de 10 módulos.',
        'Facilitar el cierre mensual en USD por mes de entrega (cierre días 1–5, pago días 6–10) con exportación PDF y CSV.',
      ],
      contribution: {
        scopeLabel: 'Proyecto individual de extremo a extremo',
        personal: [
          'Definición de la arquitectura completa de e-commerce y backoffice unificando escaparate público, guía de compra y consola de 10 módulos.',
          'Diseño UI/UX en tema claro y oscuro: carrusel promocional, ficha de producto con señales de confianza, guía de compra en 4 pasos y tabla operativa de catálogo.',
          'Desarrollo frontend responsive en React, TypeScript y Tailwind CSS, junto al despliegue sobre Cloudflare Workers.',
          'Diseño del flujo de reserva sin pago por adelantado y del modelo visual de estados de pedido, proveedores y liquidaciones mensuales.',
        ],
        productScope: [
          'Las vistas públicas muestran carrusel administrable, filtros por categoría, ficha con cobertura de envío, política de reserva y valoraciones por producto.',
          'La consola administrativa agrupa Panel (Dashboard, Pedidos, Métricas), Catálogo (Productos, Categorías, Carrusel), Gestión (Proveedores, Usuarios y Roles, Notificaciones) y Configuración (Mantenimiento).',
          'Los datos visibles en las capturas (26 productos activos, 1 pedido en estado Procesado y $0.00 en comisiones) reflejan el estado inicial del entorno desplegado, no métricas comerciales de ventas.',
        ],
      },
      solution:
        'Se construyó una aplicación web unificada en producción que combina escaparate editorial dual-theme, ficha de producto enfocada en confianza, Guía de Compra en 4 pasos y consola administrativa de 10 módulos preparada para gestión multi-proveedor y cierres mensuales.',
      uxProcess: [
        {
          phase: '01 · Arquitectura y flujos',
          title: 'Diseñar confianza antes que checkout clásico',
          detail:
            'Se estructuró el recorrido en cuatro pasos explícitos (catálogo, datos, llamada de confirmación e ID de factura) en lugar de forzar un pago con tarjeta. Debajo se muestra la reconstrucción conceptual de wireframes, flujo y sistema UI.',
        },
        {
          phase: '02 · Sistema UI y temas',
          title: 'Escaparate editorial claro/oscuro y estados de pedido',
          detail:
            'Se creó una paleta de alto contraste (azul eléctrico/cian sobre blanco editorial y grafito oscuro), con semántica clara para política de confianza (verde/teal), urgencia de stock (ámbar) y estados de órdenes.',
        },
        {
          phase: '03 · Implementación y edge',
          title: 'SPA unificada con navegación adaptable y despliegue ligero',
          detail:
            'Se implementó la tienda y el panel administrativo bajo una misma base React/TypeScript/Tailwind CSS, con barra inferior de 3 accesos en móvil y despliegue serverless en Cloudflare Workers.',
        },
        {
          phase: '04 · Revisión visual en producción',
          title: 'Ajustes de escaneabilidad en fichas y tablas',
          detail:
            'Se refinaron los bloques de cobertura/reserva dentro de la ficha de producto, el paso 4 destacado en la Guía de Compra y la legibilidad de columnas en la tabla de productos y KPIs del Dashboard.',
        },
      ],
      informationArchitecture: [
        {
          layer: 'Escaparate público',
          items: [
            'Inicio (carrusel administrable, pestañas Todos, Accesorios, Electrodomésticos, Energía y Transporte; búsqueda, filtros y ordenamiento)',
            'Ficha de producto (precio USD, valoración, vendedor/zona, cobertura de envío, política sin pago previo, cantidad y alerta de stock)',
            'Guía de Compra (onboarding transparente en 4 pasos)',
            'Carrito de reservas y acceso de usuario',
          ],
        },
        {
          layer: 'Capa de usuario (cuenta)',
          items: [
            'Acceso desde cabecera (Acceder / Cuenta) y barra inferior móvil (Tienda, Carrito, Acceder)',
            'Valoraciones rápidas (👍/👎) y acción Compartir en fichas',
            'Notificaciones y selector persistente claro/oscuro',
          ],
        },
        {
          layer: 'Consola Admin (10 módulos)',
          items: [
            'Panel: Dashboard, Pedidos y Métricas (cierre días 1–5 · pago días 6–10)',
            'Catálogo: Productos (tabla con proveedor, entrega, precio USD y visibilidad), Categorías y Carrusel',
            'Gestión: Proveedores, Usuarios y Roles, Notificaciones',
            'Configuración: Mantenimiento y acceso directo «Ver tienda»',
          ],
        },
      ],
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
        {
          discarded: 'Ocultar restricciones de envío hasta el paso final del carrito',
          chosen: 'Reglas de entrega y cobertura visibles dentro de cada ficha de producto',
          rationale:
            'Mostrar «Solo envío a domicilio» y la cobertura regional junto al botón de añadir evita cancelaciones tardías por expectativas erróneas.',
        },
        {
          discarded: 'Hojas de cálculo externas para calcular comisiones por proveedor',
          chosen: 'Panel con filtro «Todos los Proveedores», ciclo de cierre (días 1–5) y pago (días 6–10)',
          rationale:
            'Centraliza el seguimiento de pedidos entregados, la visibilidad del catálogo y la liquidación mensual en USD en una sola interfaz.',
        },
      ],
      technicalImplementation: [
        'Frontend modular en React, TypeScript y Tailwind CSS con sistema dual-theme (claro/oscuro) compartido entre escaparate y consola operativa.',
        'Layout responsive real: navegación horizontal en escritorio y barra inferior fija de 3 accesos en móvil (Tienda, Carrito, Acceder).',
        'Consola administrativa de 10 módulos con tabla filtrable por proveedor/estado, indicadores tabulares en USD y soporte de exportación PDF/CSV.',
        'Despliegue serverless sobre Cloudflare Workers e integración directa como tienda asociada dentro de Encuentra.cu.',
      ],
      metrics: [
        { value: '10 módulos', label: 'Consola Admin operativa' },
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
          src: novaPcDarkImg,
          alt: 'Vista web de escritorio en modo oscuro de NOVA Store mostrando consistencia en tema oscuro',
          caption: 'Modo Oscuro (Desktop) — Misma jerarquía editorial del carrusel y pestañas de catálogo preservando contraste.',
          frame: 'wide',
        },
        {
          src: novaDetailImg,
          alt: 'Ficha de detalle de producto en NOVA Store con precio, modalidad de envío y reserva sin pago previo',
          caption: 'Ficha de Producto — Cobertura de entrega, vendedor/zona, reserva sin pago adelantado, selector de cantidad y alerta de stock.',
          frame: 'wide',
        },
        {
          src: novaGuiaImg,
          alt: 'Guía de Compra en 4 pasos de NOVA Store explicando el proceso de reserva y confirmación',
          caption: 'Guía de Compra (4 pasos) — Onboarding transparente con énfasis visual en el paso 4 (presentar factura o ID de compra).',
          frame: 'wide',
        },
        {
          src: novaAdminImg,
          alt: 'Panel General de Administración de NOVA Store con KPIs de pedidos, comisiones y barra lateral de 10 módulos',
          caption: 'Panel Administrativo (10 módulos) — Ciclo de cierre en USD (días 1–5), flujo de pedidos y estado inicial del entorno desplegado.',
          frame: 'wide',
        },
        {
          src: novaAdminProductsImg,
          alt: 'Tabla de gestión de productos de NOVA Store con miniaturas, proveedor, envío, precio en USD y visibilidad',
          caption: 'Gestión de Catálogo — Tabla operativa con miniaturas, proveedor, modalidad de envío, precio USD, visibilidad y valoraciones.',
          frame: 'wide',
        },
      ],
      results: [
        'Unificó escaparate comercial, guía de compra y backoffice multi-proveedor en una sola aplicación desplegada en producción.',
        'Permitió gestionar catálogo, estados de pedidos y liquidaciones mensuales con soporte para exportación PDF y CSV.',
        'Quedó integrada directamente dentro de Encuentra.cu como tienda asociada del ecosistema.',
      ],
      resultsNote:
        'Nota: los 26 productos y el pedido mostrados en las capturas corresponden al estado inicial del entorno de producción; no se publican métricas de ventas, tráfico ni conversión no verificadas.',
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
        'Ticket (Web y propuesta APK): En un equipo multidisciplinario elaboré propuestas de diseño UI/UX (flujos, wireframes y prototipos en Figma) y desarrollé componentes frontend en Vue integrados con APIs para la interfaz web.',
        'ENZONA (Web y propuesta APK): Elaboré propuestas de diseño de interfaces (UI) en Figma enfocadas en usabilidad para la experiencia web y móvil (alcance exclusivo de diseño UI, sin desarrollo frontend de producción ni backend).',
        'Contexto de plataforma: ambos productos operan a escala nacional bajo propiedad de XETID; las métricas globales reportadas para Ticket (miles de usuarios y cerca de 10 millones de CUP recaudados) reflejan el alcance del producto completo, no resultados individuales.',
      ],
      stack: ['Figma', 'Vue', 'HTML/CSS', 'Consumo de APIs', 'Prototipado UI'],
    },
  ],
  platformExperience: [
    {
      id: 'ticket',
      name: 'Ticket',
      scopeLabel: 'Web y propuesta APK · UI/UX + Frontend',
      period: 'Dic 2020 — 2024',
      organization: 'XETID',
      platformUrl: 'https://ticket.xutil.net/',
      platformUrlLabel: 'ticket.xutil.net',
      mediaLayout: 'mobile-pair',
      coverImage: './assets/aistudio/image_cc4d645e.webp',
      imageAlt:
        'Captura de la pantalla de inicio de la APK de Ticket con buscador, categorías y secciones de servicios nuevos, populares y recomendados',
      mobileImage: './assets/aistudio/image_63b77e72.webp',
      mobileImageAlt:
        'Captura del menú lateral de la APK de Ticket con accesos a Inicio, Tickets, Prerreservas, Salas de espera, Historial y Favoritos',
      imageCaption:
        'Capturas de la aplicación móvil (APK) de Ticket (ticket.xutil.net · propiedad de XETID).',
      context:
        'Plataforma nacional orientada a servicios públicos digitales y gestión de reservas/turnos en línea, desarrollada y operada de forma institucional por XETID.',
      role: 'Propuestas de diseño UI/UX y desarrollo frontend (en equipo multidisciplinario)',
      responsibilities: [
        'Elaboré propuestas de diseño visual y experiencia de usuario (UI/UX) para la versión web y la propuesta de aplicación móvil (APK).',
        'Construí componentes frontend reutilizables en Vue integrados con APIs del proyecto.',
        'Elaboré flujos interactivos, wireframes y prototipos en Figma para validar recorridos antes de llevarlos a desarrollo.',
      ],
      designAndFrontend:
        'Participación activa en ambas capas: diseño de interfaz en Figma e implementación de componentes frontend en Vue/HTML/CSS conectados a APIs. No incluye autoría de backend ni arquitectura de infraestructura.',
      decisions: [
        'Priorizar prototipos y flujos interactivos en Figma antes de codificar para detectar fricciones y reducir errores en trámites digitales públicos.',
        'Estructurar la interfaz web en componentes Vue reutilizables acoplados a las APIs existentes para mantener coherencia visual entre pantallas.',
      ],
      confirmedTech: ['Figma', 'Vue', 'HTML/CSS', 'Consumo de APIs', 'Prototipado UI'],
      teamAndOwnership:
        'Producto institucional perteneciente a XETID, desarrollado junto a un equipo multidisciplinario (backend, producto y operación). Mi participación no equivale a la autoría completa de la plataforma.',
      platformContextNote:
        'Contexto global del producto (no atribuible de forma individual): alcance nacional con miles de usuarios y cerca de 10 millones de CUP recaudados.',
      screenshotNote:
        'Las imágenes corresponden a la APK oficial de Ticket (propiedad de XETID); no representan autoría individual completa del producto.',
    },
    {
      id: 'enzona',
      name: 'ENZONA',
      scopeLabel: 'Web y propuesta APK · Solo Diseño UI',
      period: 'Dic 2020 — 2024',
      organization: 'XETID',
      platformUrl: 'https://www.enzona.net/',
      platformUrlLabel: 'enzona.net',
      coverImage: './assets/aistudio/image_159672c8.webp',
      imageAlt:
        'Captura de la portada actual del sitio oficial enzona.net con el banner de dominio seguro y la sección La Plataforma ENZONA',
      mobileImage: './assets/aistudio/image_64e2df8c.webp',
      mobileImageAlt:
        'Captura de la aplicación móvil (APK) de ENZONA con accesos Escanear y Recibir y cuadrícula de servicios financieros y comerciales',
      imageCaption:
        'Capturas del sitio web y APK oficial de ENZONA (enzona.net · propiedad de XETID).',
      context:
        'Plataforma nacional de pagos electrónicos con alcance de millones de usuarios en Cuba, operada y mantenida institucionalmente por XETID.',
      role: 'Propuestas de diseño de interfaces (UI)',
      responsibilities: [
        'Elaboré propuestas de diseño de interfaces (UI) enfocadas en usabilidad para la web y una propuesta de aplicación móvil (APK).',
        'Construí wireframes y prototipos interactivos en Figma orientados a clarificar flujos sensibles y minimizar errores de uso.',
      ],
      designAndFrontend:
        'Alcance exclusivamente de diseño de interfaces (UI) y prototipado en Figma. No se atribuye desarrollo frontend de producción ni programación backend en esta plataforma.',
      decisions: [
        'Enfocar las propuestas visuales en la legibilidad y claridad de pasos para reducir fricciones y posibles errores dentro de un entorno de pagos de uso masivo.',
        'Presentar alternativas mediante prototipos interactivos en Figma para facilitar su revisión junto al equipo antes de cualquier decisión de implementación.',
      ],
      confirmedTech: ['Figma', 'Wireframing', 'Prototipado UI'],
      teamAndOwnership:
        'Plataforma nacional propiedad de XETID con equipos dedicados de ingeniería, seguridad, producto y operaciones. Mi rol se limitó a propuestas de diseño UI dentro de ese ecosistema.',
      screenshotNote:
        'Las imágenes corresponden al sitio oficial enzona.net y la APK de ENZONA (propiedad de XETID); no representan autoría individual sobre el diseño vigente.',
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
      category: 'Digital Product · UX, UI & Cloudflare Workers',
      shortDescription:
        'Live local directory and unified search for Cuba centralizing jobs, businesses, and services by province and municipality, with dark/light themes, NOVA.cu integration, and a moderation console.',
      coverImage: encuentraPcImg,
      detailHeroImage: encuentraPcImg,
      detailHeroAlt:
        'Desktop dark mode view of Encuentra.cu with location selector, editorial illustration, unified search bar, and primary navigation',
      imageAlt:
        'Desktop view of Encuentra.cu showing unified search and directory for jobs, businesses, and services',
      previewScreens: {
        desktop: encuentraPcImg,
        mobile: encuentraPhoneImg,
        admin: encuentraAdminImg,
      },
      heroDesktopCaption:
        'Desktop Web (Dark Mode) — Location selector, unified search, and primary directory navigation.',
      heroMobileCaption: 'Mobile — Fixed 5-item bottom bar.',
      designArtifactsKey: 'encuentra',
      role: 'Product Designer & Frontend / Edge Developer',
      timeline: 'In production (independent product)',
      tools: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
      liveUrl: 'https://encuentralo.ebgcu.workers.dev',
      featured: true,
      status: 'live',
      context:
        'Encuentra.cu was created as an independent product addressing the local search reality in Cuba, where job offers, small businesses, and skilled trades circulate across informal chat groups without structure, reliable geographic filtering, or mobile-friendly browsing on constrained networks.',
      challenge:
        'Answer "what do you need to find today?" in seconds from a single entry point—without forcing users to guess whether their query belongs to jobs, businesses, or services—while surfacing visible trust cues (exact location, verification state, and currency) without visual clutter.',
      objectives: [
        'Unify jobs, businesses, and services behind one search entry filtered by province and municipality.',
        'Ensure comfortable one-handed mobile navigation with publishing always within thumb reach.',
        'Communicate trust through scannable cards featuring verification state, currency (CUP/USD), and listing validity.',
        'Provide an integrated admin console to oversee listings, reports, and user accounts.',
      ],
      contribution: {
        scopeLabel: 'Independent end-to-end project',
        personal: [
          'Defined the information architecture unifying three verticals (Jobs, Businesses, and Services) plus the admin console.',
          'Designed the dark and light UI/UX system: hero hierarchy, unified search bar, scannable cards, editorial illustration, and mobile bottom bar.',
          'Built the responsive frontend in React, TypeScript, and Tailwind CSS and deployed it on Cloudflare Workers.',
          'Connected visual navigation to partner storefront NOVA.cu and the 7-module moderation panel.',
        ],
        productScope: [
          'Visible product features include unified search with quick suggestions and advanced search, province/municipality selection, and listing filters.',
          'Each public card displays category, locality, verification badge, rating (when present), and save/view actions.',
          'The Admin console groups Dashboard, Businesses, Services, Jobs, Reports, Users, and Settings. Figures visible in the screenshot reflect the initial production catalog, not commercial traffic volume.',
        ],
      },
      solution:
        'Built a live web ecosystem featuring an intent-focused homepage, dedicated vertical views, a mobile layout with a fixed 5-item bottom bar, native dark/light modes, direct linking to NOVA.cu, and a 7-module admin console.',
      uxProcess: [
        {
          phase: '01 · Architecture & flows',
          title: 'Simplifying entry before polishing screens',
          detail:
            'Mapped a single-door entry (search + location + three visible categories) to replace fragmented group browsing. Reconstructed wireframes, UX flow, and the component system are presented below.',
        },
        {
          phase: '02 · UI system & dual theme',
          title: 'Dark/light hierarchy and reusable components',
          detail:
            'Crafted a high-contrast palette (electric blue on graphite in dark mode and crisp white in light mode), consistent cards across verticals, and unmistakable verification and validity states.',
        },
        {
          phase: '03 · Implementation & edge',
          title: 'Responsive build and lightweight deployment',
          detail:
            'Implemented the UI with React, TypeScript, and Tailwind CSS prioritizing mobile ergonomics, deployed on Cloudflare Workers for a lean edge footprint.',
        },
        {
          phase: '04 · Live visual review',
          title: 'Refinement across desktop, mobile, and admin views',
          detail:
            'Polished contrast parity across both themes, balance of the 5-action mobile bottom bar, and tabular readability of salaries and Dashboard KPIs.',
        },
      ],
      informationArchitecture: [
        {
          layer: 'Public layer (discovery)',
          items: [
            'Home (current location, unified search, quick suggestions, and category entry cards)',
            'Jobs (search + zone selector + filters + CUP/USD salary cards with quick save)',
            'Businesses (shops, food, and local venues)',
            'Services (technicians, trades, and home services)',
            'Publish action and partner link to NOVA.cu',
          ],
        },
        {
          layer: 'User layer (account)',
          items: [
            'Header sign-in entry (Entrar)',
            'Save action on job and directory cards',
            'Persistent dark/light theme switcher',
          ],
        },
        {
          layer: 'Admin console (7 modules)',
          items: [
            'Panel: Dashboard (summary counts, directory health gauge, recent activity)',
            'Directory: Businesses, Services, Jobs',
            'Management: Reports and Users',
            'System: Settings',
          ],
        },
      ],
      userFlow: [
        {
          step: '01 · Location & intent',
          detail: 'Users confirm their province/municipality above the hero or type directly into the unified search with quick suggestions.',
        },
        {
          step: '02 · Filter & compare',
          detail: 'Browse Jobs, Businesses, or Services with collapsible filters, explicit currency (CUP/USD), verification, and validity days.',
        },
        {
          step: '03 · Save or publish',
          detail: 'Bookmark listings from any card or jump directly to "+ Publish" from the fixed mobile bottom bar.',
        },
        {
          step: '04 · Oversight & moderation',
          detail: 'The Admin panel tracks active, pending, verified listings, reports, and user accounts from one console.',
        },
      ],
      designDecisions: [
        {
          discarded: 'Three separate portals before allowing search',
          chosen: 'Single search bar with quick suggestions and secondary category cards',
          rationale:
            'Users arriving with a concrete need ("electrician", "clerk", "pizza") should not risk picking the wrong tab. Categories remain visible directly below for browsing.',
        },
        {
          discarded: 'Hidden hamburger drawer for mobile navigation and publishing',
          chosen: 'Fixed 5-item bottom bar highlighting "+ Publish"',
          rationale:
            'Keeps all three verticals, Home, and the primary publishing CTA within thumb reach on phones.',
        },
        {
          discarded: 'Burying location controls inside advanced filters',
          chosen: 'Province/municipality selector placed visibly above the headline',
          rationale:
            'In a local directory, proximity determines relevance; showing the active zone with one-click change establishes context immediately.',
        },
        {
          discarded: 'Dense paragraphs on job cards',
          chosen: 'Scannable cards leading with bold salary, work mode, verification, and validity',
          rationale:
            'Helps candidates compare offers rapidly across CUP/USD pay, remote/hybrid/on-site mode, and verification status.',
        },
      ],
      technicalImplementation: [
        'Modular frontend in React, TypeScript, and Tailwind CSS using shared tokens supporting both dark and light modes from one component base.',
        'Adaptive responsive shell: horizontal top nav on desktop and ergonomic fixed bottom bar on mobile with zero horizontal overflow.',
        'Integrated public discovery, partner storefront link (NOVA.cu), and a 7-module admin panel with visual status breakdown.',
        'Lightweight Cloudflare Workers deployment tailored for fast loads on constrained mobile connections.',
      ],
      metrics: [
        { value: '7 modules', label: 'Moderation Admin console' },
        { value: '2 themes', label: 'Native dark & light modes' },
        { value: '3 areas', label: 'Jobs, businesses & services' },
        { value: 'Edge', label: 'Deployed on Cloudflare Workers' },
      ],
      highlights: [
        {
          title: 'Unified geographic search',
          description:
            'Single search bar with quick suggestions, advanced search, and a visible province/municipality selector above the hero.',
        },
        {
          title: 'Consistent trust signals',
          description:
            'Verified badges, star ratings when present, explicit currency (CUP/USD), and validity countdown in days.',
        },
        {
          title: 'Cohesive dual-theme UI',
          description:
            'Full parity between dark and light themes preserving hierarchy, contrast, and editorial illustration.',
        },
        {
          title: 'Integrated admin console',
          description:
            'Summary dashboard with category counts, directory status gauge, recent activity feed, and 7-module navigation.',
        },
      ],
      targetAudience: [
        'Job seekers looking for structured offers with clear pay, work mode, and verification.',
        'People needing trustworthy local businesses or home-service technicians in their area.',
        'Small businesses and freelancers seeking verified local visibility.',
      ],
      gallery: [
        {
          src: encuentraPcLightImg,
          alt: 'Desktop light mode view of Encuentra.cu showcasing full contrast, typography, and illustration parity',
          caption: 'Light Mode (Desktop) — Identical unified search hierarchy, quick suggestions, and category cards adapted for daylight contrast.',
          frame: 'wide',
        },
        {
          src: encuentraEmpleosImg,
          alt: 'Encuentra.cu Jobs directory listing with filters, verified badges, and CUP/USD salaries',
          caption: 'Jobs Directory — Scannable cards showing locality, work mode, salary range (CUP/USD), verification, validity days, and quick save.',
          frame: 'wide',
        },
        {
          src: encuentraAdminImg,
          alt: 'Encuentra.cu admin panel with 7-module sidebar, summary cards, recent activity feed, and directory status gauge',
          caption: 'Admin Panel (7 modules) — Oversight for Businesses, Services, Jobs, Reports, Users, and Settings. Figures reflect the initial catalog.',
          frame: 'wide',
        },
      ],
      results: [
        'Shipped and deployed a live web directory unifying jobs, businesses, and services filtered by location.',
        'Consolidated three surfaces inside one visual system: search homepage, filterable listing, and 7-module admin console.',
        'Visually verified interface parity across dark desktop, light desktop, and mobile with the 5-item bottom bar.',
      ],
      resultsNote:
        'Note: traffic, retention, and business-growth metrics are intentionally omitted because no verified public analytics exist in this portfolio.',
      processImages: [],
    },
    {
      id: 'nova-store',
      status: 'live',
      title: 'NOVA Store — Online Store & Operations Panel',
      category: 'E-commerce · UI/UX & Full-Stack Frontend',
      shortDescription:
        'Solar energy, electric mobility, and home marketplace featuring filterable catalog, no-prepayment reservations, a 4-step buying guide, dark/light themes, and a 10-module admin console with supplier tracking and settlements.',
      coverImage: novaPcImg,
      detailHeroImage: novaPcImg,
      detailHeroAlt:
        'Desktop light mode view of NOVA Store featuring promotional hero carousel, category tabs, and filterable product catalog',
      imageAlt:
        'NOVA Store interface displaying the online storefront and admin dashboard',
      previewScreens: {
        desktop: novaPcImg,
        mobile: novaPhoneImg,
        admin: novaAdminImg,
      },
      heroDesktopCaption:
        'Desktop Web (Light Mode) — Managed carousel, category tabs, and filterable catalog.',
      heroMobileCaption: 'Mobile — Fixed 3-item bottom bar (Store, Cart, Sign in).',
      designArtifactsKey: 'nova',
      role: 'Product Designer & Frontend / Edge Developer',
      timeline: 'In production (independent product)',
      tools: ['Figma', 'React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
      liveUrl: 'https://nova.ebgcu.workers.dev',
      context:
        'NOVA Store was built as the partner storefront of Encuentra.cu to handle higher-ticket solar energy, electric mobility, and home appliance sales in Cuba—replacing fragmented chat coordination that causes lost orders, unclear delivery rules, and manual supplier accounting errors.',
      challenge:
        'Build immediate trust for high-ticket reservations without requiring upfront online card payments, while unifying an editorial storefront and a full backoffice console managing catalog, roles, order lifecycles, and multi-supplier USD commissions.',
      objectives: [
        'Deliver a visual, filterable catalog (Accessories, Appliances, Energy, and Transport) with full light/dark mode parity.',
        'Explain the no-prepayment reservation policy, delivery coverage, and invoice-ID verification unambiguously.',
        'Consolidate orders, products, categories, carousel, suppliers, users/roles, and notifications into a single 10-module console.',
        'Support monthly USD settlement cycles (closing days 1–5, payout days 6–10) with PDF and CSV exports.',
      ],
      contribution: {
        scopeLabel: 'Independent end-to-end project',
        personal: [
          'Defined the full e-commerce and backoffice architecture unifying storefront, buying guide, and 10-module admin console.',
          'Designed the dark and light UI/UX system: promotional carousel, trust-focused product detail page, 4-step buying guide, and catalog management table.',
          'Built the responsive frontend in React, TypeScript, and Tailwind CSS and deployed it on Cloudflare Workers.',
          'Shaped the no-prepayment reservation flow and visual status model for orders, suppliers, and monthly closing.',
        ],
        productScope: [
          'Public views include the managed carousel, category filtering, product detail page with delivery rules, reservation policy, and ratings.',
          'The Admin console groups Panel (Dashboard, Orders, Metrics), Catalog (Products, Categories, Carousel), Management (Suppliers, Users & Roles, Notifications), and Settings (Maintenance).',
          'Counts shown in the screenshots (26 active products, 1 processed order, and $0.00 commissions) represent the initial deployed environment state, not commercial sales volume.',
        ],
      },
      solution:
        'Built a unified production web app combining a dual-theme editorial storefront, trust-first product pages, a 4-step Buying Guide, and a 10-module operations console for multi-supplier tracking and monthly settlements.',
      uxProcess: [
        {
          phase: '01 · Architecture & flows',
          title: 'Designing trust before a classic checkout',
          detail:
            'Mapped an explicit four-step reservation journey (catalog, details, phone confirmation, invoice ID) instead of forcing upfront card payment. Reconstructed wireframes, UX flow, and component tokens are shown below.',
        },
        {
          phase: '02 · UI system & dual theme',
          title: 'Editorial storefront and clear order-state semantics',
          detail:
            'Crafted a high-contrast dual-theme palette (sky/electric blue on editorial white and dark graphite), pairing teal trust badges, amber stock/invoice highlights, and unmistakable order status chips.',
        },
        {
          phase: '03 · Implementation & edge',
          title: 'Unified SPA with adaptive navigation and edge hosting',
          detail:
            'Built storefront and backoffice on one shared React/TypeScript/Tailwind codebase with a 3-item mobile bottom bar and lightweight Cloudflare Workers deployment.',
        },
        {
          phase: '04 · Live visual review',
          title: 'Refining scanability on product pages and tables',
          detail:
            'Polished delivery/policy blocks on product detail pages, the highlighted step 4 card in the Buying Guide, and tabular alignment across the catalog table and Dashboard KPIs.',
        },
      ],
      informationArchitecture: [
        {
          layer: 'Public storefront',
          items: [
            'Home (managed hero carousel, All, Accessories, Appliances, Energy, and Transport tabs; search, filters, and sort)',
            'Product detail (USD price, ratings, seller/locality, delivery coverage, no-prepayment policy, quantity, and stock alert)',
            'Buying Guide (transparent 4-step onboarding)',
            'Reservation cart and account sign-in entry',
          ],
        },
        {
          layer: 'User layer (account)',
          items: [
            'Header sign-in (Acceder / Cuenta) and fixed 3-item mobile bar (Store, Cart, Sign in)',
            'Quick likes/dislikes and share action on product pages',
            'Notifications bell and persistent light/dark switcher',
          ],
        },
        {
          layer: 'Admin console (10 modules)',
          items: [
            'Panel: Dashboard, Orders, and Metrics (closing days 1–5 · payout days 6–10)',
            'Catalog: Products (table with supplier, delivery, USD price, and visibility), Categories, and Carousel',
            'Management: Suppliers, Users & Roles, and Notifications',
            'Settings: Maintenance and quick "View store" jump',
          ],
        },
      ],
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
            'Shares visual tokens, navigation, and catalog state—reducing maintenance and sync errors.',
        },
        {
          discarded: 'Traditional checkout requiring upfront online card payment',
          chosen: 'Pay-on-delivery reservation paired with an explicit 4-step Buying Guide',
          rationale:
            'Matches real local purchasing behavior in Cuba and lowers abandonment on high-ticket goods.',
        },
        {
          discarded: 'Hiding delivery coverage until the final cart step',
          chosen: 'Delivery mode and coverage displayed visibly on each product detail page',
          rationale:
            'Surfacing "delivery only" and regional coverage next to the add-to-cart CTA prevents late cancellations from mismatched expectations.',
        },
        {
          discarded: 'External spreadsheets for supplier commission tracking',
          chosen: 'Admin dashboard with supplier filter, closing cycle (days 1–5), and payout window (days 6–10)',
          rationale:
            'Centralizes delivered orders, catalog visibility, and monthly USD settlements inside one operational view.',
        },
      ],
      technicalImplementation: [
        'Modular React, TypeScript, and Tailwind CSS codebase sharing dual-theme (light/dark) tokens across storefront and admin.',
        'Adaptive responsive shell: horizontal desktop navbar and fixed 3-item mobile bottom bar (Store, Cart, Sign in).',
        '10-module admin console featuring supplier/status table filtering, tabular USD metrics, and PDF/CSV export support.',
        'Serverless Cloudflare Workers deployment linked directly inside Encuentra.cu as the ecosystem partner storefront.',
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
          src: novaPcDarkImg,
          alt: 'Desktop dark mode view of NOVA Store showing cohesive dark-theme contrast',
          caption: 'Dark Mode (Desktop) — Identical carousel and catalog tab hierarchy preserving full contrast.',
          frame: 'wide',
        },
        {
          src: novaDetailImg,
          alt: 'Product detail view in NOVA Store with price, delivery rules, and no-prepayment reservation',
          caption: 'Product Detail — Delivery coverage, seller/locality, no-prepayment reservation, quantity stepper, and stock alert.',
          frame: 'wide',
        },
        {
          src: novaGuiaImg,
          alt: '4-step Buying Guide page on NOVA Store explaining reservation and confirmation',
          caption: 'Buying Guide (4 steps) — Transparent onboarding emphasizing step 4 (present invoice or purchase ID).',
          frame: 'wide',
        },
        {
          src: novaAdminImg,
          alt: 'NOVA Store Admin Dashboard with order KPIs, commission summary, and 10-module sidebar',
          caption: 'Admin Panel (10 modules) — USD closing cycle (days 1–5), order-flow gauge, and initial deployed environment state.',
          frame: 'wide',
        },
        {
          src: novaAdminProductsImg,
          alt: 'NOVA Store catalog management table showing thumbnails, supplier, delivery, USD price, and visibility',
          caption: 'Catalog Management — Operational table with thumbnails, supplier, delivery mode, USD pricing, visibility, and ratings.',
          frame: 'wide',
        },
      ],
      results: [
        'Unified commercial storefront, buying guide, and multi-supplier backoffice in one production web app.',
        'Streamlined catalog management, order statuses, and monthly supplier settlements with PDF/CSV export support.',
        'Integrated directly inside Encuentra.cu as the ecosystem partner storefront.',
      ],
      resultsNote:
        'Note: the 26 products and 1 order visible in the screenshots reflect the initial deployed environment; unverified sales, traffic, or conversion metrics are intentionally omitted.',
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
        'Ticket (Web & APK proposal): Within a multidisciplinary team, produced UI/UX design proposals (flows, wireframes, and Figma prototypes) and built Vue frontend components integrated with APIs for the web interface.',
        'ENZONA (Web & APK proposal): Produced usability-focused UI design proposals in Figma for the web and mobile experience (UI design scope only—no production frontend or backend engineering).',
        'Platform context: both products operate nationwide under XETID ownership; global Ticket figures (thousands of users and nearly 10M CUP processed) reflect the overall platform, not individual attribution.',
      ],
      stack: ['Figma', 'Vue', 'HTML/CSS', 'API Integration', 'UI Prototyping'],
    },
  ],
  platformExperience: [
    {
      id: 'ticket',
      name: 'Ticket',
      scopeLabel: 'Web & APK proposal · UI/UX + Frontend',
      period: 'Dec 2020 — 2024',
      organization: 'XETID',
      platformUrl: 'https://ticket.xutil.net/',
      platformUrlLabel: 'ticket.xutil.net',
      mediaLayout: 'mobile-pair',
      coverImage: './assets/aistudio/image_cc4d645e.webp',
      imageAlt:
        'Screenshot of the Ticket APK home screen showing search, category filters, and new, popular, and recommended services',
      mobileImage: './assets/aistudio/image_63b77e72.webp',
      mobileImageAlt:
        'Screenshot of the Ticket APK navigation drawer showing Home, Tickets, Pre-bookings, Waiting Rooms, History, and Favorites',
      imageCaption:
        'Official Ticket mobile app (APK) screenshots (ticket.xutil.net · owned by XETID).',
      context:
        'National platform supporting digital public services and online booking/queuing workflows, developed and operated institutionally by XETID.',
      role: 'UI/UX design proposals & frontend contributor (multidisciplinary team)',
      responsibilities: [
        'Created visual and UX design proposals for the web interface and the mobile app (APK) proposal.',
        'Implemented reusable frontend components in Vue integrated with project APIs.',
        'Created interactive flows, wireframes, and Figma prototypes to validate journeys ahead of engineering.',
      ],
      designAndFrontend:
        'Active across both layers: UI/UX design in Figma and Vue/HTML/CSS frontend component implementation connected to APIs. Does not include backend or infrastructure ownership.',
      decisions: [
        'Prioritized interactive Figma prototypes before coding to surface usability friction and reduce errors in public digital services.',
        'Structured the web UI into reusable Vue components wired to existing APIs to preserve visual consistency across screens.',
      ],
      confirmedTech: ['Figma', 'Vue', 'HTML/CSS', 'API Integration', 'UI Prototyping'],
      teamAndOwnership:
        'Institutional product owned by XETID and built alongside a multidisciplinary team (backend, product, and operations). My work does not represent sole authorship of the platform.',
      platformContextNote:
        'Overall platform context (not individually attributed): nationwide reach with thousands of users and nearly 10M CUP processed.',
      screenshotNote:
        'Screenshots show the official Ticket APK (owned by XETID) and do not imply sole ownership of the platform.',
    },
    {
      id: 'enzona',
      name: 'ENZONA',
      scopeLabel: 'Web & APK proposal · UI Design Only',
      period: 'Dec 2020 — 2024',
      organization: 'XETID',
      platformUrl: 'https://www.enzona.net/',
      platformUrlLabel: 'enzona.net',
      coverImage: './assets/aistudio/image_159672c8.webp',
      imageAlt:
        'Screenshot of the current official enzona.net homepage showing the secure-domain banner and La Plataforma ENZONA section',
      mobileImage: './assets/aistudio/image_64e2df8c.webp',
      mobileImageAlt:
        'Screenshot of the ENZONA mobile app (APK) showing Scan and Receive actions plus the financial and public services grid',
      imageCaption:
        'Official ENZONA web and APK screenshots (enzona.net · owned by XETID).',
      context:
        'National electronic payments platform reaching millions of users in Cuba, operated and maintained institutionally by XETID.',
      role: 'UI design proposals contributor',
      responsibilities: [
        'Produced usability-focused interface (UI) design proposals for the web experience and a mobile app (APK) proposal.',
        'Built wireframes and interactive Figma prototypes aimed at clarifying sensitive flows and reducing user errors.',
      ],
      designAndFrontend:
        'Strictly UI design and Figma prototyping scope. No production frontend engineering or backend development is claimed for this platform.',
      decisions: [
        'Focused visual proposals on readability and step-by-step clarity to reduce friction and potential mistakes inside a high-reach payment context.',
        'Delivered alternatives as interactive Figma prototypes so the team could review interactions prior to any implementation decision.',
      ],
      confirmedTech: ['Figma', 'Wireframing', 'UI Prototyping'],
      teamAndOwnership:
        'National platform owned by XETID with dedicated engineering, security, product, and operations teams. My role was limited to UI design proposals within that ecosystem.',
      screenshotNote:
        'Screenshots show the official enzona.net website and ENZONA APK (owned by XETID) and do not imply sole ownership of the live design.',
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
