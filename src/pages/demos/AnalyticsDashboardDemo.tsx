import { ArrowUpDown, RotateCcw, Search } from 'lucide-react';
import { useState } from 'react';
import { DemoBanner, DemoSummaryFooter } from '@/components/ui/DemoChrome';
import { useLanguage } from '@/context/LanguageContext';
import { usePageMeta } from '@/hooks/usePageMeta';

type DateRange = '7d' | '30d' | '90d';
type ViewState = 'data' | 'loading' | 'empty';

interface ActivityRow {
  readonly id: string;
  readonly reference: string;
  readonly channelEs: string;
  readonly channelEn: string;
  readonly status: 'completed' | 'pending' | 'reviewed';
  readonly amount: string;
  readonly dateEs: string;
  readonly dateEn: string;
}

interface RangeDataset {
  readonly kpis: readonly {
    readonly labelEs: string;
    readonly labelEn: string;
    readonly value: string;
    readonly delta: string;
  }[];
  readonly series: readonly { readonly labelEs: string; readonly labelEn: string; readonly value: number }[];
  readonly rows: readonly ActivityRow[];
}

const DATASETS: Record<DateRange, RangeDataset> = {
  '7d': {
    kpis: [
      { labelEs: 'Ingresos demo', labelEn: 'Demo revenue', value: '$4,820', delta: '+6.4%' },
      { labelEs: 'Pedidos demo', labelEn: 'Demo orders', value: '128', delta: '+4.1%' },
      { labelEs: 'Tasa de conversión', labelEn: 'Conversion rate', value: '3.9%', delta: '+0.3 pts' },
      { labelEs: 'Ticket promedio', labelEn: 'Average order', value: '$37.65', delta: '+2.2%' },
    ],
    series: [
      { labelEs: 'L', labelEn: 'Mon', value: 52 },
      { labelEs: 'M', labelEn: 'Tue', value: 64 },
      { labelEs: 'X', labelEn: 'Wed', value: 49 },
      { labelEs: 'J', labelEn: 'Thu', value: 78 },
      { labelEs: 'V', labelEn: 'Fri', value: 92 },
      { labelEs: 'S', labelEn: 'Sat', value: 71 },
      { labelEs: 'D', labelEn: 'Sun', value: 66 },
    ],
    rows: [
      { id: '1', reference: 'DM-1042', channelEs: 'Web', channelEn: 'Web', status: 'completed', amount: '$142.00', dateEs: 'Hoy · 14:20', dateEn: 'Today · 14:20' },
      { id: '2', reference: 'DM-1041', channelEs: 'Móvil', channelEn: 'Mobile', status: 'completed', amount: '$89.50', dateEs: 'Hoy · 11:05', dateEn: 'Today · 11:05' },
      { id: '3', reference: 'DM-1040', channelEs: 'Web', channelEn: 'Web', status: 'pending', amount: '$210.00', dateEs: 'Ayer · 18:40', dateEn: 'Yesterday · 18:40' },
      { id: '4', reference: 'DM-1039', channelEs: 'Directo', channelEn: 'Direct', status: 'reviewed', amount: '$64.00', dateEs: 'Ayer · 09:15', dateEn: 'Yesterday · 09:15' },
    ],
  },
  '30d': {
    kpis: [
      { labelEs: 'Ingresos demo', labelEn: 'Demo revenue', value: '$18,420', delta: '+11.2%' },
      { labelEs: 'Pedidos demo', labelEn: 'Demo orders', value: '486', delta: '+8.7%' },
      { labelEs: 'Tasa de conversión', labelEn: 'Conversion rate', value: '4.2%', delta: '+0.5 pts' },
      { labelEs: 'Ticket promedio', labelEn: 'Average order', value: '$37.90', delta: '+1.9%' },
    ],
    series: [
      { labelEs: 'S1', labelEn: 'W1', value: 58 },
      { labelEs: 'S2', labelEn: 'W2', value: 67 },
      { labelEs: 'S3', labelEn: 'W3', value: 61 },
      { labelEs: 'S4', labelEn: 'W4', value: 84 },
      { labelEs: 'S5', labelEn: 'W5', value: 76 },
      { labelEs: 'S6', labelEn: 'W6', value: 94 },
    ],
    rows: [
      { id: '5', reference: 'DM-1042', channelEs: 'Web', channelEn: 'Web', status: 'completed', amount: '$142.00', dateEs: 'Sem 6', dateEn: 'Week 6' },
      { id: '6', reference: 'DM-1028', channelEs: 'Móvil', channelEn: 'Mobile', status: 'completed', amount: '$315.00', dateEs: 'Sem 5', dateEn: 'Week 5' },
      { id: '7', reference: 'DM-1019', channelEs: 'Web', channelEn: 'Web', status: 'reviewed', amount: '$188.00', dateEs: 'Sem 4', dateEn: 'Week 4' },
      { id: '8', reference: 'DM-1007', channelEs: 'Directo', channelEn: 'Direct', status: 'pending', amount: '$96.50', dateEs: 'Sem 3', dateEn: 'Week 3' },
      { id: '9', reference: 'DM-0994', channelEs: 'Web', channelEn: 'Web', status: 'completed', amount: '$244.00', dateEs: 'Sem 2', dateEn: 'Week 2' },
    ],
  },
  '90d': {
    kpis: [
      { labelEs: 'Ingresos demo', labelEn: 'Demo revenue', value: '$54,190', delta: '+14.8%' },
      { labelEs: 'Pedidos demo', labelEn: 'Demo orders', value: '1,402', delta: '+12.1%' },
      { labelEs: 'Tasa de conversión', labelEn: 'Conversion rate', value: '4.1%', delta: '+0.4 pts' },
      { labelEs: 'Ticket promedio', labelEn: 'Average order', value: '$38.65', delta: '+2.4%' },
    ],
    series: [
      { labelEs: 'M1', labelEn: 'M1', value: 46 },
      { labelEs: 'M2', labelEn: 'M2', value: 62 },
      { labelEs: 'M3', labelEn: 'M3', value: 59 },
      { labelEs: 'M4', labelEn: 'M4', value: 74 },
      { labelEs: 'M5', labelEn: 'M5', value: 81 },
      { labelEs: 'M6', labelEn: 'M6', value: 96 },
    ],
    rows: [
      { id: '10', reference: 'DM-1042', channelEs: 'Web', channelEn: 'Web', status: 'completed', amount: '$142.00', dateEs: 'Mes 3', dateEn: 'Month 3' },
      { id: '11', reference: 'DM-0960', channelEs: 'Móvil', channelEn: 'Mobile', status: 'completed', amount: '$420.00', dateEs: 'Mes 3', dateEn: 'Month 3' },
      { id: '12', reference: 'DM-0891', channelEs: 'Web', channelEn: 'Web', status: 'reviewed', amount: '$175.00', dateEs: 'Mes 2', dateEn: 'Month 2' },
      { id: '13', reference: 'DM-0815', channelEs: 'Directo', channelEn: 'Direct', status: 'completed', amount: '$308.00', dateEs: 'Mes 1', dateEn: 'Month 1' },
    ],
  },
};

