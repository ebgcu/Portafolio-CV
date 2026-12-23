import {
  Activity,
  ArrowUpDown,
  BarChart3,
  DollarSign,
  LayoutDashboard,
  PieChart,
  ReceiptText,
  RotateCcw,
  Search,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';
import { type ComponentType, useState } from 'react';
import { DemoBanner, DemoSummaryFooter } from '@/components/ui/DemoChrome';
import { useLanguage } from '@/context/LanguageContext';
import { usePageMeta } from '@/hooks/usePageMeta';

type DateRange = '7d' | '30d' | '90d';
type ViewState = 'data' | 'loading' | 'empty';
type NavSection = 'overview' | 'trends' | 'channels' | 'transactions';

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

interface KpiItem {
  readonly id: string;
  readonly labelEs: string;
  readonly labelEn: string;
  readonly value: string;
  readonly delta: string;
  readonly prevValue: string;
  readonly spark: readonly number[];
  readonly icon: ComponentType<{ className?: string }>;
}

interface SeriesPoint {
  readonly labelEs: string;
  readonly labelEn: string;
  readonly value: number;
  readonly prev: number;
}

interface ChannelShare {
  readonly id: string;
  readonly labelEs: string;
  readonly labelEn: string;
  readonly pct: number;
  readonly revenue: string;
  readonly orders: number;
  readonly strokeClass: string;
  readonly dotClass: string;
}

interface RangeDataset {
  readonly kpis: readonly KpiItem[];
  readonly series: readonly SeriesPoint[];
  readonly channels: readonly ChannelShare[];
  readonly rows: readonly ActivityRow[];
}

const DATASETS: Record<DateRange, RangeDataset> = {
  '7d': {
    kpis: [
      {
        id: 'rev',
        labelEs: 'Ingresos demo',
        labelEn: 'Demo revenue',
        value: '$4,820',
        delta: '+6.4%',
        prevValue: '$4,530',
        spark: [34, 42, 38, 56, 68, 59, 64],
        icon: DollarSign,
      },
      {
        id: 'ord',
        labelEs: 'Pedidos demo',
        labelEn: 'Demo orders',
        value: '128',
        delta: '+4.1%',
        prevValue: '123',
        spark: [14, 18, 15, 22, 24, 18, 17],
        icon: ShoppingBag,
      },
      {
        id: 'cnv',
        labelEs: 'Conversión',
        labelEn: 'Conversion',
        value: '3.9%',
        delta: '+0.3 pts',
        prevValue: '3.6%',
        spark: [3.2, 3.5, 3.4, 3.8, 4.1, 3.9, 3.9],
        icon: TrendingUp,
      },
      {
        id: 'aov',
        labelEs: 'Ticket medio',
        labelEn: 'Average order',
        value: '$37.65',
        delta: '+2.2%',
        prevValue: '$36.84',
        spark: [35, 36, 36.2, 37.1, 38.2, 37.4, 37.65],
        icon: Activity,
      },
    ],
    series: [
      { labelEs: 'Lun', labelEn: 'Mon', value: 52, prev: 44 },
      { labelEs: 'Mar', labelEn: 'Tue', value: 64, prev: 53 },
      { labelEs: 'Mié', labelEn: 'Wed', value: 49, prev: 51 },
      { labelEs: 'Jue', labelEn: 'Thu', value: 78, prev: 62 },
      { labelEs: 'Vie', labelEn: 'Fri', value: 92, prev: 74 },
      { labelEs: 'Sáb', labelEn: 'Sat', value: 71, prev: 65 },
      { labelEs: 'Dom', labelEn: 'Sun', value: 66, prev: 58 },
    ],
    channels: [
      { id: 'web', labelEs: 'Web', labelEn: 'Web', pct: 54, revenue: '$2,602', orders: 69, strokeClass: 'stroke-teal-600 dark:stroke-teal-400', dotClass: 'bg-teal-600 dark:bg-teal-400' },
      { id: 'mobile', labelEs: 'Móvil', labelEn: 'Mobile', pct: 31, revenue: '$1,494', orders: 40, strokeClass: 'stroke-sky-600 dark:stroke-sky-400', dotClass: 'bg-sky-600 dark:bg-sky-400' },
      { id: 'direct', labelEs: 'Directo', labelEn: 'Direct', pct: 15, revenue: '$724', orders: 19, strokeClass: 'stroke-slate-400 dark:stroke-slate-500', dotClass: 'bg-slate-400 dark:bg-slate-500' },
    ],
    rows: [
      { id: '1', reference: 'DM-1042', channelEs: 'Web', channelEn: 'Web', status: 'completed', amount: '$142.00', dateEs: 'Hoy · 14:20', dateEn: 'Today · 14:20' },
      { id: '2', reference: 'DM-1041', channelEs: 'Móvil', channelEn: 'Mobile', status: 'completed', amount: '$89.50', dateEs: 'Hoy · 11:05', dateEn: 'Today · 11:05' },
      { id: '3', reference: 'DM-1040', channelEs: 'Web', channelEn: 'Web', status: 'pending', amount: '$210.00', dateEs: 'Ayer · 18:40', dateEn: 'Yesterday · 18:40' },
      { id: '4', reference: 'DM-1039', channelEs: 'Directo', channelEn: 'Direct', status: 'reviewed', amount: '$64.00', dateEs: 'Ayer · 09:15', dateEn: 'Yesterday · 09:15' },
      { id: '4b', reference: 'DM-1037', channelEs: 'Móvil', channelEn: 'Mobile', status: 'completed', amount: '$118.00', dateEs: 'Vie · 16:48', dateEn: 'Fri · 16:48' },
    ],
  },
  '30d': {
    kpis: [
      {
        id: 'rev',
        labelEs: 'Ingresos demo',
        labelEn: 'Demo revenue',
        value: '$18,420',
        delta: '+11.2%',
        prevValue: '$16,564',
        spark: [52, 58, 55, 68, 72, 86, 94],
        icon: DollarSign,
      },
      {
        id: 'ord',
        labelEs: 'Pedidos demo',
        labelEn: 'Demo orders',
        value: '486',
        delta: '+8.7%',
        prevValue: '447',
        spark: [62, 70, 68, 79, 82, 91, 95],
        icon: ShoppingBag,
      },
      {
        id: 'cnv',
        labelEs: 'Conversión',
        labelEn: 'Conversion',
        value: '4.2%',
        delta: '+0.5 pts',
        prevValue: '3.7%',
        spark: [3.6, 3.8, 3.7, 4.0, 4.1, 4.3, 4.2],
        icon: TrendingUp,
      },
      {
        id: 'aov',
        labelEs: 'Ticket medio',
        labelEn: 'Average order',
        value: '$37.90',
        delta: '+1.9%',
        prevValue: '$37.19',
        spark: [36.4, 37.0, 36.8, 37.5, 37.7, 38.1, 37.9],
        icon: Activity,
      },
    ],
    series: [
      { labelEs: 'S1', labelEn: 'W1', value: 58, prev: 49 },
      { labelEs: 'S2', labelEn: 'W2', value: 67, prev: 56 },
      { labelEs: 'S3', labelEn: 'W3', value: 61, prev: 58 },
      { labelEs: 'S4', labelEn: 'W4', value: 84, prev: 69 },
      { labelEs: 'S5', labelEn: 'W5', value: 76, prev: 71 },
      { labelEs: 'S6', labelEn: 'W6', value: 94, prev: 78 },
    ],
    channels: [
      { id: 'web', labelEs: 'Web', labelEn: 'Web', pct: 58, revenue: '$10,683', orders: 282, strokeClass: 'stroke-teal-600 dark:stroke-teal-400', dotClass: 'bg-teal-600 dark:bg-teal-400' },
      { id: 'mobile', labelEs: 'Móvil', labelEn: 'Mobile', pct: 28, revenue: '$5,158', orders: 136, strokeClass: 'stroke-sky-600 dark:stroke-sky-400', dotClass: 'bg-sky-600 dark:bg-sky-400' },
      { id: 'direct', labelEs: 'Directo', labelEn: 'Direct', pct: 14, revenue: '$2,579', orders: 68, strokeClass: 'stroke-slate-400 dark:stroke-slate-500', dotClass: 'bg-slate-400 dark:bg-slate-500' },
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
      {
        id: 'rev',
        labelEs: 'Ingresos demo',
        labelEn: 'Demo revenue',
        value: '$54,190',
        delta: '+14.8%',
        prevValue: '$47,204',
        spark: [40, 52, 58, 66, 74, 83, 96],
        icon: DollarSign,
      },
      {
        id: 'ord',
        labelEs: 'Pedidos demo',
        labelEn: 'Demo orders',
        value: '1,402',
        delta: '+12.1%',
        prevValue: '1,251',
        spark: [48, 56, 61, 72, 79, 88, 94],
        icon: ShoppingBag,
      },
      {
        id: 'cnv',
        labelEs: 'Conversión',
        labelEn: 'Conversion',
        value: '4.1%',
        delta: '+0.4 pts',
        prevValue: '3.7%',
        spark: [3.5, 3.6, 3.8, 3.9, 4.0, 4.2, 4.1],
        icon: TrendingUp,
      },
      {
        id: 'aov',
        labelEs: 'Ticket medio',
        labelEn: 'Average order',
        value: '$38.65',
        delta: '+2.4%',
        prevValue: '$37.74',
        spark: [36.8, 37.2, 37.6, 38.0, 38.2, 38.4, 38.65],
        icon: Activity,
      },
    ],
    series: [
      { labelEs: 'M1', labelEn: 'M1', value: 46, prev: 39 },
      { labelEs: 'M2', labelEn: 'M2', value: 62, prev: 51 },
      { labelEs: 'M3', labelEn: 'M3', value: 59, prev: 54 },
      { labelEs: 'M4', labelEn: 'M4', value: 74, prev: 61 },
      { labelEs: 'M5', labelEn: 'M5', value: 81, prev: 68 },
      { labelEs: 'M6', labelEn: 'M6', value: 96, prev: 79 },
    ],
    channels: [
      { id: 'web', labelEs: 'Web', labelEn: 'Web', pct: 52, revenue: '$28,179', orders: 729, strokeClass: 'stroke-teal-600 dark:stroke-teal-400', dotClass: 'bg-teal-600 dark:bg-teal-400' },
      { id: 'mobile', labelEs: 'Móvil', labelEn: 'Mobile', pct: 33, revenue: '$17,883', orders: 463, strokeClass: 'stroke-sky-600 dark:stroke-sky-400', dotClass: 'bg-sky-600 dark:bg-sky-400' },
      { id: 'direct', labelEs: 'Directo', labelEn: 'Direct', pct: 15, revenue: '$8,128', orders: 210, strokeClass: 'stroke-slate-400 dark:stroke-slate-500', dotClass: 'bg-slate-400 dark:bg-slate-500' },
    ],
    rows: [
      { id: '10', reference: 'DM-1042', channelEs: 'Web', channelEn: 'Web', status: 'completed', amount: '$142.00', dateEs: 'Mes 3', dateEn: 'Month 3' },
      { id: '11', reference: 'DM-0960', channelEs: 'Móvil', channelEn: 'Mobile', status: 'completed', amount: '$420.00', dateEs: 'Mes 3', dateEn: 'Month 3' },
      { id: '12', reference: 'DM-0891', channelEs: 'Web', channelEn: 'Web', status: 'reviewed', amount: '$175.00', dateEs: 'Mes 2', dateEn: 'Month 2' },
      { id: '13', reference: 'DM-0815', channelEs: 'Directo', channelEn: 'Direct', status: 'completed', amount: '$308.00', dateEs: 'Mes 1', dateEn: 'Month 1' },
      { id: '14', reference: 'DM-0784', channelEs: 'Directo', channelEn: 'Direct', status: 'pending', amount: '$156.00', dateEs: 'Mes 1', dateEn: 'Month 1' },
    ],
  },
};

function parseAmount(val: string) {
  return Number(val.replace(/[^0-9.]/g, '')) || 0;
}

function statusDotClass(status: ActivityRow['status']) {
  if (status === 'completed') return 'bg-teal-600 dark:bg-teal-400';
  if (status === 'pending') return 'bg-amber-500 dark:bg-amber-400';
  return 'bg-sky-600 dark:bg-sky-400';
}

function buildSparkPath(values: readonly number[], width = 84, height = 26): string {
  if (values.length === 0) return '';
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  return values
    .map((val, idx) => {
      const x = (idx / Math.max(values.length - 1, 1)) * width;
      const y = height - 3 - ((val - min) / span) * (height - 6);
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

function buildLinePoints(series: readonly SeriesPoint[], key: 'value' | 'prev', maxVal: number) {
  const left = 44;
  const right = 582;
  const top = 26;
  const bottom = 186;
  const count = Math.max(series.length - 1, 1);

  return series.map((pt, idx) => {
    const x = left + (idx / count) * (right - left);
    const y = bottom - (pt[key] / maxVal) * (bottom - top);
    return { x, y, pt };
  });
}

function buildSmoothPath(coords: readonly { x: number; y: number }[]): string {
  if (coords.length === 0) return '';
  const first = coords[0];
  if (!first) return '';
  if (coords.length === 1) return `M ${first.x} ${first.y}`;

  let d = `M ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  for (let i = 1; i < coords.length; i += 1) {
    const prev = coords[i - 1];
    const curr = coords[i];
    if (!prev || !curr) continue;
    const midX = (prev.x + curr.x) / 2;
    d += ` C ${midX.toFixed(1)} ${prev.y.toFixed(1)}, ${midX.toFixed(1)} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }
  return d;
}

function buildDonutSegments(channels: readonly ChannelShare[], radius: number) {
  const circumference = 2 * Math.PI * radius;
  return channels.map((ch, idx) => {
    const precedingPct = channels.slice(0, idx).reduce((sum, item) => sum + item.pct, 0);
    const segmentLength = (ch.pct / 100) * circumference;
    const dashOffset = -((precedingPct / 100) * circumference);
    return { ch, segmentLength, dashOffset, circumference };
  });
}

export default function AnalyticsDashboardDemo() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [navSection, setNavSection] = useState<NavSection>('overview');
  const [range, setRange] = useState<DateRange>('30d');
  const [viewState, setViewState] = useState<ViewState>('data');
  const [activePointIndex, setActivePointIndex] = useState<number | null>(null);
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null);
  const [activeChannelId, setActiveChannelId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<'all' | ActivityRow['status']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortDir, setSortDir] = useState<'none' | 'asc' | 'desc'>('none');

  usePageMeta({
    title: isEn
      ? 'PulsePanel — Analytics Dashboard Demo | Edgar Betancourt'
      : 'PulsePanel — Demo Dashboard de Analítica | Edgar Betancourt',
    description: isEn
      ? 'Interactive BI concept demo featuring sidebar navigation, sparkline KPIs, area/line, comparison bar, and donut SVG charts plus filterable ledger.'
      : 'Demo conceptual de analítica con barra lateral, KPIs con sparklines, gráficos SVG de área, barras y anillo, y tabla filtrable.',
    locale: isEn ? 'en_US' : 'es_ES',
    canonicalPath: '#/demo/analytics-dashboard',
    robots: 'noindex, follow',
  });

  const dataset = DATASETS[range];
  const maxValue = Math.max(...dataset.series.map((d) => Math.max(d.value, d.prev)), 100);
  const currentCoords = buildLinePoints(dataset.series, 'value', maxValue);
  const prevCoords = buildLinePoints(dataset.series, 'prev', maxValue);
  const currentPath = buildSmoothPath(currentCoords);
  const prevPath = buildSmoothPath(prevCoords);
  const lastCoord = currentCoords.at(-1);
  const firstCoord = currentCoords[0];
  const areaPath =
    currentPath && firstCoord && lastCoord
      ? `${currentPath} L ${lastCoord.x.toFixed(1)} 186 L ${firstCoord.x.toFixed(1)} 186 Z`
      : '';

  const activePoint =
    activePointIndex !== null ? dataset.series[activePointIndex] : undefined;
  const activePointCoord =
    activePointIndex !== null ? currentCoords[activePointIndex] : undefined;

  const activeBar =
    activeBarIndex !== null ? dataset.series[activeBarIndex] : undefined;

  const activeChannel = dataset.channels.find((ch) => ch.id === activeChannelId) ?? null;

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

  const visibleTotal = filteredRows.reduce((sum, row) => sum + parseAmount(row.amount), 0);

  const navItems: readonly {
    id: NavSection;
    label: string;
    icon: ComponentType<{ className?: string }>;
  }[] = [
    { id: 'overview', label: isEn ? 'Overview' : 'Resumen', icon: LayoutDashboard },
    { id: 'trends', label: isEn ? 'Trends' : 'Tendencias', icon: BarChart3 },
    { id: 'channels', label: isEn ? 'Channels' : 'Canales', icon: PieChart },
    { id: 'transactions', label: isEn ? 'Transactions' : 'Transacciones', icon: ReceiptText },
  ];

  const activeNavLabel = navItems.find((item) => item.id === navSection)?.label ?? '';

  const showAreaChart = navSection === 'overview' || navSection === 'trends';
  const showDonutChart = navSection === 'overview' || navSection === 'channels';
  const showComparisonBars = navSection === 'overview' || navSection === 'trends';
  const showLedger = navSection === 'overview' || navSection === 'transactions';

  // Donut SVG geometry
  const donutRadius = 56;
  const donutSegments = buildDonutSegments(dataset.channels, donutRadius);

  return (
    <div className="min-h-screen bg-[#f3f5f7] pt-24 pb-20 sm:pt-28 dark:bg-[#080c10]">
      <DemoBanner
        isEn={isEn}
        accent="teal"
        caseStudyPath="/proyecto/pulsepanel-analytics"
        noteEs="Todas las cifras y registros mostrados son simulados"
        noteEn="All metrics and records shown are simulated for demonstration"
      />

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10">
        {/* Software Shell Container */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-32px_rgba(15,23,42,0.18)] dark:border-slate-800/90 dark:bg-[#0d131a] dark:shadow-[0_28px_64px_-32px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-1 lg:grid-cols-[224px_minmax(0,1fr)]">
            {/* Sidebar Navigation */}
            <aside className="flex flex-col justify-between border-b border-slate-200/90 bg-slate-50/90 p-4 lg:border-r lg:border-b-0 lg:p-5 dark:border-slate-800/90 dark:bg-[#0a0f15]">
              <div>
                <div className="flex items-center justify-between lg:block">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950"
                    >
                      <TrendingUp className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold tracking-tight text-slate-950 dark:text-white">
                        PulsePanel
                      </p>
                      <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {isEn ? 'Concept Workspace' : 'Entorno Conceptual'}
                      </p>
                    </div>
                  </div>
                </div>

                <nav
                  aria-label={isEn ? 'Dashboard sections' : 'Secciones del panel'}
                  className="mt-4 grid grid-cols-2 gap-1.5 sm:flex sm:overflow-x-auto lg:mt-8 lg:flex-col lg:gap-1 lg:overflow-visible"
                >
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = navSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setNavSection(item.id)}
                        className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors lg:w-full lg:gap-2.5 ${
                          active
                            ? 'bg-teal-600/10 text-teal-800 dark:bg-teal-500/15 dark:text-teal-300'
                            : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-6 hidden border-t border-slate-200/90 pt-4 lg:block dark:border-slate-800/80">
                <p className="font-mono text-[10px] leading-relaxed text-slate-500 dark:text-slate-400">
                  {isEn
                    ? 'Simulated dataset · Local browser state only.'
                    : 'Datos simulados · Estado local en navegador.'}
                </p>
              </div>
            </aside>

            {/* Main Viewport */}
            <div className="min-w-0">
              {/* Top Header Bar */}
              <header className="flex flex-col justify-between gap-4 border-b border-slate-200/90 px-5 py-4 sm:px-7 md:flex-row md:items-center dark:border-slate-800/90">
                <div>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    PulsePanel / <span className="text-slate-900 dark:text-slate-200">{activeNavLabel}</span>
                  </p>
                  <h1 className="mt-0.5 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-white">
                    {navSection === 'overview' && (isEn ? 'Operations Overview' : 'Resumen Operativo')}
                    {navSection === 'trends' && (isEn ? 'Trends & Comparisons' : 'Tendencias y Comparativa')}
                    {navSection === 'channels' && (isEn ? 'Channel Distribution' : 'Distribución por Canal')}
                    {navSection === 'transactions' && (isEn ? 'Activity Ledger' : 'Registro de Transacciones')}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <fieldset
                    aria-label={isEn ? 'Date range filter' : 'Filtro por periodo'}
                    className="m-0 inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-[#0a0f15]"
                  >
                    {(['7d', '30d', '90d'] as const).map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={range === item}
                        onClick={() => {
                          setRange(item);
                          setActivePointIndex(null);
                          setActiveBarIndex(null);
                          setActiveChannelId(null);
                        }}
                        className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                          range === item
                            ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
                            : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </fieldset>

                  <fieldset
                    aria-label={isEn ? 'Simulate UI state' : 'Simular estado de interfaz'}
                    className="m-0 inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-[#0a0f15]"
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
                        className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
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

              {/* Viewport Body */}
              <div className="p-5 sm:p-7">
                {viewState === 'loading' && (
                  <div
                    aria-busy="true"
                    aria-label={isEn ? 'Loading simulated data' : 'Cargando datos simulados'}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 lg:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
                      {[0, 1, 2, 3].map((idx) => (
                        <div key={idx} className="h-28 animate-pulse bg-slate-100 dark:bg-[#111922]" />
                      ))}
                    </div>
                    <div className="h-64 animate-pulse rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#111922]" />
                    <div className="h-52 animate-pulse rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#111922]" />
                  </div>
                )}

                {viewState === 'empty' && (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-12 text-center sm:p-16 dark:border-slate-700 dark:bg-[#0a0f15]">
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
                        ? 'When an API returns zero items, a clear empty state explains what happened and offers one direct recovery action.'
                        : 'Cuando no existen datos disponibles, un estado vacío claro explica la situación y ofrece una acción directa.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setViewState('data')}
                      className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>{isEn ? 'Restore demo data' : 'Restaurar datos demo'}</span>
                    </button>
                  </div>
                )}

                {viewState === 'data' && (
                  <div className="space-y-8">
                    {/* Flat Hairline KPI Strip with Sparklines */}
                    <div className="grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200/90 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4 dark:divide-slate-800 dark:border-slate-800/90">
                      {dataset.kpis.map((kpi, idx) => {
                        const Icon = kpi.icon;
                        const sparkPath = buildSparkPath(kpi.spark);
                        return (
                          <div
                            key={kpi.id}
                            className={`flex flex-col justify-between bg-white p-5 dark:bg-[#0d131a] ${
                              idx >= 2 ? 'sm:border-t sm:border-slate-200 lg:border-t-0 dark:sm:border-slate-800' : ''
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                {isEn ? kpi.labelEn : kpi.labelEs}
                              </span>
                              <Icon className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                            </div>

                            <div className="mt-3 flex items-center justify-between gap-2">
                              <p className="text-2xl font-bold tracking-tight text-slate-950 tabular-nums dark:text-white">
                                {kpi.value}
                              </p>

                              <svg
                                width="76"
                                height="24"
                                viewBox="0 0 84 26"
                                aria-hidden="true"
                                className="shrink-0 overflow-visible"
                              >
                                <path
                                  d={sparkPath}
                                  fill="none"
                                  strokeWidth="1.75"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="stroke-teal-600 dark:stroke-teal-400"
                                />
                              </svg>
                            </div>

                            <p className="mt-2 font-mono text-[11px] whitespace-nowrap tabular-nums">
                              <span className="font-semibold text-teal-700 dark:text-teal-400">
                                {kpi.delta}
                              </span>{' '}
                              <span className="text-slate-500 dark:text-slate-400">
                                vs {kpi.prevValue}
                              </span>
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Area/Line Trend + Donut Channel Split */}
                    {(showAreaChart || showDonutChart) && (
                      <div
                        className={`grid grid-cols-1 gap-8 ${
                          showAreaChart && showDonutChart ? 'xl:grid-cols-12' : ''
                        }`}
                      >
                        {showAreaChart && (
                          <section
                            className={`border-t border-slate-200 pt-6 xl:border-t-0 xl:pt-0 dark:border-slate-800 ${
                              showDonutChart ? 'xl:col-span-8' : ''
                            }`}
                          >
                            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <h2 className="text-base font-bold text-slate-950 dark:text-white">
                                  {isEn
                                    ? 'Activity Trend vs Prior Period'
                                    : 'Tendencia de Actividad vs Periodo Anterior'}
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                  {isEn
                                    ? 'Hover, tap, or focus any point to compare simulated periods.'
                                    : 'Pasa el cursor, toca o enfoca cualquier punto para comparar.'}
                                </p>
                              </div>

                              <div className="flex items-center gap-4 font-mono text-[11px]">
                                <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                                  <span className="h-2 w-2 rounded-full bg-teal-600 dark:bg-teal-400" />
                                  {isEn ? 'Current' : 'Actual'}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                                  <span className="h-0.5 w-3 border-t border-dashed border-slate-400 dark:border-slate-500" />
                                  {isEn ? 'Previous' : 'Anterior'}
                                </span>
                              </div>
                            </div>

                            <div className="relative rounded-xl border border-slate-200/80 bg-slate-50/40 p-3 sm:p-4 dark:border-slate-800/80 dark:bg-[#0a0f15]/70">
                              <svg
                                viewBox="0 0 600 220"
                                role="img"
                                aria-label={
                                  isEn
                                    ? `Simulated area trend chart for ${range}`
                                    : `Gráfico de área simulado para ${range}`
                                }
                                className="h-56 w-full"
                              >
                                <defs>
                                  <linearGradient id="pulseAreaGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#0d9488" stopOpacity="0.22" />
                                    <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
                                  </linearGradient>
                                </defs>

                                {[0, 25, 50, 75, 100].map((tick) => {
                                  const y = 186 - (tick / 100) * 160;
                                  return (
                                    <g key={tick}>
                                      <line
                                        x1="44"
                                        x2="582"
                                        y1={y}
                                        y2={y}
                                        className="stroke-slate-200 dark:stroke-slate-800"
                                        strokeDasharray={tick === 0 ? undefined : '3 4'}
                                      />
                                      <text
                                        x="36"
                                        y={y + 4}
                                        textAnchor="end"
                                        className="fill-slate-400 font-mono text-[10px] dark:fill-slate-500"
                                      >
                                        {tick}
                                      </text>
                                    </g>
                                  );
                                })}

                                {areaPath && <path d={areaPath} fill="url(#pulseAreaGrad)" />}

                                {prevPath && (
                                  <path
                                    d={prevPath}
                                    fill="none"
                                    strokeWidth="1.5"
                                    strokeDasharray="4 4"
                                    className="stroke-slate-400 dark:stroke-slate-500"
                                  />
                                )}

                                {currentPath && (
                                  <path
                                    d={currentPath}
                                    fill="none"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    className="stroke-teal-600 dark:stroke-teal-400"
                                  />
                                )}

                                {activePointCoord && (
                                  <line
                                    x1={activePointCoord.x}
                                    x2={activePointCoord.x}
                                    y1="26"
                                    y2="186"
                                    className="stroke-teal-600/40 dark:stroke-teal-400/40"
                                    strokeDasharray="3 3"
                                  />
                                )}

                                {currentCoords.map(({ x, y, pt }, index) => {
                                  const isActive = activePointIndex === index;
                                  const label = isEn ? pt.labelEn : pt.labelEs;
                                  return (
                                    <g
                                      key={`${range}-${label}`}
                                      tabIndex={0}
                                      aria-label={`${label}: ${pt.value} vs ${pt.prev}`}
                                      onClick={() =>
                                        setActivePointIndex((prev) => (prev === index ? null : index))
                                      }
                                      onKeyDown={(event) => {
                                        if (event.key === 'Enter' || event.key === ' ') {
                                          event.preventDefault();
                                          setActivePointIndex((prev) => (prev === index ? null : index));
                                        }
                                      }}
                                      onMouseEnter={() => setActivePointIndex(index)}
                                      onMouseLeave={() => setActivePointIndex(null)}
                                      onFocus={() => setActivePointIndex(index)}
                                      onBlur={() => setActivePointIndex(null)}
                                      className="cursor-pointer outline-none"
                                    >
                                      <rect x={x - 24} y="20" width="48" height="175" fill="transparent" />
                                      <circle
                                        cx={x}
                                        cy={y}
                                        r={isActive ? 6 : 3.5}
                                        className={`transition-all ${
                                          isActive
                                            ? 'fill-teal-600 stroke-white stroke-2 dark:fill-teal-400 dark:stroke-slate-950'
                                            : 'fill-white stroke-teal-600 stroke-2 dark:fill-[#0a0f15] dark:stroke-teal-400'
                                        }`}
                                      />
                                      <text
                                        x={x}
                                        y="207"
                                        textAnchor="middle"
                                        className={`font-mono text-[11px] ${
                                          isActive
                                            ? 'fill-teal-700 font-bold dark:fill-teal-300'
                                            : 'fill-slate-500 dark:fill-slate-400'
                                        }`}
                                      >
                                        {label}
                                      </text>
                                    </g>
                                  );
                                })}
                              </svg>

                              {/* Live Detail Strip */}
                              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5 font-mono text-[11px] tabular-nums dark:border-slate-800/70">
                                {activePoint ? (
                                  <>
                                    <span className="font-semibold text-slate-900 dark:text-white">
                                      {isEn ? activePoint.labelEn : activePoint.labelEs}
                                    </span>
                                    <div className="flex items-center gap-4">
                                      <span className="text-teal-700 dark:text-teal-400">
                                        {isEn ? 'Current' : 'Actual'}: {activePoint.value} pts
                                      </span>
                                      <span className="text-slate-500 dark:text-slate-400">
                                        {isEn ? 'Previous' : 'Anterior'}: {activePoint.prev} pts
                                      </span>
                                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                                        {activePoint.value - activePoint.prev >= 0 ? '+' : ''}
                                        {activePoint.value - activePoint.prev}
                                      </span>
                                    </div>
                                  </>
                                ) : (
                                  <span className="text-slate-500 dark:text-slate-400">
                                    {range} ·{' '}
                                    {isEn
                                      ? 'Select or hover a data point for exact comparison'
                                      : 'Selecciona o señala un punto para ver la comparativa exacta'}
                                  </span>
                                )}
                              </div>
                            </div>
                          </section>
                        )}

                        {showDonutChart && (
                          <section
                            className={`border-t border-slate-200 pt-6 xl:border-t-0 xl:pt-0 dark:border-slate-800 ${
                              showAreaChart ? 'xl:col-span-4' : ''
                            }`}
                          >
                            <div className="mb-4">
                              <h2 className="text-base font-bold text-slate-950 dark:text-white">
                                {isEn ? 'Channel Distribution' : 'Distribución por Canal'}
                              </h2>
                              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                {isEn
                                  ? 'Tap a segment or row to inspect share.'
                                  : 'Toca un segmento o fila para ver el detalle.'}
                              </p>
                            </div>

                            <div className="flex flex-col items-center gap-5 rounded-xl border border-slate-200/80 bg-slate-50/40 p-5 sm:flex-row xl:flex-col dark:border-slate-800/80 dark:bg-[#0a0f15]/70">
                              <div className="relative h-36 w-36 shrink-0">
                                <svg viewBox="0 0 144 144" className="h-full w-full -rotate-90" role="img" aria-label={isEn ? 'Channel distribution donut chart' : 'Gráfico de anillo por canal'}>
                                  {donutSegments.map(({ ch, segmentLength, dashOffset, circumference }) => {
                                    const isHighlighted = !activeChannelId || activeChannelId === ch.id;
                                    return (
                                      <circle
                                        key={ch.id}
                                        cx="72"
                                        cy="72"
                                        r={donutRadius}
                                        fill="none"
                                        strokeWidth={activeChannelId === ch.id ? 18 : 14}
                                        strokeDasharray={`${segmentLength} ${circumference - segmentLength}`}
                                        strokeDashoffset={dashOffset}
                                        onClick={() =>
                                          setActiveChannelId((prev) => (prev === ch.id ? null : ch.id))
                                        }
                                        onMouseEnter={() => setActiveChannelId(ch.id)}
                                        onMouseLeave={() => setActiveChannelId(null)}
                                        className={`cursor-pointer transition-all ${ch.strokeClass} ${
                                          isHighlighted ? 'opacity-100' : 'opacity-30'
                                        }`}
                                      />
                                    );
                                  })}
                                </svg>
                                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                                  <span className="text-xl font-bold text-slate-950 tabular-nums dark:text-white">
                                    {activeChannel ? `${activeChannel.pct}%` : '100%'}
                                  </span>
                                  <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                                    {activeChannel
                                      ? isEn
                                        ? activeChannel.labelEn
                                        : activeChannel.labelEs
                                      : isEn
                                        ? 'All channels'
                                        : 'Total'}
                                  </span>
                                </div>
                              </div>

                              <div className="w-full space-y-2">
                                {dataset.channels.map((ch) => {
                                  const selected = activeChannelId === ch.id;
                                  return (
                                    <button
                                      key={ch.id}
                                      type="button"
                                      onClick={() =>
                                        setActiveChannelId((prev) => (prev === ch.id ? null : ch.id))
                                      }
                                      className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                                        selected
                                          ? 'bg-teal-50 dark:bg-teal-950/50'
                                          : 'hover:bg-slate-100 dark:hover:bg-slate-800/50'
                                      }`}
                                    >
                                      <span className="flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                                        <span className={`h-2 w-2 rounded-full ${ch.dotClass}`} />
                                        {isEn ? ch.labelEn : ch.labelEs}
                                      </span>
                                      <span className="font-mono tabular-nums">
                                        <span className="font-semibold text-slate-950 dark:text-white">
                                          {ch.revenue}
                                        </span>{' '}
                                        <span className="text-slate-500 dark:text-slate-400">
                                          ({ch.pct}%)
                                        </span>
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </section>
                        )}
                      </div>
                    )}

                    {/* Period Comparison Grouped Bar Chart */}
                    {showComparisonBars && (
                      <section className="border-t border-slate-200 pt-7 dark:border-slate-800">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h2 className="text-base font-bold text-slate-950 dark:text-white">
                              {isEn ? 'Period-over-Period Index (Bars)' : 'Comparativa entre Periodos (Barras)'}
                            </h2>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {isEn
                                ? 'Click or focus a bar pair to inspect exact simulated values.'
                                : 'Pulsa o enfoca cada grupo de barras para inspeccionar los valores.'}
                            </p>
                          </div>
                          <p className="font-mono text-xs font-semibold text-teal-700 tabular-nums dark:text-teal-400">
                            {activeBar
                              ? `${isEn ? activeBar.labelEn : activeBar.labelEs}: ${activeBar.value} vs ${activeBar.prev}`
                              : `${range} · ${isEn ? 'relative scale' : 'escala relativa'}`}
                          </p>
                        </div>

                        <div className="overflow-x-auto rounded-xl border border-slate-200/80 bg-slate-50/40 p-3 sm:p-4 dark:border-slate-800/80 dark:bg-[#0a0f15]/70">
                          <svg
                            viewBox="0 0 600 185"
                            role="img"
                            aria-label={isEn ? 'Grouped comparison bar chart' : 'Gráfico de barras comparativo'}
                            className="h-44 w-full min-w-[360px]"
                          >
                            {[0, 50, 100].map((tick) => {
                              const y = 148 - (tick / 100) * 124;
                              return (
                                <line
                                  key={tick}
                                  x1="28"
                                  x2="584"
                                  y1={y}
                                  y2={y}
                                  className="stroke-slate-200 dark:stroke-slate-800"
                                  strokeDasharray="3 4"
                                />
                              );
                            })}

                            {dataset.series.map((point, index) => {
                              const count = dataset.series.length;
                              const slotWidth = 532 / count;
                              const centerX = 40 + index * slotWidth + slotWidth / 2;
                              const barWidth = Math.min(24, slotWidth * 0.28);
                              const currH = Math.round((point.value / maxValue) * 124);
                              const prevH = Math.round((point.prev / maxValue) * 124);
                              const isActive = activeBarIndex === index;
                              const label = isEn ? point.labelEn : point.labelEs;

                              return (
                                <g
                                  key={`bar-${range}-${label}`}
                                  tabIndex={0}
                                  aria-label={`${label}: ${point.value} vs ${point.prev}`}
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
                                    x={centerX - barWidth - 3}
                                    y={148 - prevH}
                                    width={barWidth}
                                    height={prevH}
                                    rx="4"
                                    className="fill-slate-300 transition-colors dark:fill-slate-700"
                                  />
                                  <rect
                                    x={centerX + 3}
                                    y={148 - currH}
                                    width={barWidth}
                                    height={currH}
                                    rx="4"
                                    className={`transition-colors ${
                                      isActive
                                        ? 'fill-teal-700 dark:fill-teal-300'
                                        : 'fill-teal-600/85 hover:fill-teal-700 dark:fill-teal-500/80 dark:hover:fill-teal-300'
                                    }`}
                                  />
                                  <text
                                    x={centerX}
                                    y="170"
                                    textAnchor="middle"
                                    className={`font-mono text-[11px] ${
                                      isActive
                                        ? 'fill-teal-700 font-bold dark:fill-teal-300'
                                        : 'fill-slate-500 dark:fill-slate-400'
                                    }`}
                                  >
                                    {label}
                                  </text>
                                </g>
                              );
                            })}
                          </svg>
                        </div>
                      </section>
                    )}

                    {/* Channel Details Table in Channels view */}
                    {navSection === 'channels' && (
                      <section className="border-t border-slate-200 pt-7 dark:border-slate-800">
                        <h2 className="mb-4 text-base font-bold text-slate-950 dark:text-white">
                          {isEn ? 'Breakdown by Acquisition Channel' : 'Desglose por Canal de Origen'}
                        </h2>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-sm">
                            <thead>
                              <tr className="border-b border-slate-200 font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                                <th className="py-2.5 pr-4">{isEn ? 'Channel' : 'Canal'}</th>
                                <th className="py-2.5 pr-4 text-right">{isEn ? 'Share' : 'Cuota'}</th>
                                <th className="py-2.5 pr-4 text-right">{isEn ? 'Orders' : 'Pedidos'}</th>
                                <th className="py-2.5 text-right">{isEn ? 'Demo Revenue' : 'Ingresos Demo'}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
                              {dataset.channels.map((ch) => (
                                <tr key={ch.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                                  <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                                    <span className="inline-flex items-center gap-2">
                                      <span className={`h-2 w-2 rounded-full ${ch.dotClass}`} />
                                      {isEn ? ch.labelEn : ch.labelEs}
                                    </span>
                                  </td>
                                  <td className="py-3 pr-4 text-right font-mono text-xs text-slate-600 tabular-nums dark:text-slate-300">
                                    {ch.pct}%
                                  </td>
                                  <td className="py-3 pr-4 text-right font-mono text-xs text-slate-600 tabular-nums dark:text-slate-300">
                                    {ch.orders}
                                  </td>
                                  <td className="py-3 text-right font-mono text-xs font-semibold text-slate-950 tabular-nums dark:text-white">
                                    {ch.revenue}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    )}

                    {/* Upgraded Activity Ledger */}
                    {showLedger && (
                      <section className="border-t border-slate-200 pt-7 dark:border-slate-800">
                        <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                          <div>
                            <h2 className="text-base font-bold text-slate-950 dark:text-white">
                              {isEn ? 'Recent Demo Activity' : 'Actividad Reciente (Demo)'}
                            </h2>
                            <p className="font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                              {filteredRows.length}{' '}
                              {isEn ? 'visible records' : 'registros visibles'} ·{' '}
                              {isEn ? 'Sum' : 'Suma'}: ${visibleTotal.toFixed(2)}
                            </p>
                          </div>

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
                                  isEn
                                    ? 'Filter by reference or channel'
                                    : 'Filtrar por referencia o canal'
                                }
                                placeholder={
                                  isEn ? 'Search ref or channel...' : 'Buscar ref. o canal...'
                                }
                                className="w-44 rounded-lg border border-slate-300 bg-white py-1.5 pr-2.5 pl-8 text-xs text-slate-900 focus:border-teal-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40 dark:border-slate-700 dark:bg-[#0a0f15] dark:text-slate-100"
                              />
                            </div>

                            <fieldset
                              aria-label={isEn ? 'Filter by status' : 'Filtrar por estado'}
                              className="m-0 inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-[#0a0f15]"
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
                                      ? 'bg-teal-600 text-white dark:bg-teal-500 dark:text-slate-950'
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
                              <tr className="border-y border-slate-200 bg-slate-50/70 font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:bg-[#0a0f15]/70 dark:text-slate-400">
                                <th className="px-4 py-2.5">{isEn ? 'Reference' : 'Referencia'}</th>
                                <th className="px-4 py-2.5">{isEn ? 'Channel' : 'Canal'}</th>
                                <th className="px-4 py-2.5">{isEn ? 'Status' : 'Estado'}</th>
                                <th className="px-4 py-2.5">{isEn ? 'Period' : 'Periodo'}</th>
                                <th className="px-4 py-2.5 text-right">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setSortDir((prev) =>
                                        prev === 'none' ? 'desc' : prev === 'desc' ? 'asc' : 'none',
                                      )
                                    }
                                    aria-label={isEn ? 'Sort by amount' : 'Ordenar por importe'}
                                    className="inline-flex cursor-pointer items-center gap-1 uppercase hover:text-teal-700 dark:hover:text-teal-400"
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
                                    className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400"
                                  >
                                    <p>
                                      {isEn
                                        ? 'No demo records match the current filter.'
                                        : 'Ningún registro coincide con el filtro actual.'}
                                    </p>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSearchQuery('');
                                        setStatusFilter('all');
                                      }}
                                      className="mt-3 cursor-pointer text-xs font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-400"
                                    >
                                      {isEn ? 'Clear filters' : 'Limpiar filtros'}
                                    </button>
                                  </td>
                                </tr>
                              ) : (
                                filteredRows.map((row) => (
                                  <tr
                                    key={row.id}
                                    className="h-11 transition-colors hover:bg-slate-50/90 dark:hover:bg-slate-800/30"
                                  >
                                    <td className="px-4 py-2.5 font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                                      {row.reference}
                                    </td>
                                    <td className="px-4 py-2.5 text-xs text-slate-600 dark:text-slate-300">
                                      {isEn ? row.channelEn : row.channelEs}
                                    </td>
                                    <td className="px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                                      <span className="inline-flex items-center gap-2">
                                        <span
                                          aria-hidden="true"
                                          className={`h-1.5 w-1.5 rounded-full ${statusDotClass(row.status)}`}
                                        />
                                        {statusLabel(row.status)}
                                      </span>
                                    </td>
                                    <td className="px-4 py-2.5 text-xs text-slate-500 dark:text-slate-400">
                                      {isEn ? row.dateEn : row.dateEs}
                                    </td>
                                    <td className="px-4 py-2.5 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                                      {row.amount}
                                    </td>
                                  </tr>
                                ))
                              )}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <DemoSummaryFooter
        isEn={isEn}
        accent="teal"
        objectiveEs="Demostrar arquitectura de software analítico con barra lateral navegable, KPIs con tendencias, múltiples gráficos SVG interactivos y tabla filtrable."
        objectiveEn="Demonstrate an analytical BI shell with sidebar navigation, trend KPIs with sparklines, multiple interactive SVG charts, and a filterable ledger."
        featuresEs={[
          'Navegación lateral funcional (Resumen / Tendencias / Canales / Transacciones)',
          'Gráficos SVG de área con comparativa, barras agrupadas y anillo interactivo',
          'Tabla con búsqueda, filtro por estado, orden por importe y estados de carga/vacío',
        ]}
        featuresEn={[
          'Working sidebar navigation (Overview / Trends / Channels / Transactions)',
          'Interactive area trend, comparison bar, and channel distribution donut charts',
          'Searchable, filterable, sortable table plus loading and empty UI states',
        ]}
        stack={['React', 'TypeScript', 'Tailwind CSS', 'SVG']}
      />
    </div>
  );
}
