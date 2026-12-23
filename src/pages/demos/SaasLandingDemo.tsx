import {
  Activity,
  ArrowRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronRight,
  Columns3,
  Layers,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type FormEvent, useState } from 'react';
import { DemoBanner, DemoSummaryFooter } from '@/components/ui/DemoChrome';
import { useLanguage } from '@/context/LanguageContext';
import { usePageMeta } from '@/hooks/usePageMeta';

type BillingCycle = 'monthly' | 'annual';
type TaskStatus = 'todo' | 'doing' | 'done';
type MockupTab = 'board' | 'list' | 'activity';

interface PlanItem {
  readonly id: string;
  readonly name: string;
  readonly audience: string;
  readonly description: string;
  readonly monthlyPrice: number;
  readonly annualPrice: number;
  readonly limitSummary: string;
  readonly features: readonly string[];
  readonly cta: string;
  readonly highlighted?: boolean;
}

interface BoardTask {
  readonly id: string;
  readonly code: string;
  readonly titleEs: string;
  readonly titleEn: string;
  readonly areaEs: string;
  readonly areaEn: string;
  readonly owner: string;
  readonly initials: string;
  readonly avatarClass: string;
  readonly dueEs: string;
  readonly dueEn: string;
  readonly priority: 'high' | 'medium' | 'normal';
  readonly status: TaskStatus;
}

interface ActivityEntry {
  readonly id: string;
  readonly actor: string;
  readonly textEs: string;
  readonly textEn: string;
  readonly timeEs: string;
  readonly timeEn: string;
}

const INITIAL_TASKS: readonly BoardTask[] = [
  {
    id: 't1',
    code: 'PF-14',
    titleEs: 'Definir criterios de aprobación de diseño',
    titleEn: 'Define design approval criteria',
    areaEs: 'Diseño',
    areaEn: 'Design',
    owner: 'Sofía M.',
    initials: 'SM',
    avatarClass: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300',
    dueEs: 'Hoy',
    dueEn: 'Today',
    priority: 'high',
    status: 'todo',
  },
  {
    id: 't2',
    code: 'PF-18',
    titleEs: 'Documentar flujo de alta para clientes',
    titleEn: 'Document client onboarding checklist',
    areaEs: 'Operaciones',
    areaEn: 'Operations',
    owner: 'Diego R.',
    initials: 'DR',
    avatarClass: 'bg-sky-100 text-sky-700 dark:bg-sky-950/80 dark:text-sky-300',
    dueEs: 'Jue',
    dueEn: 'Thu',
    priority: 'medium',
    status: 'todo',
  },
  {
    id: 't3',
    code: 'PF-11',
    titleEs: 'Validar permisos del equipo editorial',
    titleEn: 'Review editorial team permissions',
    areaEs: 'Producto',
    areaEn: 'Product',
    owner: 'Camila P.',
    initials: 'CP',
    avatarClass: 'bg-violet-100 text-violet-700 dark:bg-violet-950/80 dark:text-violet-300',
    dueEs: 'Hoy',
    dueEn: 'Today',
    priority: 'high',
    status: 'doing',
  },
  {
    id: 't4',
    code: 'PF-16',
    titleEs: 'Revisar entregables del sprint semanal',
    titleEn: 'Audit weekly sprint deliverables',
    areaEs: 'Operaciones',
    areaEn: 'Operations',
    owner: 'Mateo L.',
    initials: 'ML',
    avatarClass: 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300',
    dueEs: 'Vie',
    dueEn: 'Fri',
    priority: 'medium',
    status: 'doing',
  },
  {
    id: 't5',
    code: 'PF-09',
    titleEs: 'Plantilla de seguimiento mensual lista',
    titleEn: 'Monthly review template finalized',
    areaEs: 'Producto',
    areaEn: 'Product',
    owner: 'Sofía M.',
    initials: 'SM',
    avatarClass: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300',
    dueEs: 'Listo',
    dueEn: 'Done',
    priority: 'normal',
    status: 'done',
  },
  {
    id: 't6',
    code: 'PF-12',
    titleEs: 'Alertas de bloqueo configuradas',
    titleEn: 'Blocker alert triggers configured',
    areaEs: 'Diseño',
    areaEn: 'Design',
    owner: 'Camila P.',
    initials: 'CP',
    avatarClass: 'bg-violet-100 text-violet-700 dark:bg-violet-950/80 dark:text-violet-300',
    dueEs: 'Listo',
    dueEn: 'Done',
    priority: 'normal',
    status: 'done',
  },
];

