import { ArrowRight, Check, CheckCircle2, Layers, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { DemoBanner, DemoSummaryFooter } from '@/components/ui/DemoChrome';
import { useLanguage } from '@/context/LanguageContext';
import { usePageMeta } from '@/hooks/usePageMeta';

type BillingCycle = 'monthly' | 'annual';

interface PlanItem {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly monthlyPrice: number;
  readonly annualPrice: number;
  readonly features: readonly string[];
  readonly cta: string;
  readonly highlighted?: boolean;
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

export default function SaasLandingDemo() {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [billing, setBilling] = useState<BillingCycle>('annual');
  const [seats, setSeats] = useState<number>(8);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [requestEmail, setRequestEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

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

  usePageMeta({
    title: isEn
      ? 'PlanFlow — SaaS Landing Page Demo | Edgar Betancourt'
      : 'PlanFlow — Demo Landing Page SaaS | Edgar Betancourt',
    description: isEn
      ? 'Interactive concept demo of PlanFlow, a SaaS landing page with responsive layout and monthly/annual pricing switcher.'
      : 'Demo interactiva conceptual de PlanFlow, una landing page SaaS con selector de precios mensual/anual y diseño responsive.',
    locale: isEn ? 'en_US' : 'es_ES',
    canonicalPath: '#/demo/saas-landing',
    robots: 'noindex, follow',
  });

  const features = isEn
    ? [
        {
          icon: Workflow,
          title: 'Visual operational flows',
          description:
            'Map approvals, handoffs, and dependencies in one clear board without burying rules in spreadsheets.',
        },
        {
          icon: Layers,
          title: 'Shared task context',
          description:
            'Keep briefs, status updates, and delivery checklists attached directly to each workflow stage.',
        },
        {
          icon: ShieldCheck,
          title: 'Role-based permissions',
          description:
            'Define who can draft, review, or approve work so teams move quickly with full accountability.',
        },
        {
          icon: Sparkles,
          title: 'Automated reminders',
          description:
            'Trigger timely notifications before bottlenecks delay launches or client commitments.',
        },
      ]
    : [
        {
          icon: Workflow,
          title: 'Flujos operativos visuales',
          description:
            'Organiza aprobaciones, entregables y dependencias en un tablero claro sin depender de hojas sueltas.',
        },
        {
          icon: Layers,
          title: 'Contexto centralizado',
          description:
            'Mantén instrucciones, estados y listas de verificación unidos a cada etapa del trabajo.',
        },
        {
          icon: ShieldCheck,
          title: 'Permisos por rol',
          description:
            'Define quién redacta, revisa o aprueba cada paso para avanzar rápido con trazabilidad.',
        },
        {
          icon: Sparkles,
          title: 'Recordatorios automáticos',
          description:
            'Avisa a tiempo antes de que un bloqueo frene lanzamientos o compromisos con clientes.',
        },
      ];

  const benefits = isEn
    ? [
        {
          title: 'Faster onboarding',
          detail: 'New team members understand active workflows from the first view without long manuals.',
        },
        {
          title: 'Clear weekly visibility',
          detail: 'Managers inspect stalled tasks and upcoming deadlines without requesting manual status slides.',
        },
        {
          title: 'Predictable pricing',
          detail: 'Transparent monthly or annual tiers with no hidden setup fees or forced annual lock-in.',
        },
      ]
    : [
        {
          title: 'Incorporación más rápida',
          detail: 'Cada nuevo integrante comprende los flujos activos desde el primer vistazo sin manuales extensos.',
        },
        {
          title: 'Visibilidad semanal clara',
          detail: 'Los responsables detectan bloqueos y próximas entregas sin pedir reportes manuales por chat.',
        },
        {
          title: 'Precios predecibles',
          detail: 'Planes transparentes mensuales o anuales sin costos ocultos de configuración ni permanencia forzada.',
        },
      ];

  const plans: readonly PlanItem[] = isEn
    ? [
        {
          id: 'starter',
          name: 'Starter',
          description: 'For independent operators and small teams standardizing core processes.',
          monthlyPrice: 15,
          annualPrice: 12,
          features: ['Up to 5 active members', '10 operational workflows', 'Email summaries', 'Basic export (CSV)'],
          cta: 'Choose Starter',
        },
        {
          id: 'team',
          name: 'Team',
          description: 'For growing product and operations teams coordinating multiple areas.',
          monthlyPrice: 36,
          annualPrice: 29,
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
          description: 'For multi-department companies requiring structured governance.',
          monthlyPrice: 79,
          annualPrice: 64,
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
          description: 'Para profesionales y equipos pequeños que ordenan sus procesos clave.',
          monthlyPrice: 15,
          annualPrice: 12,
          features: ['Hasta 5 miembros activos', '10 flujos operativos', 'Resúmenes por correo', 'Exportación CSV'],
          cta: 'Elegir Inicial',
        },
        {
          id: 'team',
          name: 'Equipo',
          description: 'Para equipos en crecimiento que coordinan varias áreas y aprobaciones.',
          monthlyPrice: 36,
          annualPrice: 29,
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
          description: 'Para empresas con múltiples departamentos y control documental.',
          monthlyPrice: 79,
          annualPrice: 64,
          features: [
            'Espacios ilimitados',
            'Cadenas de aprobación a medida',
            'Exportación de historial',
            'Sesión de arranque guiada',
          ],
          cta: 'Solicitar demo',
        },
      ];

  return (
    <div className="min-h-screen pt-24 pb-20 sm:pt-28">
      <DemoBanner
        isEn={isEn}
        caseStudyPath="/proyecto/planflow-saas"
        noteEs="Vista interactiva en cliente (sin backend real ni cobros)"
        noteEn="Interactive client-side preview (no live backend or billing)"
      />

      <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="mb-4 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
          PlanFlow · {isEn ? 'Operational Coordination' : 'Coordinación Operativa'}
        </p>
        <h1 className="mx-auto max-w-3xl text-3xl leading-tight font-bold tracking-tight text-balance text-slate-950 sm:text-5xl md:text-6xl dark:text-white">
          {isEn
            ? 'Turn scattered team workflows into one predictable system.'
            : 'Convierte flujos dispersos en un sistema claro y predecible.'}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {isEn
            ? 'PlanFlow keeps approvals, tasks, and delivery checkpoints aligned across product, design, and operations—without messy spreadsheets.'
            : 'PlanFlow alinea aprobaciones, tareas y hitos de entrega entre producto, diseño y operaciones sin perder información en chats o tablas sueltas.'}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('planflow-pricing')}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            <span>{isEn ? 'View pricing plans' : 'Ver planes y precios'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('planflow-features')}
            className="inline-flex min-h-[46px] cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {isEn ? 'Explore features' : 'Explorar funciones'}
          </button>
        </div>
      </section>

      <section
        id="planflow-features"
        className="mx-auto max-w-6xl border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-20 dark:border-slate-800"
      >
        <div className="mb-12 max-w-2xl">
          <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {isEn ? 'Capabilities' : 'Funciones'}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {isEn
              ? 'Built for clarity across every handoff'
              : 'Diseñado para dar claridad en cada traspaso'}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-20 dark:border-slate-800">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {isEn ? 'Benefits' : 'Ventajas'}
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
            {isEn
              ? 'Practical advantages from day one'
              : 'Ventajas concretas desde el primer día'}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="border-t-2 border-slate-200 pt-5 dark:border-slate-800"
            >
              <p className="mb-2 font-mono text-xs font-semibold text-blue-600 tabular-nums dark:text-blue-400">
                0{index + 1}
              </p>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                {benefit.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {benefit.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="planflow-pricing"
        className="mx-auto max-w-6xl border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-20 dark:border-slate-800"
      >
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
              {isEn ? 'Pricing' : 'Precios'}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {isEn ? 'Simple plans for every stage' : 'Planes claros para cada etapa'}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {isEn
                ? 'Switch between monthly and annual billing to compare demo pricing.'
                : 'Alterna entre facturación mensual y anual para comparar los precios de demostración.'}
            </p>
          </div>

          <fieldset
            aria-label={isEn ? 'Billing cycle' : 'Ciclo de facturación'}
            className="m-0 inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#111827]"
          >
            <button
              type="button"
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                billing === 'monthly'
                  ? 'bg-blue-600 text-white dark:bg-blue-500'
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
                  ? 'bg-blue-600 text-white dark:bg-blue-500'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {isEn ? 'Annual (-20%)' : 'Anual (-20%)'}
            </button>
          </fieldset>
        </div>

        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex-1">
            <label
              htmlFor="planflow-seats"
              className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-semibold text-slate-900 dark:text-white"
            >
              <span>{isEn ? 'Team size estimator' : 'Estimador de usuarios del equipo'}</span>
              <span className="font-mono text-xs text-blue-600 tabular-nums dark:text-blue-400">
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
              className="mt-2.5 h-2 w-full cursor-pointer accent-blue-600"
            />
          </div>
          <p className="font-mono text-xs text-slate-500 sm:text-right dark:text-slate-400">
            {isEn
              ? 'Totals below update live per tier.'
              : 'Los totales por plan se actualizan en tiempo real.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => {
            const price = billing === 'annual' ? plan.annualPrice : plan.monthlyPrice;
            const isSelected = selectedPlan === plan.id;
            return (
              <div
                key={plan.id}
                className={`flex flex-col rounded-2xl border p-7 transition-colors ${
                  plan.highlighted
                    ? 'border-blue-600 bg-white shadow-[0_12px_32px_-12px_rgba(37,99,235,0.22)] dark:border-blue-400 dark:bg-[#111827] dark:shadow-none'
                    : 'border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#111827]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                    {plan.name}
                  </h3>
                  {plan.highlighted && (
                    <span className="font-mono text-[11px] font-semibold text-blue-600 uppercase dark:text-blue-400">
                      {isEn ? 'Recommended' : 'Recomendado'}
                    </span>
                  )}
                </div>
                <p className="mt-2 min-h-[42px] text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {plan.description}
                </p>

                <div className="my-6 border-y border-slate-200 py-5 dark:border-slate-800">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-bold tracking-tight text-slate-950 tabular-nums dark:text-white">
                      ${price}
                    </span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      {isEn ? '/ user / mo' : '/ usuario / mes'}
                    </span>
                  </div>
                  <p className="mt-1.5 font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                    {isEn
                      ? `Est. $${price * seats}/mo for ${seats} ${seats === 1 ? 'user' : 'users'}`
                      : `Est. $${price * seats}/mes para ${seats} ${seats === 1 ? 'usuario' : 'usuarios'}`}
                  </p>
                </div>

                <ul className="mb-8 flex-1 space-y-3 text-sm text-slate-700 dark:text-slate-300">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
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
                  className={`min-h-[44px] w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    plan.highlighted
                      ? 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600'
                      : 'border border-slate-300 text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800'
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

        {selectedPlan && (
          <div className="mt-8 rounded-2xl border border-blue-200/90 bg-white p-6 dark:border-blue-900/60 dark:bg-[#111827]">
            {submittedEmail ? (
              <output aria-live="polite" className="flex flex-col items-center gap-2 text-center">
                <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <p className="text-sm font-semibold text-slate-950 dark:text-white">
                  {isEn
                    ? `Demo request simulated for ${plans.find((p) => p.id === selectedPlan)?.name ?? selectedPlan} (${billing === 'annual' ? 'annual' : 'monthly'}, ${seats} ${seats === 1 ? 'user' : 'users'}).`
                    : `Solicitud simulada para el plan ${plans.find((p) => p.id === selectedPlan)?.name ?? selectedPlan} (${billing === 'annual' ? 'anual' : 'mensual'}, ${seats} ${seats === 1 ? 'usuario' : 'usuarios'}).`}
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
                      ? `Request demo · ${plans.find((p) => p.id === selectedPlan)?.name ?? selectedPlan} (${billing === 'annual' ? 'annual' : 'monthly'}, ${seats} ${seats === 1 ? 'user' : 'users'})`
                      : `Solicitar demo · Plan ${plans.find((p) => p.id === selectedPlan)?.name ?? selectedPlan} (${billing === 'annual' ? 'anual' : 'mensual'}, ${seats} ${seats === 1 ? 'usuario' : 'usuarios'})`}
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
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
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
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  {isEn ? 'Send demo request' : 'Enviar solicitud demo'}
                </button>
              </form>
            )}
          </div>
        )}
      </section>

      <DemoSummaryFooter
        isEn={isEn}
        objectiveEs="Demostrar estructura de landing SaaS enfocada en claridad comercial, comparación transparente de planes y conversión sin fricción."
        objectiveEn="Demonstrate a SaaS landing layout built around clear value messaging, transparent pricing comparison, and low-friction conversion."
        featuresEs={[
          'Selector de ciclo mensual y anual (-20%)',
          'Estimador en tiempo real por cantidad de usuarios',
          'Selección de plan con formulario y validación en cliente',
        ]}
        featuresEn={[
          'Monthly and annual (-20%) billing switcher',
          'Real-time cost estimator by team size',
          'Plan selection with validated client-side request form',
        ]}
        stack={['React', 'TypeScript', 'Tailwind CSS', 'Figma']}
      />
    </div>
  );
}
