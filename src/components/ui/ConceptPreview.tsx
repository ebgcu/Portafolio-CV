import { Calendar, Check, TrendingUp } from 'lucide-react';

interface ConceptPreviewProps {
  variant: 'saas' | 'analytics' | 'booking';
  compact?: boolean;
  isEn?: boolean;
}

export function ConceptPreview({
  variant,
  compact = true,
  isEn = false,
}: ConceptPreviewProps) {
  if (variant === 'saas') {
    return (
      <div
        aria-hidden="true"
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/70 dark:from-[#0f172a] dark:via-[#0b1120] dark:to-[#102042] ${
          compact ? 'p-5' : 'p-7 sm:p-10'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-slate-800/80">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-600 dark:bg-blue-400" />
            <span className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-100">
              PlanFlow
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500 dark:text-slate-400">
            <span>{isEn ? 'Features' : 'Funciones'}</span>
            <span>·</span>
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {isEn ? 'Pricing' : 'Planes'}
            </span>
          </div>
        </div>

        <div className="my-4 space-y-2.5">
          <p className="font-mono text-[10px] tracking-widest text-blue-600 uppercase dark:text-blue-400">
            {isEn ? 'Monthly / Annual Toggle' : 'Mensual / Anual'}
          </p>
          <p
            className={`max-w-xs font-bold tracking-tight text-slate-900 dark:text-white ${
              compact ? 'text-base leading-snug' : 'text-2xl leading-tight sm:text-3xl'
            }`}
          >
            {isEn
              ? 'Organize team operations from one clear workspace.'
              : 'Coordina la operación de tu equipo en un solo lugar.'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            { name: isEn ? 'Starter' : 'Inicial', price: '$12', active: false },
            { name: isEn ? 'Team' : 'Equipo', price: '$29', active: true },
            { name: isEn ? 'Org' : 'Empresa', price: '$64', active: false },
          ].map((tier) => (
            <div
              key={tier.name}
              className={`rounded-xl border p-2.5 transition-colors ${
                tier.active
                  ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-400 dark:bg-blue-500'
                  : 'border-slate-200 bg-white/90 text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-100'
              }`}
            >
              <p
                className={`font-mono text-[10px] ${
                  tier.active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {tier.name}
              </p>
              <p className={`mt-1 font-bold tabular-nums ${compact ? 'text-sm' : 'text-lg'}`}>
                {tier.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'analytics') {
    const bars = [38, 56, 44, 72, 61, 86, 68];
    return (
      <div
        aria-hidden="true"
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100/80 dark:from-[#0f172a] dark:via-[#0b1120] dark:to-[#0f1c33] ${
          compact ? 'p-5' : 'p-7 sm:p-10'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
            <span className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-100">
              PulsePanel
            </span>
          </div>
          <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <span>7d</span>
            <span className="text-blue-600 dark:text-blue-400">30d</span>
            <span>90d</span>
          </div>
        </div>

        <div className="my-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-slate-200 bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-900/70">
            <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
              {isEn ? 'Demo revenue' : 'Ingresos demo'}
            </p>
            <p className={`mt-0.5 font-bold tabular-nums text-slate-900 dark:text-white ${compact ? 'text-sm' : 'text-xl'}`}>
              $18,420
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white/90 p-2.5 dark:border-slate-800 dark:bg-slate-900/70">
            <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
              {isEn ? 'Conversion' : 'Conversión'}
            </p>
            <p className={`mt-0.5 font-bold tabular-nums text-blue-600 dark:text-blue-400 ${compact ? 'text-sm' : 'text-xl'}`}>
              4.2%
            </p>
          </div>
        </div>

        <div className="flex items-end gap-1.5 rounded-xl border border-slate-200 bg-white/90 p-3 dark:border-slate-800 dark:bg-slate-900/70">
          {bars.map((height, idx) => (
            <div key={idx} className="flex flex-1 flex-col items-center justify-end">
              <div
                style={{ height: `${Math.round((height / 100) * (compact ? 56 : 96))}px` }}
                className={`w-full rounded-t-sm ${
                  idx === 5
                    ? 'bg-blue-600 dark:bg-blue-400'
                    : 'bg-blue-200 dark:bg-blue-900/80'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50/50 dark:from-[#0f172a] dark:via-[#0b1120] dark:to-[#0c2128] ${
        compact ? 'p-5' : 'p-7 sm:p-10'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          <span className="font-mono text-[11px] font-semibold text-slate-800 dark:text-slate-100">
            CitaClaro
          </span>
        </div>
        <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
          {isEn ? 'Step 3 of 4' : 'Paso 3 de 4'}
        </span>
      </div>

      <div className="my-3 flex gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            className={`h-1 flex-1 rounded-full ${
              step <= 3 ? 'bg-blue-600 dark:bg-blue-400' : 'bg-slate-200 dark:bg-slate-800'
            }`}
          />
        ))}
      </div>

      <div className="space-y-2 rounded-xl border border-slate-200 bg-white/95 p-3 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-900 dark:text-white">
            {isEn ? 'UX Strategy Session' : 'Sesión de Estrategia UX'}
          </span>
          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
            45 min
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {['09:30', '11:00', '14:30'].map((slot, idx) => (
            <div
              key={slot}
              className={`flex items-center justify-center gap-1 rounded-lg border py-1.5 font-mono text-[10px] font-medium ${
                idx === 1
                  ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-400 dark:bg-blue-500'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
              }`}
            >
              {idx === 1 && <Check className="h-2.5 w-2.5" />}
              <span>{slot}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
