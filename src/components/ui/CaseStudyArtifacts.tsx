import type { ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Component,
  GitBranch,
  Home,
  LayoutGrid,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  User,
} from 'lucide-react';

interface CaseStudyArtifactsProps {
  readonly variant: 'encuentra' | 'nova';
  readonly isEn: boolean;
}

interface ColorToken {
  readonly name: string;
  readonly hex: string;
  readonly swatchClass: string;
  readonly usage: string;
}

interface FlowNode {
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly detail: string;
  readonly accent?: boolean;
}

const ENCUENTRA_TOKENS: readonly ColorToken[] = [
  {
    name: 'Brand / Primary',
    hex: '#0B6EF3',
    swatchClass: 'bg-[#0B6EF3]',
    usage: 'CTA, tabs activos, foco',
  },
  {
    name: 'Canvas / Dark',
    hex: '#0B1120',
    swatchClass: 'bg-[#0B1120] border border-slate-700',
    usage: 'Superficie principal dark',
  },
  {
    name: 'Surface / Card',
    hex: '#111A2E',
    swatchClass: 'bg-[#111A2E] border border-slate-700',
    usage: 'Tarjetas y consola admin',
  },
  {
    name: 'Canvas / Light',
    hex: '#F8FAFC',
    swatchClass: 'bg-[#F8FAFC] border border-slate-300',
    usage: 'Superficie principal light',
  },
  {
    name: 'Trust / Verified',
    hex: '#10B981',
    swatchClass: 'bg-[#10B981]',
    usage: 'Verificado y estado activo',
  },
  {
    name: 'Accent / Cyan',
    hex: '#22D3EE',
    swatchClass: 'bg-[#22D3EE]',
    usage: 'Enlaces .cu y micro-acentos',
  },
];

const ENCUENTRA_TOKENS_EN: readonly ColorToken[] = [
  {
    name: 'Brand / Primary',
    hex: '#0B6EF3',
    swatchClass: 'bg-[#0B6EF3]',
    usage: 'CTAs, active tabs, focus',
  },
  {
    name: 'Canvas / Dark',
    hex: '#0B1120',
    swatchClass: 'bg-[#0B1120] border border-slate-700',
    usage: 'Primary dark canvas',
  },
  {
    name: 'Surface / Card',
    hex: '#111A2E',
    swatchClass: 'bg-[#111A2E] border border-slate-700',
    usage: 'Cards & admin surface',
  },
  {
    name: 'Canvas / Light',
    hex: '#F8FAFC',
    swatchClass: 'bg-[#F8FAFC] border border-slate-300',
    usage: 'Primary light canvas',
  },
  {
    name: 'Trust / Verified',
    hex: '#10B981',
    swatchClass: 'bg-[#10B981]',
    usage: 'Verified & active status',
  },
  {
    name: 'Accent / Cyan',
    hex: '#22D3EE',
    swatchClass: 'bg-[#22D3EE]',
    usage: '.cu links & micro accents',
  },
];

const NOVA_TOKENS: readonly ColorToken[] = [
  {
    name: 'Brand / Primary',
    hex: '#0284C7',
    swatchClass: 'bg-[#0284C7]',
    usage: 'CTA carrito, tabs y filtros',
  },
  {
    name: 'Brand / Gradient',
    hex: '#1D4ED8',
    swatchClass: 'bg-[#1D4ED8]',
    usage: 'Banner KPI admin y énfasis',
  },
  {
    name: 'Canvas / Light',
    hex: '#FFFFFF',
    swatchClass: 'bg-white border border-slate-300',
    usage: 'Escaparate editorial claro',
  },
  {
    name: 'Canvas / Dark',
    hex: '#0B1220',
    swatchClass: 'bg-[#0B1220] border border-slate-700',
    usage: 'Modo oscuro tienda y admin',
  },
  {
    name: 'Trust / Policy',
    hex: '#0F766E',
    swatchClass: 'bg-[#0F766E]',
    usage: 'Sin pago adelantado / visible',
  },
  {
    name: 'Alert / Urgency',
    hex: '#D97706',
    swatchClass: 'bg-[#D97706]',
    usage: 'Stock bajo y paso 4 factura',
  },
];

