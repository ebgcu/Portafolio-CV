import {
  BarChart3,
  Calendar,
  Check,
  Columns3,
  LayoutDashboard,
  PieChart,
  TrendingUp,
} from 'lucide-react';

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
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#f7f8fc] via-white to-indigo-50/90 dark:from-[#070a12] dark:via-[#0d121f] dark:to-[#131a34] ${
          compact ? 'p-4' : 'p-6 sm:p-9'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-slate-800/80">
          <div className="flex items-center gap-1.5">
            <span className="flex h-4 w-4 items-center justify-center rounded bg-indigo-600 text-white dark:bg-indigo-500">
              <Columns3 className="h-2.5 w-2.5" />
            </span>
            <span className="text-[11px] font-bold tracking-tight text-slate-900 dark:text-white">
              PlanFlow
            </span>
          </div>
          <span className="font-mono text-[9px] font-semibold text-indigo-600 tabular-nums dark:text-indigo-400">
            68%
          </span>
        </div>

        <div className="my-2.5 h-1 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-800">
          <div className="h-full w-2/3 rounded-full bg-indigo-600 dark:bg-indigo-400" />
        </div>

        <div className="grid flex-1 grid-cols-3 gap-2">
          {[
            {
              title: isEn ? 'To do' : 'Pend.',
              dot: 'bg-slate-400',
              cards: ['PF-14', 'PF-18'],
            },
            {
              title: isEn ? 'Doing' : 'Curso',
              dot: 'bg-indigo-500',
              cards: ['PF-11', 'PF-16'],
            },
            {
              title: isEn ? 'Done' : 'Listo',
              dot: 'bg-emerald-500',
              cards: ['PF-09'],
            },
          ].map((col) => (
            <div
              key={col.title}
              className="rounded-lg bg-slate-100/80 p-1.5 dark:bg-slate-900/70"
            >
              <div className="mb-1.5 flex items-center gap-1">
                <span className={`h-1.5 w-1.5 rounded-full ${col.dot}`} />
                <span className="font-mono text-[8px] font-semibold text-slate-600 dark:text-slate-300">
                  {col.title}
                </span>
              </div>
              <div className="space-y-1">
                {col.cards.map((code) => (
                  <div
                    key={code}
                    className="rounded border border-slate-200/90 bg-white px-1.5 py-1.5 dark:border-slate-800 dark:bg-[#0d121f]"
                  >
                    <p className="font-mono text-[7px] text-slate-400">{code}</p>
                    <div className="mt-1 h-1 w-4/5 rounded bg-slate-200 dark:bg-slate-700" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between rounded-lg bg-slate-950 px-2.5 py-1.5 text-white dark:border dark:border-indigo-500/40 dark:bg-[#171e38]">
          <span className="font-mono text-[9px] text-indigo-300">
            {isEn ? 'Team · Recommended' : 'Equipo · Recomendado'}
          </span>
          <span className="font-mono text-[10px] font-bold tabular-nums">$29</span>
        </div>
      </div>
    );
  }

  if (variant === 'analytics') {
    return (
      <div
        aria-hidden="true"
        className={`relative flex h-full w-full overflow-hidden bg-[#f3f5f7] dark:bg-[#080c10] ${
          compact ? 'p-3.5' : 'p-5 sm:p-8'
        }`}
      >
        <div className="flex w-full overflow-hidden rounded-xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#0d131a]">
          {/* Mini Sidebar Rail */}
          <div className="flex w-9 shrink-0 flex-col items-center gap-2.5 border-r border-slate-200/80 bg-slate-50 py-3 dark:border-slate-800 dark:bg-[#0a0f15]">
            <span className="flex h-5 w-5 items-center justify-center rounded bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950">
              <TrendingUp className="h-3 w-3" />
            </span>
            <LayoutDashboard className="h-3 w-3 text-teal-600 dark:text-teal-400" />
            <BarChart3 className="h-3 w-3 text-slate-400 dark:text-slate-500" />
            <PieChart className="h-3 w-3 text-slate-400 dark:text-slate-500" />
          </div>

          {/* Main BI Body */}
          <div className="flex min-w-0 flex-1 flex-col justify-between p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold tracking-tight text-slate-950 dark:text-white">
                PulsePanel
              </span>
              <span className="font-mono text-[8px] font-semibold text-teal-700 dark:text-teal-400">
                7d · 30d · 90d
              </span>
            </div>

            <div className="my-2 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-slate-200/80 px-2 py-1.5 dark:border-slate-800">
                <p className="font-mono text-[8px] text-slate-500 dark:text-slate-400">
                  {isEn ? 'Revenue' : 'Ingresos'}
                </p>
                <p className={`font-bold text-slate-950 tabular-nums dark:text-white ${compact ? 'text-xs' : 'text-base'}`}>
                  $18,420
                </p>
              </div>
              <div className="rounded-lg border border-slate-200/80 px-2 py-1.5 dark:border-slate-800">
                <p className="font-mono text-[8px] text-slate-500 dark:text-slate-400">
                  {isEn ? 'Conversion' : 'Conversión'}
                </p>
                <p className={`font-bold text-teal-700 tabular-nums dark:text-teal-400 ${compact ? 'text-xs' : 'text-base'}`}>
                  4.2%
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 items-center gap-2 rounded-lg border border-slate-200/80 bg-slate-50/70 p-2 dark:border-slate-800 dark:bg-[#0a0f15]">
              {/* Mini Area/Line Chart */}
              <svg viewBox="0 0 120 48" className="col-span-2 h-11 w-full">
                <defs>
                  <linearGradient id="miniPulseGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0d9488" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 36 C20 30, 30 22, 48 26 C66 30, 78 12, 96 14 C106 15, 112 8, 120 6 L120 48 L0 48 Z"
                  fill="url(#miniPulseGrad)"
                />
                <path
                  d="M0 36 C20 30, 30 22, 48 26 C66 30, 78 12, 96 14 C106 15, 112 8, 120 6"
                  fill="none"
                  strokeWidth="2"
                  className="stroke-teal-600 dark:stroke-teal-400"
                />
                <path
                  d="M0 40 C24 38, 40 31, 60 34 C80 37, 98 24, 120 20"
                  fill="none"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  className="stroke-slate-400 dark:stroke-slate-500"
                />
              </svg>

              {/* Mini Donut Chart */}
              <svg viewBox="0 0 48 48" className="mx-auto h-11 w-11 -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="16"
                  fill="none"
                  strokeWidth="6"
                  strokeDasharray="58 100"
                  className="stroke-teal-600 dark:stroke-teal-400"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="16"
                  fill="none"
                  strokeWidth="6"
                  strokeDasharray="28 100"
                  strokeDashoffset="-58"
                  className="stroke-sky-600 dark:stroke-sky-400"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="16"
                  fill="none"
                  strokeWidth="6"
                  strokeDasharray="14 100"
                  strokeDashoffset="-86"
                  className="stroke-slate-400 dark:stroke-slate-500"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#faf9f6] dark:bg-[#0b110f] ${
        compact ? 'p-4' : 'p-6 sm:p-9'
      }`}
    >
      <div className="flex items-center justify-between border-b border-stone-200/90 pb-2 dark:border-emerald-950/70">
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-emerald-800 dark:text-emerald-400" />
          <span className="font-serif text-xs font-semibold text-stone-950 dark:text-stone-50">
            CitaClaro
          </span>
        </div>
        <span className="font-mono text-[9px] text-emerald-800 dark:text-emerald-400">
          {isEn ? 'Step 2 · Calendar' : 'Paso 2 · Agenda'}
        </span>
      </div>

      <div className="my-2.5 grid flex-1 grid-cols-12 gap-2.5">
        {/* Mini Monthly Calendar Grid */}
        <div className="col-span-7 rounded-xl border border-stone-200/90 bg-white p-2 dark:border-emerald-950/80 dark:bg-[#111916]">
          <p className="mb-1.5 font-serif text-[10px] font-semibold text-stone-900 dark:text-stone-100">
            {isEn ? 'Next Open Dates' : 'Próximas fechas'}
          </p>
          <div className="grid grid-cols-7 gap-0.5 text-center font-mono text-[7px] tabular-nums">
            {[
              1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
            ].map((day) => {
              const isSelected = day === 12;
              const isOff = day % 7 === 6 || day % 7 === 0;
              return (
                <div
                  key={day}
                  className={`flex h-4 items-center justify-center rounded ${
                    isSelected
                      ? 'bg-emerald-800 font-bold text-white dark:bg-emerald-500 dark:text-stone-950'
                      : isOff
                        ? 'text-stone-300 dark:text-stone-700'
                        : 'text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mini Slot List */}
        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-stone-200/90 bg-white p-2 dark:border-emerald-950/80 dark:bg-[#111916]">
          <p className="font-mono text-[8px] font-semibold text-stone-500 uppercase dark:text-stone-400">
            {isEn ? 'Times' : 'Horarios'}
          </p>
          <div className="space-y-1">
            {['09:00', '11:00', '15:00'].map((slot, idx) => (
              <div
                key={slot}
                className={`flex items-center justify-center gap-1 rounded py-1 font-mono text-[9px] font-semibold tabular-nums ${
                  idx === 1
                    ? 'bg-emerald-800 text-white dark:bg-emerald-500 dark:text-stone-950'
                    : 'bg-[#faf9f6] text-stone-700 dark:bg-[#16211d] dark:text-stone-300'
                }`}
              >
                {idx === 1 && <Check className="h-2.5 w-2.5" />}
                <span>{slot}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[9px] text-stone-500 dark:text-stone-400">
        <span className="font-medium text-stone-800 dark:text-stone-200">
          {isEn ? 'UX Screen Review · 30 min' : 'Revisión UX · 30 min'}
        </span>
        <span className="font-mono text-emerald-800 dark:text-emerald-400">CC-DEMO</span>
      </div>
    </div>
  );
}