function statusClasses(status: ActivityRow['status']) {
  if (status === 'completed') {
    return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300';
  }
  if (status === 'pending') {
    return 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300';
  }
  return 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300';
}

function parseAmount(val: string) {
  return Number(val.replace(/[^0-9.]/g, '')) || 0;
}

export default function AnalyticsDashboardDemo() {
  const { language } = useLanguage();
  const isEn = language === 'en';
  const [range, setRange] = useState<DateRange>('30d');
  const [viewState, setViewState] = useState<ViewState>('data');
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | ActivityRow['status']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortDir, setSortDir] = useState<'none' | 'asc' | 'desc'>('none');

  usePageMeta({
    title: isEn
      ? 'PulsePanel — Analytics Dashboard Demo | Edgar Betancourt'
      : 'PulsePanel — Demo Dashboard de Analítica | Edgar Betancourt',
    description: isEn
      ? 'Interactive concept demo of PulsePanel featuring KPI cards, SVG chart, date filters, loading skeleton, and empty state.'
      : 'Demo interactiva conceptual de PulsePanel con KPIs, gráfico SVG, filtros por fecha y estados de carga y vacío.',
    locale: isEn ? 'en_US' : 'es_ES',
    canonicalPath: '#/demo/analytics-dashboard',
    robots: 'noindex, follow',
  });

  const dataset = DATASETS[range];
  const maxValue = Math.max(...dataset.series.map((d) => d.value), 100);
  const activeBar = activeBarIndex !== null ? dataset.series[activeBarIndex] : undefined;

  const statusLabel = (status: ActivityRow['status']) => {
    if (status === 'completed') return isEn ? 'Completed' : 'Completado';
    if (status === 'pending') return isEn ? 'Pending' : 'Pendiente';
    return isEn ? 'Reviewed' : 'Revisado';
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredRows = dataset.rows
    .filter((row) => statusFilter === 'all' || row.status === statusFilter)
    .filter((row) => {
      if (!normalizedQuery) return true;
      const channel = (isEn ? row.channelEn : row.channelEs).toLowerCase();
      return (
        row.reference.toLowerCase().includes(normalizedQuery) ||
        channel.includes(normalizedQuery)
      );
    })
    .toSorted((a, b) => {
      if (sortDir === 'none') return 0;
      const diff = parseAmount(a.amount) - parseAmount(b.amount);
      return sortDir === 'asc' ? diff : -diff;
    });

  return (
    <div className="min-h-screen pt-24 pb-20 sm:pt-28">
      <DemoBanner
        isEn={isEn}
        caseStudyPath="/proyecto/pulsepanel-analytics"
        noteEs="Todas las cifras y registros mostrados son simulados"
        noteEn="All metrics and records shown are simulated for demonstration"
      />

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-12">
        <header className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-1.5 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
              PulsePanel · {isEn ? 'Concept Analytics' : 'Analítica Conceptual'}
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {isEn ? 'Operations Overview' : 'Resumen Operativo'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <fieldset
              aria-label={isEn ? 'Date range filter' : 'Filtro por periodo'}
              className="m-0 inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#111827]"
            >
              {(['7d', '30d', '90d'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={range === item}
                  onClick={() => {
                    setRange(item);
                    setActiveBarIndex(null);
                  }}
                  className={`cursor-pointer rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    range === item
                      ? 'bg-blue-600 text-white dark:bg-blue-500'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {item}
                </button>
              ))}
            </fieldset>

            <fieldset
              aria-label={isEn ? 'Simulate UI state' : 'Simular estado de interfaz'}
              className="m-0 inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#111827]"
            >
              {(
                [
                  { id: 'data', label: isEn ? 'Data' : 'Datos' },
                  { id: 'loading', label: isEn ? 'Loading' : 'Cargando' },
                  { id: 'empty', label: isEn ? 'Empty' : 'Vacío' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={viewState === item.id}
                  onClick={() => setViewState(item.id)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    viewState === item.id
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </fieldset>
          </div>
        </header>

        {viewState === 'loading' && (
          <div
            aria-busy="true"
            aria-label={isEn ? 'Loading simulated data' : 'Cargando datos simulados'}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-slate-200/70 dark:border-slate-800 dark:bg-slate-800/60"
                />
              ))}
            </div>
            <div className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-slate-200/70 dark:border-slate-800 dark:bg-slate-800/60" />
            <div className="h-56 animate-pulse rounded-2xl border border-slate-200 bg-slate-200/70 dark:border-slate-800 dark:bg-slate-800/60" />
          </div>
        )}

        {viewState === 'empty' && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center sm:p-16 dark:border-slate-700 dark:bg-[#111827]">
            <p className="font-mono text-xs font-semibold tracking-widest text-slate-500 uppercase dark:text-slate-400">
              {isEn ? 'Empty state preview' : 'Vista de estado vacío'}
            </p>
            <h2 className="mt-3 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
              {isEn
                ? 'No records match this date range'
                : 'No hay registros para este periodo'}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
              {isEn
                ? 'When an API returns zero items, a clear empty state explains what happened and offers one direct action.'
                : 'Cuando no existen datos disponibles, un estado vacío claro explica la situación y ofrece una acción directa.'}
            </p>
            <button
              type="button"
              onClick={() => setViewState('data')}
              className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{isEn ? 'Restore demo data' : 'Restaurar datos demo'}</span>
            </button>
          </div>
        )}

        {viewState === 'data' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {dataset.kpis.map((kpi) => (
                <div
                  key={kpi.labelEn}
                  className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {isEn ? kpi.labelEn : kpi.labelEs}
                  </p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-slate-950 tabular-nums sm:text-3xl dark:text-white">
                    {kpi.value}
                  </p>
                  <p className="mt-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {kpi.delta} {isEn ? 'vs prior' : 'vs anterior'}
                  </p>
                </div>
              ))}
            </div>

            <section className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111827]">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                    {isEn ? 'Activity Index (SVG)' : 'Índice de Actividad (SVG)'}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {isEn
                      ? 'Hover, tap, or focus a bar to inspect its simulated value.'
                      : 'Pasa el cursor, toca o enfoca una barra para ver el valor simulado.'}
                  </p>
                </div>
                <p className="font-mono text-xs font-semibold text-blue-600 tabular-nums dark:text-blue-400">
                  {activeBar
                    ? `${isEn ? activeBar.labelEn : activeBar.labelEs}: ${activeBar.value} pts`
                    : `${range} · ${isEn ? 'relative scale' : 'escala relativa'}`}
                </p>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 600 220"
                  role="img"
                  aria-label={
                    isEn
                      ? `Simulated evolution chart for the last ${range}`
                      : `Gráfico de evolución simulado para los últimos ${range}`
                  }
                  className="h-52 w-full min-w-[360px]"
                >
                  {[0, 50, 100].map((tick) => {
                    const y = 180 - (tick / 100) * 145;
                    return (
                      <line
                        key={tick}
                        x1="28"
                        x2="584"
                        y1={y}
                        y2={y}
                        className="stroke-slate-200 dark:stroke-slate-800"
                        strokeDasharray="4 4"
                      />
                    );
                  })}

                  {dataset.series.map((point, index) => {
                    const count = dataset.series.length;
                    const slotWidth = 532 / count;
                    const barWidth = Math.min(48, slotWidth * 0.58);
                    const x = 40 + index * slotWidth + (slotWidth - barWidth) / 2;
                    const barHeight = Math.round((point.value / maxValue) * 145);
                    const y = 180 - barHeight;
                    const isActive = activeBarIndex === index;
                    const pointLabel = isEn ? point.labelEn : point.labelEs;

                    return (
                      <g
                        key={`${range}-${pointLabel}`}
                        tabIndex={0}
                        aria-label={`${pointLabel}: ${point.value} pts`}
                        onClick={() =>
                          setActiveBarIndex((prev) => (prev === index ? null : index))
                        }
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            setActiveBarIndex((prev) => (prev === index ? null : index));
                          }
                        }}
                        onMouseEnter={() => setActiveBarIndex(index)}
                        onMouseLeave={() => setActiveBarIndex(null)}
                        onFocus={() => setActiveBarIndex(index)}
                        onBlur={() => setActiveBarIndex(null)}
                        className="cursor-pointer outline-none"
                      >
                        <rect
                          x={x}
                          y={y}
                          width={barWidth}
                          height={barHeight}
                          rx="6"
                          className={`transition-colors ${
                            isActive
                              ? 'fill-blue-600 stroke-blue-700 stroke-2 dark:fill-blue-400 dark:stroke-white'
                              : 'fill-blue-200 hover:fill-blue-500 dark:fill-blue-900/90 dark:hover:fill-blue-400'
                          }`}
                        />
                        <text
                          x={x + barWidth / 2}
                          y="204"
                          textAnchor="middle"
                          className="fill-slate-500 font-mono text-[12px] dark:fill-slate-400"
                        >
                          {pointLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:px-6 dark:border-slate-800">
                <h2 className="text-lg font-bold text-slate-950 dark:text-white">
                  {isEn ? 'Recent Demo Activity' : 'Actividad Reciente (Demo)'}
                </h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      aria-label={
                        isEn ? 'Filter by reference or channel' : 'Filtrar por referencia o canal'
                      }
                      placeholder={isEn ? 'Search ref or channel...' : 'Buscar ref. o canal...'}
                      className="w-44 rounded-lg border border-slate-300 bg-white py-1.5 pr-2.5 pl-8 text-xs text-slate-900 focus:border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <fieldset
                    aria-label={isEn ? 'Filter by status' : 'Filtrar por estado'}
                    className="m-0 inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-900"
                  >
                    {(
                      [
                        { id: 'all', label: isEn ? 'All' : 'Todos' },
                        { id: 'completed', label: isEn ? 'Completed' : 'Completado' },
                        { id: 'pending', label: isEn ? 'Pending' : 'Pendiente' },
                        { id: 'reviewed', label: isEn ? 'Reviewed' : 'Revisado' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={statusFilter === opt.id}
                        onClick={() => setStatusFilter(opt.id)}
                        className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          statusFilter === opt.id
                            ? 'bg-blue-600 text-white dark:bg-blue-500'
                            : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </fieldset>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                      <th className="px-5 py-3 sm:px-6">{isEn ? 'Reference' : 'Referencia'}</th>
                      <th className="px-4 py-3">{isEn ? 'Channel' : 'Canal'}</th>
                      <th className="px-4 py-3">{isEn ? 'Status' : 'Estado'}</th>
                      <th className="px-4 py-3">{isEn ? 'Period' : 'Periodo'}</th>
                      <th className="px-5 py-3 text-right sm:px-6">
                        <button
                          type="button"
                          onClick={() =>
                            setSortDir((prev) =>
                              prev === 'none' ? 'desc' : prev === 'desc' ? 'asc' : 'none',
                            )
                          }
                          aria-label={isEn ? 'Sort by amount' : 'Ordenar por importe'}
                          className="inline-flex cursor-pointer items-center gap-1 uppercase hover:text-blue-600 dark:hover:text-blue-400"
                        >
                          <span>{isEn ? 'Amount' : 'Importe'}</span>
                          <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                    {filteredRows.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-5 py-8 text-center text-sm text-slate-500 dark:text-slate-400"
                        >
                          {isEn
                            ? 'No demo records match the current filter.'
                            : 'Ningún registro coincide con el filtro actual.'}
                        </td>
                      </tr>
                    ) : (
                      filteredRows.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30">
                          <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-900 sm:px-6 dark:text-slate-100">
                            {row.reference}
                          </td>
                          <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">
                            {isEn ? row.channelEn : row.channelEs}
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${statusClasses(row.status)}`}
                            >
                              {statusLabel(row.status)}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-xs text-slate-500 dark:text-slate-400">
                            {isEn ? row.dateEn : row.dateEs}
                          </td>
                          <td className="px-5 py-3.5 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums sm:px-6 dark:text-slate-100">
                            {row.amount}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </div>

      <DemoSummaryFooter
        isEn={isEn}
        objectiveEs="Demostrar jerarquía visual de KPIs, estados de carga y vacío, visualización SVG accesible y filtrado real en paneles operativos."
        objectiveEn="Demonstrate KPI visual hierarchy, loading and empty states, accessible SVG visualization, and real filtering for operational dashboards."
        featuresEs={[
          'Filtros por periodo (7d / 30d / 90d) y simulación de carga/vacío',
          'Gráfico SVG interactivo con toque, cursor y teclado',
          'Tabla con búsqueda, filtro por estado y orden por importe',
        ]}
        featuresEn={[
          'Date-range filters (7d / 30d / 90d) plus loading/empty states',
          'Interactive SVG chart supporting tap, hover, and keyboard',
          'Table with search, status filter, and amount sorting',
        ]}
        stack={['React', 'TypeScript', 'Tailwind CSS', 'SVG']}
      />
    </div>
  );
}