const NOVA_TOKENS_EN: readonly ColorToken[] = [
  {
    name: 'Brand / Primary',
    hex: '#0284C7',
    swatchClass: 'bg-[#0284C7]',
    usage: 'Cart CTAs, tabs & filters',
  },
  {
    name: 'Brand / Gradient',
    hex: '#1D4ED8',
    swatchClass: 'bg-[#1D4ED8]',
    usage: 'Admin KPI banner & focus',
  },
  {
    name: 'Canvas / Light',
    hex: '#FFFFFF',
    swatchClass: 'bg-white border border-slate-300',
    usage: 'Editorial light storefront',
  },
  {
    name: 'Canvas / Dark',
    hex: '#0B1220',
    swatchClass: 'bg-[#0B1220] border border-slate-700',
    usage: 'Dark mode store & admin',
  },
  {
    name: 'Trust / Policy',
    hex: '#0F766E',
    swatchClass: 'bg-[#0F766E]',
    usage: 'No-prepayment / visible',
  },
  {
    name: 'Alert / Urgency',
    hex: '#D97706',
    swatchClass: 'bg-[#D97706]',
    usage: 'Low stock & invoice step 4',
  },
];

function WireframeBlock({
  className = '',
  children,
}: {
  readonly className?: string;
  readonly children?: ReactNode;
}) {
  return (
    <div
      className={`rounded border border-dashed border-slate-400/60 bg-slate-200/70 dark:border-slate-600/80 dark:bg-slate-800/70 ${className}`}
    >
      {children}
    </div>
  );
}