const INITIAL_ACTIVITY: readonly ActivityEntry[] = [
  {
    id: 'a1',
    actor: 'Camila P.',
    textEs: 'marcó PF-12 como aprobado',
    textEn: 'moved PF-12 to Approved',
    timeEs: 'Hace 14 min',
    timeEn: '14m ago',
  },
  {
    id: 'a2',
    actor: 'Mateo L.',
    textEs: 'actualizó la fecha de entrega en PF-16',
    textEn: 'updated due date on PF-16',
    timeEs: 'Hace 1 h',
    timeEn: '1h ago',
  },
  {
    id: 'a3',
    actor: 'Sofía M.',
    textEs: 'completó la revisión de PF-09',
    textEn: 'finished reviewing PF-09',
    timeEs: 'Hace 3 h',
    timeEn: '3h ago',
  },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

function nextStatus(status: TaskStatus): TaskStatus {
  if (status === 'todo') return 'doing';
  if (status === 'doing') return 'done';
  return 'todo';
}

function statusMeta(status: TaskStatus, isEn: boolean) {
  if (status === 'todo') {
    return {
      label: isEn ? 'To do' : 'Por hacer',
      dot: 'bg-slate-400 dark:bg-slate-500',
      action: isEn ? 'Start' : 'Iniciar',
    };
  }
  if (status === 'doing') {
    return {
      label: isEn ? 'In progress' : 'En curso',
      dot: 'bg-indigo-500 dark:bg-indigo-400',
      action: isEn ? 'Approve' : 'Aprobar',
    };
  }
  return {
    label: isEn ? 'Approved' : 'Aprobado',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
    action: isEn ? 'Reopen' : 'Reabrir',
  };
}

function priorityColor(priority: BoardTask['priority']) {
  if (priority === 'high') return 'bg-rose-500';
  if (priority === 'medium') return 'bg-amber-500';
  return 'bg-slate-300 dark:bg-slate-600';
}

export default function SaasLandingDemo() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [billing, setBilling] = useState<BillingCycle>('annual');
  const [seats, setSeats] = useState<number>(12);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [requestEmail, setRequestEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const [mockupTab, setMockupTab] = useState<MockupTab>('board');
  const [tasks, setTasks] = useState<readonly BoardTask[]>(INITIAL_TASKS);
  const [activity, setActivity] = useState<readonly ActivityEntry[]>(INITIAL_ACTIVITY);

  usePageMeta({
    title: isEn
      ? 'PlanFlow — SaaS Landing Page Demo | Edgar Betancourt'
      : 'PlanFlow — Demo Landing Page SaaS | Edgar Betancourt',
    description: isEn
      ? 'Interactive concept demo of PlanFlow, a SaaS product landing page with an interactive workflow board, pricing switcher, and team estimator.'
      : 'Demo interactiva conceptual de PlanFlow, una landing page SaaS con tablero interactivo, selector de precios y estimador de usuarios.',
    locale: isEn ? 'en_US' : 'es_ES',
    canonicalPath: '#/demo/saas-landing',
    robots: 'noindex, follow',
  });

  const handleAdvanceTask = (taskId: string) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;
    const updatedStatus = nextStatus(target.status);
    const meta = statusMeta(updatedStatus, false);
    const metaEn = statusMeta(updatedStatus, true);

    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: updatedStatus } : t)));
    setActivity((prev) => [
      {
        id: `${taskId}-${Date.now()}`,
        actor: target.owner,
        textEs: `movió ${target.code} a ${meta.label}`,
        textEn: `moved ${target.code} to ${metaEn.label}`,
        timeEs: 'Ahora',
        timeEn: 'Just now',
      },
      ...prev.slice(0, 4),
    ]);
  };

  const handleRequestDemo = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = requestEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError(
        isEn
          ? 'Please enter a valid work email address.'
          : 'Introduce un correo electrónico válido.',
      );
      return;
    }
    setEmailError('');
    setSubmittedEmail(cleaned);
  };

  const doneCount = tasks.filter((t) => t.status === 'done').length;
  const doingCount = tasks.filter((t) => t.status === 'doing').length;
  const todoCount = tasks.filter((t) => t.status === 'todo').length;
  const progressPct = Math.round(((doneCount + doingCount * 0.45) / tasks.length) * 100);

  const recommendedPlanId = seats <= 5 ? 'starter' : seats <= 25 ? 'team' : 'org';

  const features = isEn
    ? [
        {
          index: '01',
          icon: Workflow,
          title: 'Visual operational flows',
          description:
            'Map approvals, handoffs, and dependencies in one clear board instead of burying rules in spreadsheets and chat threads.',
          wide: true,
        },
        {
          index: '02',
          icon: Layers,
          title: 'Shared task context',
          description:
            'Keep briefs, status updates, and delivery checklists attached directly to each workflow stage.',
          wide: false,
        },
        {
          index: '03',
          icon: ShieldCheck,
          title: 'Role-based permissions',
          description:
            'Define who can draft, review, or approve work so cross-functional teams move faster with full accountability.',
          wide: false,
        },
        {
          index: '04',
          icon: Sparkles,
          title: 'Timely blocker alerts',
          description:
            'Notify the right owner before stalled approvals delay releases, sprints, or scheduled client commitments.',
          wide: true,
        },
      ]
    : [
        {
          index: '01',
          icon: Workflow,
          title: 'Flujos operativos visuales',
          description:
            'Organiza aprobaciones, entregables y dependencias en un tablero claro sin enterrar reglas en hojas sueltas o chats.',
          wide: true,
        },
        {
          index: '02',
          icon: Layers,
          title: 'Contexto centralizado',
          description:
            'Mantén instrucciones, estados y listas de verificación unidos directamente a cada etapa del trabajo.',
          wide: false,
        },
        {
          index: '03',
          icon: ShieldCheck,
          title: 'Permisos por rol',
          description:
            'Define quién redacta, revisa o aprueba cada paso para avanzar rápido con trazabilidad completa.',
          wide: false,
        },
        {
          index: '04',
          icon: Sparkles,
          title: 'Avisos ante bloqueos',
          description:
            'Notifica al responsable adecuado antes de que una revisión detenida frene lanzamientos o entregas clave.',
          wide: true,
        },
      ];

  const advantages = isEn
    ? [
        {
          num: '01',
          title: 'Shorter onboarding',
          detail: 'New team members understand active workflows from the first view without reading long manuals.',
        },
        {
          num: '02',
          title: 'Clear weekly visibility',
          detail: 'Team leads inspect stalled work and upcoming deadlines without chasing manual status messages.',
        },
        {
          num: '03',
          title: 'Predictable pricing',
          detail: 'Transparent monthly or annual tiers with no hidden setup fees or forced multi-year lock-in.',
        },
      ]
    : [
        {
          num: '01',
          title: 'Incorporación ágil',
          detail: 'Cada nuevo integrante entiende los flujos activos desde el primer vistazo sin manuales extensos.',
        },
        {
          num: '02',
          title: 'Visibilidad semanal clara',
          detail: 'Los responsables detectan bloqueos y próximas entregas sin pedir reportes manuales por chat.',
        },
        {
          num: '03',
          title: 'Precios predecibles',
          detail: 'Planes transparentes mensuales o anuales sin costos ocultos de configuración ni permanencia forzada.',
        },
      ];

  const plans: readonly PlanItem[] = isEn
    ? [
        {
          id: 'starter',
          name: 'Starter',
          audience: 'For small teams',
          description: 'Standardize core checklists and approvals for independent operators.',
          monthlyPrice: 15,
          annualPrice: 12,
          limitSummary: 'Up to 5 seats · 10 workflows',
          features: ['Up to 5 active members', '10 operational workflows', 'Email summaries', 'Basic export (CSV)'],
          cta: 'Choose Starter',
        },
        {
          id: 'team',
          name: 'Team',
          audience: 'For scaling operations',
          description: 'Coordinate product, design, and delivery across shared approval boards.',
          monthlyPrice: 36,
          annualPrice: 29,
          limitSummary: 'Up to 25 seats · Unlimited workflows',
          features: [
            'Up to 25 active members',
            'Unlimited workflows',
            'Role-based approvals',
            'Priority support queue',
          ],
          cta: 'Choose Team',
          highlighted: true,
        },
        {
          id: 'org',
          name: 'Organization',
          audience: 'For multi-department companies',
          description: 'Structured governance, custom approval chains, and audit history.',
          monthlyPrice: 79,
          annualPrice: 64,
          limitSummary: 'Unlimited workspaces · Audit export',
          features: [
            'Unlimited workspaces',
            'Custom approval chains',
            'Audit history export',
            'Dedicated onboarding session',
          ],
          cta: 'Request demo',
        },
      ]
    : [
        {
          id: 'starter',
          name: 'Inicial',
          audience: 'Para equipos pequeños',
          description: 'Estandariza listas y aprobaciones clave con orden desde el primer día.',
          monthlyPrice: 15,
          annualPrice: 12,
          limitSummary: 'Hasta 5 usuarios · 10 flujos',
          features: ['Hasta 5 miembros activos', '10 flujos operativos', 'Resúmenes por correo', 'Exportación CSV'],
          cta: 'Elegir Inicial',
        },
        {
          id: 'team',
          name: 'Equipo',
          audience: 'Para operaciones en crecimiento',
          description: 'Coordina producto, diseño y entregas en tableros compartidos de aprobación.',
          monthlyPrice: 36,
          annualPrice: 29,
          limitSummary: 'Hasta 25 usuarios · Flujos ilimitados',
          features: [
            'Hasta 25 miembros activos',
            'Flujos ilimitados',
            'Aprobaciones por rol',
            'Soporte prioritario',
          ],
          cta: 'Elegir Equipo',
          highlighted: true,
        },
        {
          id: 'org',
          name: 'Organización',
          audience: 'Para varias áreas o departamentos',
          description: 'Gobernanza estructurada, cadenas a medida e historial auditable.',
          monthlyPrice: 79,
          annualPrice: 64,
          limitSummary: 'Espacios ilimitados · Historial',
          features: [
            'Espacios ilimitados',
            'Cadenas de aprobación a medida',
            'Exportación de historial',
            'Sesión de arranque guiada',
          ],
          cta: 'Solicitar demo',
        },
      ];

  const columns: readonly { status: TaskStatus; label: string }[] = [
    { status: 'todo', label: isEn ? 'To do' : 'Por hacer' },
    { status: 'doing', label: isEn ? 'In progress' : 'En curso' },
    { status: 'done', label: isEn ? 'Approved' : 'Aprobado' },
  ];

  const selectedPlanObj = plans.find((p) => p.id === selectedPlan);

  return (
    <div className="min-h-screen bg-[#f7f8fc] pt-24 pb-20 sm:pt-28 dark:bg-[#070a12]">
      <DemoBanner
        isEn={isEn}
        accent="indigo"
        caseStudyPath="/proyecto/planflow-saas"
        noteEs="Vista interactiva en cliente (sin backend real ni cobros)"
        noteEn="Interactive client-side preview (no live backend or billing)"
      />

      {/* Product Sub-Nav */}
      <nav
        aria-label={isEn ? 'PlanFlow navigation' : 'Navegación de PlanFlow'}
        className="mx-auto mt-6 flex max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-[0_6px_16px_-6px_rgba(79,70,229,0.7)] dark:bg-indigo-500"
          >
            <Columns3 className="h-4 w-4" />
          </span>
          <span className="text-base font-bold tracking-tight text-slate-950 dark:text-white">
            PlanFlow
          </span>
        </div>

        <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 sm:flex dark:text-slate-400">
          <button
            type="button"
            onClick={() => scrollToSection('planflow-workspace')}
            className="cursor-pointer transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {isEn ? 'Workspace' : 'Tablero'}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('planflow-features')}
            className="cursor-pointer transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {isEn ? 'Capabilities' : 'Funciones'}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('planflow-pricing')}
            className="cursor-pointer transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            {isEn ? 'Pricing' : 'Precios'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('planflow-pricing')}
          className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
        >
          {isEn ? 'See plans' : 'Ver planes'}
        </button>
      </nav>

      {/* Atmospheric Hero */}
      <section className="relative overflow-hidden pt-9 pb-16 sm:pt-12 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[420px] max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.16),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.22),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
              {isEn ? 'Operational Coordination Workspace' : 'Coordinación Operativa para Equipos'}
            </p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.9rem)] leading-[1.08] font-bold tracking-[-0.03em] text-balance text-slate-950 dark:text-white">
              {isEn
                ? 'One clear workflow from brief to final approval.'
                : 'Un solo flujo claro desde el encargo hasta la aprobación.'}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
              {isEn
                ? 'PlanFlow keeps tasks, owners, progress, and handoffs visible across product, design, and operations—without chasing status updates across chats.'
                : 'PlanFlow mantiene tareas, responsables, progreso y entregas visibles entre producto, diseño y operaciones, sin perseguir estados en chats dispersos.'}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('planflow-pricing')}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(79,70,229,0.55)] transition-all hover:-translate-y-0.5 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:hover:text-slate-950"
              >
                <span>{isEn ? 'View pricing plans' : 'Ver planes y precios'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('planflow-workspace')}
                className="inline-flex min-h-[46px] cursor-pointer items-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-[#0f1626] dark:text-slate-200 dark:hover:border-indigo-500"
              >
                {isEn ? 'Try live board mockup' : 'Probar tablero interactivo'}
              </button>
            </div>
          </div>

          {/* Interactive Product Workspace Mockup */}
          <motion.div
            id="planflow-workspace"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_28px_70px_-30px_rgba(15,23,42,0.22)] dark:border-slate-800/90 dark:bg-[#0d121f] dark:shadow-[0_28px_70px_-28px_rgba(0,0,0,0.75)]"
          >
            {/* App Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/90 bg-slate-50/80 px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-[#0a0f1a]">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-900 dark:text-white">PlanFlow</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span className="text-slate-500 dark:text-slate-400">
                  {isEn ? 'Q2 Release Cycle' : 'Ciclo de Lanzamiento'}
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <span className="font-mono text-[11px] font-medium text-indigo-600 tabular-nums dark:text-indigo-400">
                  {progressPct}% {isEn ? 'complete' : 'completado'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <fieldset
                  aria-label={isEn ? 'Mockup view switcher' : 'Cambiar vista del tablero'}
                  className="m-0 inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-[#111827]"
                >
                  {(
                    [
                      { id: 'board', label: isEn ? 'Board' : 'Tablero', icon: Columns3 },
                      { id: 'list', label: isEn ? 'List' : 'Lista', icon: ListChecks },
                      { id: 'activity', label: isEn ? 'Activity' : 'Actividad', icon: Activity },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = mockupTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setMockupTab(tab.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          active
                            ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                            : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </fieldset>
              </div>
            </div>

            {/* Live Progress Track */}
            <div className="border-b border-slate-200/70 bg-white px-4 py-3 sm:px-6 dark:border-slate-800/80 dark:bg-[#0d121f]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <p className="text-slate-600 dark:text-slate-400">
                  {isEn
                    ? 'Click any task action below to move it across stages and watch progress update.'
                    : 'Pulsa la acción en cualquier tarea para avanzar su etapa y ver el progreso en vivo.'}
                </p>
                <div className="flex items-center gap-4 font-mono text-[11px] text-slate-600 tabular-nums dark:text-slate-400">
                  <span>
                    {todoCount} {isEn ? 'to do' : 'por hacer'}
                  </span>
                  <span>
                    {doingCount} {isEn ? 'in progress' : 'en curso'}
                  </span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {doneCount} {isEn ? 'approved' : 'aprobado'}
                  </span>
                </div>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <motion.div
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400"
                />
              </div>
            </div>

            {/* Mockup Body + Side Activity Column */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="p-4 sm:p-6 lg:col-span-9">
                <AnimatePresence mode="wait">
                  {mockupTab === 'board' && (
                    <motion.div
                      key="board"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 gap-4 md:grid-cols-3"
                    >
                      {columns.map((col) => {
                        const colTasks = tasks.filter((t) => t.status === col.status);
                        const meta = statusMeta(col.status, isEn);
                        return (
                          <div
                            key={col.status}
                            className="flex flex-col rounded-xl bg-slate-50/90 p-3 dark:bg-[#111827]/70"
                          >
                            <div className="mb-3 flex items-center justify-between px-1">
                              <div className="flex items-center gap-2">
                                <span aria-hidden="true" className={`h-2 w-2 rounded-full ${meta.dot}`} />
                                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                                  {col.label}
                                </span>
                              </div>
                              <span className="font-mono text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
                                {colTasks.length}
                              </span>
                            </div>

                            <div className="space-y-2.5">
                              {colTasks.length === 0 ? (
                                <p className="rounded-lg border border-dashed border-slate-200 px-3 py-5 text-center text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500">
                                  {isEn ? 'No tasks here' : 'Sin tareas aquí'}
                                </p>
                              ) : (
                                colTasks.map((task) => (
                                  <div
                                    key={task.id}
                                    className="rounded-lg border border-slate-200/90 bg-white p-3.5 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-[#0d121f] dark:hover:border-indigo-700/80"
                                  >
                                    <div className="flex items-center justify-between gap-2 text-[10px]">
                                      <span className="font-mono font-medium text-slate-400 dark:text-slate-500">
                                        {task.code} · {isEn ? task.areaEn : task.areaEs}
                                      </span>
                                      <span
                                        title={
                                          task.priority === 'high'
                                            ? isEn
                                              ? 'High priority'
                                              : 'Prioridad alta'
                                            : task.priority === 'medium'
                                              ? isEn
                                                ? 'Medium priority'
                                                : 'Prioridad media'
                                              : isEn
                                                ? 'Normal priority'
                                                : 'Prioridad normal'
                                        }
                                        className={`h-1.5 w-1.5 rounded-full ${priorityColor(task.priority)}`}
                                      />
                                    </div>

                                    <p className="mt-2 text-[13px] leading-snug font-semibold text-slate-900 dark:text-slate-100">
                                      {isEn ? task.titleEn : task.titleEs}
                                    </p>

                                    <div className="mt-3.5 flex items-center justify-between gap-2">
                                      <div className="flex items-center gap-2">
                                        <span
                                          className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${task.avatarClass}`}
                                        >
                                          {task.initials}
                                        </span>
                                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                          {isEn ? task.dueEn : task.dueEs}
                                        </span>
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() => handleAdvanceTask(task.id)}
                                        className="cursor-pointer font-mono text-[10px] font-semibold text-indigo-600 transition-colors hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-200"
                                      >
                                        {meta.action} →
                                      </button>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </motion.div>
                  )}

                  {mockupTab === 'list' && (
                    <motion.div
                      key="list"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-x-auto"
                    >
                      <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                            <th className="py-2.5 pr-4">{isEn ? 'ID' : 'Código'}</th>
                            <th className="py-2.5 pr-4">{isEn ? 'Task' : 'Tarea'}</th>
                            <th className="py-2.5 pr-4">{isEn ? 'Owner' : 'Responsable'}</th>
                            <th className="py-2.5 pr-4">{isEn ? 'Stage' : 'Etapa'}</th>
                            <th className="py-2.5 text-right">{isEn ? 'Action' : 'Acción'}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                          {tasks.map((task) => {
                            const meta = statusMeta(task.status, isEn);
                            return (
                              <tr key={task.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                                <td className="py-3 pr-4 font-mono text-slate-500 dark:text-slate-400">
                                  {task.code}
                                </td>
                                <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-slate-100">
                                  {isEn ? task.titleEn : task.titleEs}
                                </td>
                                <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                                  {task.owner}
                                </td>
                                <td className="py-3 pr-4">
                                  <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                                    <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                                    {meta.label}
                                  </span>
                                </td>
                                <td className="py-3 text-right">
                                  <button
                                    type="button"
                                    onClick={() => handleAdvanceTask(task.id)}
                                    className="cursor-pointer font-mono text-[11px] font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                                  >
                                    {meta.action} →
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </motion.div>
                  )}

                  {mockupTab === 'activity' && (
                    <motion.div
                      key="activity"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="divide-y divide-slate-200/80 dark:divide-slate-800/80"
                    >
                      {activity.map((entry) => (
                        <div key={entry.id} className="flex items-start justify-between gap-4 py-3.5 text-sm">
                          <div className="flex items-start gap-3">
                            <Bell className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                            <p className="text-slate-700 dark:text-slate-300">
                              <span className="font-semibold text-slate-950 dark:text-white">
                                {entry.actor}
                              </span>{' '}
                              {isEn ? entry.textEn : entry.textEs}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {isEn ? entry.timeEn : entry.timeEs}
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Live Activity Rail */}
              <aside className="border-t border-slate-200/90 bg-slate-50/50 p-4 sm:p-5 lg:col-span-3 lg:border-t-0 lg:border-l dark:border-slate-800 dark:bg-[#0a0f1a]/60">
                <p className="mb-3 font-mono text-[10px] font-bold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                  {isEn ? 'Recent activity' : 'Actividad reciente'}
                </p>
                <div className="space-y-4">
                  {activity.slice(0, 4).map((entry) => (
                    <div key={entry.id} className="text-xs leading-relaxed">
                      <p className="text-slate-700 dark:text-slate-300">
                        <span className="font-semibold text-slate-950 dark:text-white">
                          {entry.actor}
                        </span>{' '}
                        {isEn ? entry.textEn : entry.textEs}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {isEn ? entry.timeEn : entry.timeEs}
                      </p>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Asymmetric Bento Grid */}
      <section
        id="planflow-features"
        className="mx-auto max-w-6xl scroll-mt-24 border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-24 dark:border-slate-800/80"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
              {isEn ? 'Capabilities' : 'Funciones'}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-balance text-slate-950 sm:text-4xl dark:text-white">
              {isEn
                ? 'Built for clarity across every handoff'
                : 'Diseñado para dar claridad en cada traspaso'}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {isEn
              ? 'Structured primitives so teams spend less time updating spreadsheets and more time shipping.'
              : 'Herramientas claras para dedicar menos tiempo a actualizar hojas sueltas y más tiempo a avanzar.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 transition-colors hover:border-indigo-300 dark:border-slate-800 dark:bg-[#0d121f] dark:hover:border-indigo-700/70 ${
                  item.wide ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-medium text-slate-400 tabular-nums dark:text-slate-500">
                    {item.index}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Advantages Strip */}
      <section className="mx-auto max-w-6xl border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-20 dark:border-slate-800/80">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {advantages.map((adv) => (
            <div key={adv.num} className="space-y-3">
              <p className="font-mono text-xs font-semibold text-indigo-600 tabular-nums dark:text-indigo-400">
                {adv.num}
              </p>
              <h3 className="text-lg font-bold tracking-tight text-slate-950 dark:text-white">
                {adv.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {adv.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Spotlight */}
      <section
        id="planflow-pricing"
        className="mx-auto max-w-6xl scroll-mt-24 border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-24 dark:border-slate-800/80"
      >
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
              {isEn ? 'Pricing' : 'Precios'}
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {isEn ? 'Transparent plans as your team grows' : 'Planes transparentes según crece tu equipo'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {isEn
                ? 'Simulated pricing for demonstration. Toggle billing cycle and estimate monthly total by team size.'
                : 'Precios simulados para demostración. Alterna el ciclo de facturación y estima según el tamaño del equipo.'}
            </p>
          </div>

          <fieldset
            aria-label={isEn ? 'Billing cycle' : 'Ciclo de facturación'}
            className="m-0 inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0d121f]"
          >
            <button
              type="button"
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                billing === 'monthly'
                  ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {isEn ? 'Monthly' : 'Mensual'}
            </button>
            <button
              type="button"
              aria-pressed={billing === 'annual'}
              onClick={() => setBilling('annual')}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                billing === 'annual'
                  ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {isEn ? 'Annual (-20%)' : 'Anual (-20%)'}
            </button>
          </fieldset>
        </div>

        {/* Team Size Estimator Bar */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-y border-slate-200 py-5 sm:flex-row sm:items-center dark:border-slate-800">
          <div className="flex-1">
            <label
              htmlFor="planflow-seats"
              className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-semibold text-slate-900 dark:text-white"
            >
              <span>{isEn ? 'Team size estimator' : 'Estimador de usuarios del equipo'}</span>
              <span className="font-mono text-xs text-indigo-600 tabular-nums dark:text-indigo-400">
                {seats} {isEn ? (seats === 1 ? 'user' : 'users') : seats === 1 ? 'usuario' : 'usuarios'}
              </span>
            </label>
            <input
              id="planflow-seats"
              type="range"
              min={1}
              max={50}
              value={seats}
              onChange={(event) => setSeats(Number(event.target.value))}
              className="mt-2.5 h-2 w-full cursor-pointer accent-indigo-600 dark:accent-indigo-400"
            />
          </div>
          <p className="font-mono text-xs text-slate-600 sm:pl-6 sm:text-right dark:text-slate-400">
            {isEn ? 'Suggested tier: ' : 'Sugerido: '}
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              {plans.find((p) => p.id === recommendedPlanId)?.name}
            </span>
          </p>
        </div>

        {/* Pricing Cards with Elevated Recommended Tier */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const price = billing === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            const isSelected = selectedPlan === plan.id;
            const isRecommended = Boolean(plan.highlighted);

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border p-7 transition-transform duration-200 ${
                  isRecommended
                    ? 'border-indigo-500 bg-slate-950 text-white shadow-[0_28px_60px_-24px_rgba(79,70,229,0.5)] md:-my-3 md:py-10 dark:border-indigo-400/80 dark:bg-gradient-to-b dark:from-[#171e38] dark:to-[#0f1526]'
                    : 'border-slate-200/90 bg-white text-slate-950 dark:border-slate-800 dark:bg-[#0d121f] dark:text-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p
                      className={`font-mono text-[11px] font-medium ${
                        isRecommended ? 'text-indigo-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {plan.audience}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold tracking-tight">{plan.name}</h3>
                  </div>
                  {isRecommended && (
                    <span className="font-mono text-[10px] font-bold tracking-wider text-indigo-300 uppercase">
                      {isEn ? 'Recommended' : 'Recomendado'}
                    </span>
                  )}
                </div>

                <p
                  className={`mt-3 min-h-[42px] text-sm leading-relaxed ${
                    isRecommended ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {plan.description}
                </p>

                <div
                  className={`my-6 border-y py-5 ${
                    isRecommended ? 'border-white/15' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold tracking-tight tabular-nums">${price}</span>
                    <span
                      className={`text-sm ${
                        isRecommended ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {isEn ? '/ user / mo' : '/ usuario / mes'}
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 font-mono text-xs tabular-nums ${
                      isRecommended ? 'text-indigo-200' : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {isEn
                      ? `Est. $${price * seats}/mo for ${seats} ${seats === 1 ? 'user' : 'users'}`
                      : `Est. $${price * seats}/mes para ${seats} ${seats === 1 ? 'usuario' : 'usuarios'}`}
                  </p>
                </div>

                <p
                  className={`mb-4 font-mono text-[11px] font-semibold ${
                    isRecommended ? 'text-indigo-200' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {plan.limitSummary}
                </p>

                <ul
                  className={`mb-8 flex-1 space-y-3 text-sm ${
                    isRecommended ? 'text-slate-200' : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isRecommended ? 'text-indigo-300' : 'text-indigo-600 dark:text-indigo-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPlan(plan.id);
                    setSubmittedEmail(null);
                    setEmailError('');
                  }}
                  className={`min-h-[46px] w-full cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isRecommended
                      ? 'bg-indigo-500 text-white hover:bg-indigo-400'
                      : 'border border-slate-300 text-slate-900 hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:text-slate-100 dark:hover:border-indigo-500 dark:hover:bg-slate-800'
                  }`}
                >
                  {isSelected
                    ? isEn
                      ? 'Selected (demo)'
                      : 'Seleccionado (demo)'
                    : plan.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Simulated Request Form */}
        {selectedPlan && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-10 rounded-2xl border border-indigo-200/90 bg-white p-6 sm:p-7 dark:border-indigo-800/70 dark:bg-[#0d121f]"
          >
            {submittedEmail ? (
              <output aria-live="polite" className="flex flex-col items-center gap-2 text-center">
                <CheckCircle2 className="h-7 w-7 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <p className="text-base font-semibold text-slate-950 dark:text-white">
                  {isEn
                    ? `Demo request simulated for ${selectedPlanObj?.name ?? selectedPlan} (${billing === 'annual' ? 'annual' : 'monthly'}, ${seats} ${seats === 1 ? 'user' : 'users'}).`
                    : `Solicitud simulada para el plan ${selectedPlanObj?.name ?? selectedPlan} (${billing === 'annual' ? 'anual' : 'mensual'}, ${seats} ${seats === 1 ? 'usuario' : 'usuarios'}).`}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isEn
                    ? `No email was sent to ${submittedEmail} and no account or charge was created.`
                    : `No se envió correo a ${submittedEmail} ni se creó cuenta o cobro real.`}
                </p>
              </output>
            ) : (
              <form
                onSubmit={handleRequestDemo}
                noValidate
                className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
              >
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    {isEn
                      ? `Request demo · ${selectedPlanObj?.name ?? selectedPlan} (${billing === 'annual' ? 'annual' : 'monthly'}, ${seats} ${seats === 1 ? 'user' : 'users'})`
                      : `Solicitar demo · Plan ${selectedPlanObj?.name ?? selectedPlan} (${billing === 'annual' ? 'anual' : 'mensual'}, ${seats} ${seats === 1 ? 'usuario' : 'usuarios'})`}
                  </p>
                  <label
                    htmlFor="planflow-email"
                    className="mt-2 block text-xs font-medium text-slate-600 dark:text-slate-400"
                  >
                    {isEn ? 'Work email (simulated, not sent)' : 'Correo electrónico (simulado, no se envía)'}
                  </label>
                  <input
                    id="planflow-email"
                    type="email"
                    value={requestEmail}
                    onChange={(event) => {
                      setRequestEmail(event.target.value);
                      if (emailError) setEmailError('');
                    }}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? 'planflow-email-error' : undefined}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  {emailError && (
                    <p
                      id="planflow-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {emailError}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400"
                >
                  {isEn ? 'Send demo request' : 'Enviar solicitud demo'}
                </button>
              </form>
            )}
          </motion.div>
        )}
      </section>

      <DemoSummaryFooter
        isEn={isEn}
        accent="indigo"
        objectiveEs="Demostrar una landing SaaS de carácter comercial con mockup interactivo del producto, jerarquía tipográfica marcada y comparación clara de planes."
        objectiveEn="Demonstrate a commercial-grade SaaS landing page featuring an interactive product workspace mockup, strong typographic hierarchy, and transparent pricing."
        featuresEs={[
          'Tablero interactivo (Tablero / Lista / Actividad) con progreso y registro en vivo',
          'Selector de ciclo mensual y anual (-20%) con estimador por usuarios',
          'Plan recomendado destacado y solicitud con validación en cliente',
        ]}
        featuresEn={[
          'Interactive workspace mockup (Board / List / Activity) updating progress live',
          'Monthly and annual (-20%) billing switcher with live team estimator',
          'Highlighted recommended tier with validated client-side request form',
        ]}
        stack={['React', 'TypeScript', 'Tailwind CSS', 'Motion']}
      />
    </div>
  );
}