function EncuentraWireframes({ isEn }: { readonly isEn: boolean }) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
      {/* Desktop Home Wireframe */}
      <div className="flex flex-col lg:col-span-6">
        <p className="mb-2 font-mono text-[10px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Desktop / 1440 · {isEn ? 'Unified Entry' : 'Entrada Unificada'}
        </p>
        <div className="flex flex-1 flex-col justify-between rounded-xl border border-slate-300/90 bg-white p-3.5 shadow-sm dark:border-slate-700 dark:bg-[#0d1424]">
          {/* Header */}
          <div className="mb-4 flex items-center justify-between border-b border-dashed border-slate-300 pb-2.5 dark:border-slate-700">
            <div className="flex items-center gap-1.5">
              <div className="h-3.5 w-3.5 rounded-sm bg-blue-500/80" />
              <div className="h-2.5 w-16 rounded bg-slate-300 dark:bg-slate-700" />
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <div className="h-2 w-9 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-2 w-10 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-2 w-10 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-2 w-10 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
            <div className="h-5 w-12 rounded-md bg-blue-500/20 ring-1 ring-blue-500/40" />
          </div>
          {/* Hero split */}
          <div className="mb-4 grid grid-cols-12 items-center gap-3">
            <div className="col-span-7 space-y-2">
              <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[9px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <MapPin className="h-2.5 w-2.5 text-blue-500" aria-hidden="true" />
                {isEn ? 'Province · Municipality' : 'Provincia · Municipio'}
              </div>
              <div className="h-4 w-11/12 rounded bg-slate-800/80 dark:bg-slate-200/80" />
              <div className="h-4 w-8/12 rounded bg-slate-800/70 dark:bg-slate-200/70" />
              <div className="h-2 w-10/12 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
            <div className="col-span-5">
              <WireframeBlock className="flex h-20 items-center justify-center">
                <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400">
                  {isEn ? 'Editorial Illus.' : 'Ilustración'}
                </span>
              </WireframeBlock>
            </div>
          </div>
          {/* Search bar */}
          <div className="mb-3 flex items-center justify-between rounded-lg border border-blue-500/50 bg-slate-50 px-2.5 py-2 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-[10px] text-slate-400">
              <Search className="h-3 w-3 text-blue-500" aria-hidden="true" />
              <span>{isEn ? 'Search jobs, businesses, services...' : 'Buscar empleos, negocios, servicios...'}</span>
            </div>
            <div className="rounded bg-blue-600 px-2.5 py-1 font-mono text-[9px] font-semibold text-white">
              {isEn ? 'Search' : 'Buscar'}
            </div>
          </div>
          {/* Category cards */}
          <div className="mb-2 flex items-center gap-1.5">
            {['pizza', 'iphone', isEn ? 'clerk' : 'dependiente', isEn ? 'plumber' : 'técnico'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-dashed border-slate-300 px-1.5 py-0.5 font-mono text-[8px] text-slate-500 dark:border-slate-700 dark:text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2">
            {[
              isEn ? 'Jobs' : 'Empleos',
              isEn ? 'Businesses' : 'Negocios',
              isEn ? 'Services' : 'Servicios',
            ].map((label) => (
              <div
                key={label}
                className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-2 text-center dark:border-slate-700 dark:bg-slate-900/60"
              >
                <div className="mx-auto mb-1 h-4 w-4 rounded bg-blue-500/15 ring-1 ring-blue-500/30" />
                <p className="font-mono text-[9px] font-medium text-slate-700 dark:text-slate-300">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Shell Wireframe */}
      <div className="flex flex-col lg:col-span-3">
        <p className="mb-2 font-mono text-[10px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Mobile / 390 · {isEn ? '5-Item Bar' : 'Barra 5 Accesos'}
        </p>
        <div className="mx-auto flex min-h-[270px] w-full max-w-[200px] flex-1 flex-col justify-between rounded-2xl border-2 border-slate-300/90 bg-white p-2.5 shadow-sm lg:max-w-none dark:border-slate-700 dark:bg-[#0d1424]">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-1.5 dark:border-slate-700">
              <div className="h-2.5 w-14 rounded bg-slate-300 dark:bg-slate-600" />
              <div className="h-4 w-8 rounded bg-blue-500/20" />
            </div>
            <div className="h-2 w-20 rounded bg-blue-500/30" />
            <div className="space-y-1">
              <div className="h-3 w-full rounded bg-slate-800/80 dark:bg-slate-200/80" />
              <div className="h-3 w-3/4 rounded bg-slate-800/60 dark:bg-slate-200/60" />
            </div>
            <div className="flex items-center gap-1 rounded-md border border-blue-500/50 px-2 py-1.5">
              <Search className="h-2.5 w-2.5 text-blue-500" aria-hidden="true" />
              <div className="h-2 flex-1 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <WireframeBlock className="h-10" />
              <WireframeBlock className="h-10" />
              <WireframeBlock className="h-10" />
            </div>
            <WireframeBlock className="h-10 w-full" />
          </div>
          {/* Bottom fixed nav */}
          <div className="mt-2 grid grid-cols-5 items-center gap-1 rounded-lg border border-blue-500/40 bg-slate-50 px-1 py-1.5 dark:bg-slate-900">
            {[0, 1, 2, 3].map((slot) => (
              <div key={slot} className="mx-auto h-3 w-3 rounded-sm bg-slate-300 dark:bg-slate-700" />
            ))}
            <div className="mx-auto flex h-5 w-5 items-center justify-center rounded-md bg-blue-600 text-white">
              <Plus className="h-3 w-3" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {/* Listing + Admin Split Wireframe */}
      <div className="flex flex-col lg:col-span-3">
        <p className="mb-2 font-mono text-[10px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Admin / 1440 · {isEn ? '7 Modules' : '7 Módulos'}
        </p>
        <div className="flex min-h-[270px] flex-1 overflow-hidden rounded-xl border border-slate-300/90 bg-white shadow-sm dark:border-slate-700 dark:bg-[#0d1424]">
          <div className="w-16 shrink-0 space-y-1.5 border-r border-dashed border-slate-300 bg-slate-50 p-2 dark:border-slate-700 dark:bg-slate-900/70">
            <div className="mb-2 h-2.5 w-10 rounded bg-blue-500/40" />
            {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
              <div
                key={idx}
                className={`h-2 rounded ${
                  idx === 0 ? 'w-full bg-blue-500/70' : 'w-10 bg-slate-300 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>
          <div className="flex-1 space-y-2.5 p-2.5">
            <div className="h-3 w-24 rounded bg-slate-800/70 dark:bg-slate-200/70" />
            <div className="grid grid-cols-2 gap-1.5">
              <WireframeBlock className="h-9" />
              <WireframeBlock className="h-9" />
              <WireframeBlock className="h-9" />
              <WireframeBlock className="h-9" />
            </div>
            <div className="flex items-center justify-center rounded-lg border border-dashed border-slate-300 p-2 dark:border-slate-700">
              <div className="h-14 w-14 rounded-full border-[5px] border-blue-500/70 border-r-emerald-500/70" />
            </div>
            <div className="space-y-1.5">
              <WireframeBlock className="h-4 w-full" />
              <WireframeBlock className="h-4 w-full" />
              <WireframeBlock className="h-4 w-4/5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NovaWireframes({ isEn }: { readonly isEn: boolean }) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
      {/* Desktop Storefront + Catalog */}
      <div className="flex flex-col lg:col-span-6">
        <p className="mb-2 font-mono text-[10px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Desktop / 1440 · {isEn ? 'Storefront & Catalog' : 'Escaparate y Catálogo'}
        </p>
        <div className="flex flex-1 flex-col justify-between rounded-xl border border-slate-300/90 bg-white p-3.5 shadow-sm dark:border-slate-700 dark:bg-[#0d1424]">
          <div className="mb-3 flex items-center justify-between border-b border-dashed border-slate-300 pb-2 dark:border-slate-700">
            <div className="h-3 w-16 rounded bg-slate-800/80 dark:bg-white/80" />
            <div className="flex items-center gap-2">
              <div className="h-2 w-10 rounded bg-sky-500/60" />
              <div className="h-2 w-14 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="h-2 w-9 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
            <ShoppingBag className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
          </div>
          {/* Carousel hero */}
          <div className="mb-3 flex h-24 flex-col justify-end rounded-lg border border-dashed border-slate-400/70 bg-gradient-to-br from-slate-800 to-slate-900 p-3 dark:border-slate-600">
            <div className="mb-1 h-2 w-14 rounded bg-sky-400/70" />
            <div className="mb-2 h-3.5 w-28 rounded bg-white/90" />
            <div className="flex items-center justify-between">
              <div className="h-4 w-16 rounded-full bg-white/90" />
              <div className="flex gap-1">
                <span className="h-1 w-3 rounded-full bg-white" />
                <span className="h-1 w-1 rounded-full bg-white/40" />
                <span className="h-1 w-1 rounded-full bg-white/40" />
              </div>
            </div>
          </div>
          {/* Category tabs */}
          <div className="mb-2.5 flex items-center justify-between border-b border-slate-200 pb-1.5 dark:border-slate-800">
            <div className="flex gap-2.5 font-mono text-[9px] text-slate-500 dark:text-slate-400">
              <span className="border-b-2 border-sky-500 pb-1 font-semibold text-sky-600 dark:text-sky-400">
                {isEn ? 'All' : 'Todos'}
              </span>
              <span>{isEn ? 'Energy' : 'Energía'}</span>
              <span>{isEn ? 'Transport' : 'Transporte'}</span>
              <span className="hidden sm:inline">{isEn ? 'Home' : 'Hogar'}</span>
            </div>
            <div className="h-3 w-12 rounded-full border border-dashed border-slate-300 dark:border-slate-700" />
          </div>
          {/* Product grid */}
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((slot) => (
              <div key={slot} className="space-y-1">
                <WireframeBlock className="aspect-square w-full" />
                <div className="h-2 w-4/5 rounded bg-slate-300 dark:bg-slate-700" />
                <div className="h-2 w-1/2 rounded bg-sky-500/40" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Detail + Mobile */}
      <div className="flex flex-col lg:col-span-3">
        <p className="mb-2 font-mono text-[10px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Mobile / 390 · {isEn ? '3-Item Bar' : 'Barra 3 Accesos'}
        </p>
        <div className="mx-auto flex min-h-[270px] w-full max-w-[200px] flex-1 flex-col justify-between rounded-2xl border-2 border-slate-300/90 bg-white p-2.5 shadow-sm lg:max-w-none dark:border-slate-700 dark:bg-[#0d1424]">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-14 rounded bg-slate-800/80 dark:bg-white/80" />
              <div className="h-3 w-3 rounded-full border border-slate-400" />
            </div>
            <div className="h-16 rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 p-2">
              <div className="mt-8 h-2.5 w-16 rounded bg-white/85" />
            </div>
            <div className="flex gap-1.5 font-mono text-[8px] text-slate-500">
              <span className="border-b border-sky-500 font-semibold text-sky-600 dark:text-sky-400">
                {isEn ? 'All' : 'Todos'}
              </span>
              <span>{isEn ? 'Energy' : 'Energía'}</span>
              <span>{isEn ? 'Mobility' : 'Transp.'}</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <WireframeBlock className="h-16" />
              <WireframeBlock className="h-16" />
            </div>
          </div>
          <div className="mt-2 grid grid-cols-3 border-t border-dashed border-slate-300 pt-1.5 text-center font-mono text-[8px] text-slate-500 dark:border-slate-700 dark:text-slate-400">
            <span className="font-semibold text-sky-600 dark:text-sky-400">
              {isEn ? 'Store' : 'Tienda'}
            </span>
            <span>{isEn ? 'Cart' : 'Carrito'}</span>
            <span>{isEn ? 'Sign in' : 'Acceder'}</span>
          </div>
        </div>
      </div>

      {/* Admin 10-Module Wireframe */}
      <div className="flex flex-col lg:col-span-3">
        <p className="mb-2 font-mono text-[10px] font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
          Admin / 1440 · {isEn ? '10 Modules' : '10 Módulos'}
        </p>
        <div className="flex min-h-[270px] flex-1 overflow-hidden rounded-xl border border-slate-300/90 bg-white shadow-sm dark:border-slate-700 dark:bg-[#0d1424]">
          <div className="w-16 shrink-0 space-y-1 border-r border-dashed border-slate-300 bg-slate-50 p-2 dark:border-slate-700 dark:bg-slate-900/70">
            <div className="mb-1.5 h-2.5 w-10 rounded bg-sky-500/40" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded ${
                  idx === 0 ? 'w-full bg-sky-500/80' : 'w-10 bg-slate-300 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>
          <div className="flex-1 space-y-2 p-2.5">
            <div className="h-9 w-full rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 p-2">
              <div className="h-2 w-16 rounded bg-white/80" />
              <div className="mt-1 h-2 w-10 rounded bg-white/50" />
            </div>
            <div className="grid grid-cols-3 gap-1">
              {[0, 1, 2, 3, 4, 5].map((kpi) => (
                <WireframeBlock key={kpi} className="h-7" />
              ))}
            </div>
            <div className="grid grid-cols-12 gap-1.5">
              <WireframeBlock className="col-span-7 h-16" />
              <div className="col-span-5 flex items-center justify-center rounded border border-dashed border-slate-300 dark:border-slate-700">
                <div className="h-9 w-9 rounded-full border-[4px] border-sky-500 border-b-transparent" />
              </div>
            </div>
            <WireframeBlock className="h-8 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FlowCanvas({
  nodes,
  isEn,
}: {
  readonly nodes: readonly FlowNode[];
  readonly isEn: boolean;
}) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-4 md:gap-2">
      {nodes.map((node, index) => (
        <div key={node.id} className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
          <div
            className={`flex h-full flex-1 flex-col justify-between rounded-xl border p-3.5 ${
              node.accent
                ? 'border-blue-500/60 bg-blue-50/70 dark:border-blue-500/50 dark:bg-blue-950/30'
                : 'border-slate-300/90 bg-white dark:border-slate-700 dark:bg-[#0d1424]'
            }`}
          >
            <div>
              <span className="inline-block font-mono text-[10px] font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
                {node.tag}
              </span>
              <h4 className="mt-1 text-sm font-bold text-slate-950 dark:text-white">
                {node.title}
              </h4>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {node.detail}
            </p>
          </div>
          {index < nodes.length - 1 && (
            <div className="flex items-center justify-center text-blue-500/80 md:shrink-0">
              <ArrowDown className="h-4 w-4 md:hidden" aria-hidden="true" />
              <ArrowRight className="hidden h-4 w-4 md:block" aria-hidden="true" />
            </div>
          )}
        </div>
      ))}
      <div className="md:col-span-4">
        <p className="mt-1 font-mono text-[10px] text-slate-500 dark:text-slate-400">
          {isEn
            ? '↳ Bidirectional sync: every status update in Admin reflects directly in the public directory/storefront state.'
            : '↳ Sincronización operativa: cada cambio de estado en Admin impacta directamente la visibilidad y seguimiento público.'}
        </p>
      </div>
    </div>
  );
}

function ComponentSystemBoard({
  variant,
  isEn,
}: {
  readonly variant: 'encuentra' | 'nova';
  readonly isEn: boolean;
}) {
  const isEncuentra = variant === 'encuentra';
  const tokens = isEncuentra
    ? isEn
      ? ENCUENTRA_TOKENS_EN
      : ENCUENTRA_TOKENS
    : isEn
      ? NOVA_TOKENS_EN
      : NOVA_TOKENS;

  return (
    <div className="space-y-6">
      {/* Tokens Palette */}
      <div>
        <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
          {isEn ? '01 · Color Tokens (Dual Theme)' : '01 · Tokens de Color (Tema Dual)'}
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {tokens.map((token) => (
            <div
              key={token.name}
              className="rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#0d1424]"
            >
              <div className={`mb-2 h-10 w-full rounded-lg ${token.swatchClass}`} />
              <p className="text-[11px] font-semibold text-slate-900 dark:text-white">
                {token.name}
              </p>
              <p className="font-mono text-[10px] text-blue-600 dark:text-blue-400">
                {token.hex}
              </p>
              <p className="mt-0.5 text-[10px] leading-snug text-slate-500 dark:text-slate-400">
                {token.usage}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Typography + Buttons + Badges + Card Specimen */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-5 dark:border-slate-800 dark:bg-[#0d1424]">
          <p className="mb-3 font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {isEn ? '02 · Typography & Actions' : '02 · Tipografía y Botones'}
          </p>
          <div className="space-y-1.5 border-b border-slate-200 pb-3 dark:border-slate-800">
            <p className="text-xl font-bold tracking-tight text-slate-950 dark:text-white">
              {isEncuentra
                ? isEn
                  ? 'Find what you need'
                  : '¿Qué necesitas encontrar?'
                : isEn
                  ? 'Solar & Mobility Catalog'
                  : 'Catálogo Energía y Movilidad'}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isEn
                ? 'Body / UI copy · High legibility with tabular numerals'
                : 'Texto UI · Alta legibilidad con cifras tabulares'}
            </p>
            <p className="font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
              {isEncuentra ? '45,000 CUP · 120 USD · 15 d' : '$150.00 USD · 26 SKUs · 01–05'}
            </p>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white ${
                isEncuentra ? 'bg-[#0B6EF3]' : 'bg-[#0284C7]'
              }`}
            >
              {isEncuentra ? (
                <>
                  <Search className="h-3 w-3" aria-hidden="true" />
                  {isEn ? 'Primary CTA' : 'CTA Principal'}
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3 w-3" aria-hidden="true" />
                  {isEn ? 'Add to cart' : 'Añadir al carrito'}
                </>
              )}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200">
              {isEncuentra ? (
                <>
                  <Bookmark className="h-3 w-3" aria-hidden="true" />
                  {isEn ? 'Save' : 'Guardar'}
                </>
              ) : (
                <>
                  <Store className="h-3 w-3" aria-hidden="true" />
                  {isEn ? 'Buying Guide' : 'Guía de Compra'}
                </>
              )}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {isEncuentra ? (
              <>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
                  {isEn ? 'Verified' : 'Verificado'}
                </span>
                <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:text-blue-300">
                  CUP / USD
                </span>
                <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                  {isEn ? 'Active · 14d' : 'Vigente · 14d'}
                </span>
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/15 px-2 py-0.5 text-[10px] font-semibold text-teal-700 dark:text-teal-300">
                  <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                  {isEn ? 'No prepayment' : 'Sin pago previo'}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300">
                  <Truck className="h-2.5 w-2.5" aria-hidden="true" />
                  {isEn ? 'Delivery only' : 'Solo envío'}
                </span>
                <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                  {isEn ? '5 units left' : 'Quedan 5 u.'}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Anatomy Card Specimen */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-7 dark:border-slate-800 dark:bg-[#0d1424]">
          <p className="mb-3 font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            {isEn ? '03 · Core Card Component Anatomy' : '03 · Anatomía del Componente Tarjeta'}
          </p>
          {isEncuentra ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/15 text-blue-600 dark:text-blue-400">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-950 dark:text-white">
                      {isEn ? 'Frontend Developer' : 'Desarrollador Frontend'}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      La Habana · {isEn ? 'Hybrid' : 'Híbrido'}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
                  {isEn ? 'Verified' : 'Verificado'}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
                <div>
                  <p className="text-sm font-bold text-slate-950 tabular-nums dark:text-white">
                    $180 – $250 USD
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    {isEn ? 'Example anatomy · 12 days left' : 'Ejemplo de anatomía · Vigente 12 días'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg border border-slate-300 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200">
                    {isEn ? 'Save' : 'Guardar'}
                  </span>
                  <span className="rounded-lg bg-[#0B6EF3] px-2.5 py-1 text-[11px] font-semibold text-white">
                    {isEn ? 'View ›' : 'Ver ›'}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:grid-cols-12 dark:border-slate-700 dark:bg-slate-900/70">
              <div className="flex items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white p-4 sm:col-span-4 dark:border-slate-700 dark:bg-slate-800/70">
                <Sparkles className="h-6 w-6 text-sky-500" aria-hidden="true" />
              </div>
              <div className="flex flex-col justify-between space-y-2 sm:col-span-8">
                <div>
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
                    {isEn ? 'Transport / Standard' : 'Transporte / Normal'}
                  </p>
                  <p className="text-sm font-bold text-slate-950 dark:text-white">
                    {isEn ? 'Product Title · Spec' : 'Nombre del Producto · Medida'}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900 tabular-nums dark:text-slate-100">
                    $150.00 USD
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2 text-[10px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span>{isEn ? 'No-prepayment · Delivery' : 'Sin pago previo · Envío'}</span>
                  <span className="rounded-full bg-[#0284C7] px-2.5 py-1 font-semibold text-white">
                    {isEn ? 'Add to cart' : 'Añadir'}
                  </span>
                </div>
              </div>
            </div>
          )}
          <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px] text-slate-500 dark:text-slate-400">
            <div className="rounded-lg bg-slate-100 px-2.5 py-1.5 dark:bg-slate-900">
              {isEn ? 'Grid: 4 / 8 px' : 'Grilla: 4 / 8 px'}
            </div>
            <div className="rounded-lg bg-slate-100 px-2.5 py-1.5 dark:bg-slate-900">
              {isEn ? 'Radius: 12–24 px' : 'Radio: 12–24 px'}
            </div>
            <div className="rounded-lg bg-slate-100 px-2.5 py-1.5 dark:bg-slate-900">
              {isEncuentra ? 'Shell: 5-tab mobile' : 'Shell: 3-tab mobile'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CaseStudyArtifacts({ variant, isEn }: CaseStudyArtifactsProps) {
  const isEncuentra = variant === 'encuentra';
  const fileName = isEncuentra ? 'Encuentra.cu — UX_UI_System.fig' : 'NOVA_Store — UX_UI_System.fig';

  const flowNodes: readonly FlowNode[] = isEncuentra
    ? [
        {
          id: 'entry',
          tag: isEn ? '01 · Entry' : '01 · Entrada',
          title: isEn ? 'Location & Intent' : 'Zona e Intención',
          detail: isEn
            ? 'Confirm province/municipality above hero and search with quick tags.'
            : 'Confirma provincia/municipio sobre el hero y busca con sugerencias rápidas.',
        },
        {
          id: 'filter',
          tag: isEn ? '02 · Discovery' : '02 · Descubrimiento',
          title: isEn ? 'Filter & Compare' : 'Filtrar y Comparar',
          detail: isEn
            ? 'Jobs, Businesses, or Services with CUP/USD pay, verified badge, and validity.'
            : 'Empleos, Negocios o Servicios con CUP/USD, verificación y vigencia.',
        },
        {
          id: 'action',
          tag: isEn ? '03 · Conversion' : '03 · Acción',
          title: isEn ? 'Save or + Publish' : 'Guardar o + Publicar',
          detail: isEn
            ? 'One-tap save on cards or quick publish from the fixed 5-item bottom bar.'
            : 'Guardado directo en ficha o publicación desde la barra fija de 5 accesos.',
          accent: true,
        },
        {
          id: 'admin',
          tag: isEn ? '04 · Moderation' : '04 · Moderación',
          title: isEn ? '7-Module Admin' : 'Admin de 7 Módulos',
          detail: isEn
            ? 'Track active, pending, verified items, user accounts, and reports.'
            : 'Supervisa publicaciones activas, pendientes, verificadas, reportes y usuarios.',
        },
      ]
    : [
        {
          id: 'catalog',
          tag: isEn ? '01 · Browse' : '01 · Exploración',
          title: isEn ? 'Carousel & Catalog' : 'Carrusel y Catálogo',
          detail: isEn
            ? 'Category tabs (Accessories, Appliances, Energy, Transport), filters, and sort.'
            : 'Pestañas por categoría, búsqueda, filtros avanzados y ordenamiento.',
        },
        {
          id: 'detail',
          tag: isEn ? '02 · Trust' : '02 · Confianza',
          title: isEn ? 'Detail & Buying Guide' : 'Ficha y Guía (4 pasos)',
          detail: isEn
            ? 'Delivery coverage, stock alert, and explicit no-prepayment policy.'
            : 'Cobertura de envío, alerta de stock y reserva sin pago por adelantado.',
        },
        {
          id: 'reserve',
          tag: isEn ? '03 · Order' : '03 · Reserva',
          title: isEn ? 'Call & Invoice ID' : 'Llamada e ID Factura',
          detail: isEn
            ? 'Cart reservation confirmed by phone and validated on delivery with order ID.'
            : 'Reserva en carrito, confirmación telefónica y validación con ID de factura.',
          accent: true,
        },
        {
          id: 'ops',
          tag: isEn ? '04 · Operations' : '04 · Operaciones',
          title: isEn ? '10-Module Backoffice' : 'Admin de 10 Módulos',
          detail: isEn
            ? 'Order states, multi-supplier USD commissions (days 1–5), and PDF/CSV export.'
            : 'Estados de pedido, comisiones USD (cierre días 1–5) y exportación PDF/CSV.',
        },
      ];

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-[0_10px_36px_-14px_rgba(15,23,42,0.12)] dark:border-slate-800 dark:bg-[#090f1d] dark:shadow-none">
      {/* Figma File Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-[#0f172a]">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="ml-1 font-mono text-xs font-semibold text-slate-800 dark:text-slate-100">
            {fileName}
          </span>
        </div>
        <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-blue-700 uppercase dark:border-blue-900/70 dark:bg-blue-950/40 dark:text-blue-300">
          {isEn ? 'Reconstructed Blueprint' : 'Reconstrucción Conceptual'}
        </span>
      </div>

      {/* Dot-grid Canvas */}
      <div className="space-y-10 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:18px_18px] p-5 sm:p-8 dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)]">
        {/* Board 1: Wireframes */}
        <figure className="space-y-4">
          <div className="flex items-center gap-2">
            <LayoutGrid className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h3 className="font-mono text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-100">
              {isEn ? 'Frame 01 · Low-Fidelity Wireframes' : 'Frame 01 · Wireframes Lo-Fi'}
            </h3>
          </div>
          {isEncuentra ? (
            <EncuentraWireframes isEn={isEn} />
          ) : (
            <NovaWireframes isEn={isEn} />
          )}
        </figure>

        {/* Board 2: UX Flow */}
        <figure className="space-y-4 border-t border-slate-200/80 pt-8 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h3 className="font-mono text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-100">
              {isEn ? 'Frame 02 · End-to-End UX Flow Map' : 'Frame 02 · Mapa de Flujo UX'}
            </h3>
          </div>
          <FlowCanvas nodes={flowNodes} isEn={isEn} />
        </figure>

        {/* Board 3: Component System */}
        <figure className="space-y-4 border-t border-slate-200/80 pt-8 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Component className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h3 className="font-mono text-xs font-bold tracking-wider text-slate-800 uppercase dark:text-slate-100">
              {isEn ? 'Frame 03 · Component System & Tokens' : 'Frame 03 · Sistema de Componentes y Tokens'}
            </h3>
          </div>
          <ComponentSystemBoard variant={variant} isEn={isEn} />
        </figure>

        <figcaption className="flex items-start gap-2 border-t border-slate-200/80 pt-4 font-mono text-[11px] leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <Home className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-500" aria-hidden="true" />
          <span>
            {isEn
              ? 'Visual UX/UI documentation reconstructed faithfully from the deployed product screens (wireframe structure, navigation flow, tokens, and core component anatomy).'
              : 'Documentación visual UX/UI reconstruida a partir de las pantallas reales en producción (estructura de wireframes, flujo de navegación, tokens de color y anatomía de componentes).'}
          </span>
        </figcaption>
      </div>
    </div>
  );
}
