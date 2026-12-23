import {
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Globe2,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { type FormEvent, useState } from 'react';
import { DemoBanner, DemoSummaryFooter } from '@/components/ui/DemoChrome';
import { useLanguage } from '@/context/LanguageContext';
import { usePageMeta } from '@/hooks/usePageMeta';

interface ServiceOption {
  readonly id: string;
  readonly nameEs: string;
  readonly nameEn: string;
  readonly duration: string;
  readonly durationMinutes: number;
  readonly formatEs: string;
  readonly formatEn: string;
  readonly descriptionEs: string;
  readonly descriptionEn: string;
  readonly deliverablesEs: readonly string[];
  readonly deliverablesEn: readonly string[];
}

interface TimeSlot {
  readonly time: string;
  readonly period: 'morning' | 'afternoon';
  readonly available: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

const SERVICES: readonly ServiceOption[] = [
  {
    id: 'ux-review',
    nameEs: 'Revisión UX de pantalla',
    nameEn: 'UX Screen Review',
    duration: '30 min',
    durationMinutes: 30,
    formatEs: 'Videollamada · 1 pantalla',
    formatEn: 'Video call · 1 screen',
    descriptionEs: 'Análisis de jerarquía visual, fricción en formularios y mejoras rápidas aplicables.',
    descriptionEn: 'Visual hierarchy review, form friction audit, and practical quick wins.',
    deliverablesEs: ['Notas priorizadas', 'Sugerencias de jerarquía'],
    deliverablesEn: ['Prioritized notes', 'Hierarchy adjustments'],
  },
  {
    id: 'product-discovery',
    nameEs: 'Sesión de descubrimiento',
    nameEn: 'Product Discovery Session',
    duration: '45 min',
    durationMinutes: 45,
    formatEs: 'Videollamada · Flujo completo',
    formatEn: 'Video call · Core flow',
    descriptionEs: 'Definición de alcance inicial, flujos críticos y prioridades de interfaz.',
    descriptionEn: 'Initial scope definition, critical user flows, and interface priorities.',
    deliverablesEs: ['Mapa de pasos clave', 'Próximos entregables sugeridos'],
    deliverablesEn: ['Key step map', 'Suggested next milestones'],
  },
  {
    id: 'frontend-audit',
    nameEs: 'Consulta de frontend',
    nameEn: 'Frontend Consultation',
    duration: '60 min',
    durationMinutes: 60,
    formatEs: 'Videollamada · Arquitectura UI',
    formatEn: 'Video call · UI architecture',
    descriptionEs: 'Revisión de estructura de componentes, rendimiento y accesibilidad.',
    descriptionEn: 'Review of component structure, responsiveness, performance, and accessibility.',
    deliverablesEs: ['Revisión de componentes', 'Lista de mejoras técnicas'],
    deliverablesEn: ['Component checklist', 'Technical improvement list'],
  },
];

const ALL_TIMES: readonly { time: string; period: 'morning' | 'afternoon' }[] = [
  { time: '09:00', period: 'morning' },
  { time: '10:00', period: 'morning' },
  { time: '11:00', period: 'morning' },
  { time: '12:00', period: 'morning' },
  { time: '14:00', period: 'afternoon' },
  { time: '15:00', period: 'afternoon' },
  { time: '16:30', period: 'afternoon' },
  { time: '17:30', period: 'afternoon' },
];

const MONTH_NAMES_ES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
] as const;

const MONTH_NAMES_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

const WEEKDAYS_ES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'] as const;
const WEEKDAYS_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseIsoDate(iso: string): Date {
  const [yStr, mStr, dStr] = iso.split('-');
  const y = Number(yStr) || 2026;
  const m = (Number(mStr) || 1) - 1;
  const d = Number(dStr) || 1;
  return new Date(y, m, d);
}

function getNextAvailableWeekday(from: Date): Date {
  const candidate = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
  while (candidate.getDay() === 0 || candidate.getDay() === 6) {
    candidate.setDate(candidate.getDate() + 1);
  }
  return candidate;
}

function getDateSeed(iso: string): number {
  let sum = 0;
  for (let i = 0; i < iso.length; i += 1) {
    sum += iso.charCodeAt(i) * (i + 3);
  }
  return sum;
}

function getSlotsForDate(iso: string): readonly TimeSlot[] {
  const seed = getDateSeed(iso);
  return ALL_TIMES.map((slot, idx) => {
    // Deterministic realistic schedule: 2–3 occupied slots per weekday
    const blockedA = seed % ALL_TIMES.length;
    const blockedB = (seed + 3) % ALL_TIMES.length;
    const blockedC = seed % 3 === 0 ? (seed + 5) % ALL_TIMES.length : -1;
    const unavailable = idx === blockedA || idx === blockedB || idx === blockedC;
    return {
      time: slot.time,
      period: slot.period,
      available: !unavailable,
    };
  });
}

function formatReadableDate(iso: string, isEn: boolean): string {
  const date = parseIsoDate(iso);
  const weekdayIdx = (date.getDay() + 6) % 7;
  const weekday = (isEn ? WEEKDAYS_EN : WEEKDAYS_ES)[weekdayIdx] ?? '';
  const month = (isEn ? MONTH_NAMES_EN : MONTH_NAMES_ES)[date.getMonth()] ?? '';
  return isEn
    ? `${weekday}, ${month} ${date.getDate()}, ${date.getFullYear()}`
    : `${weekday} ${date.getDate()} de ${month}, ${date.getFullYear()}`;
}

function formatIcsDate(d: Date): string {
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
}

function buildIcsContent(params: {
  title: string;
  description: string;
  isoDate: string;
  time: string;
  durationMinutes: number;
  code: string;
}): string {
  const date = parseIsoDate(params.isoDate);
  const [hStr, mStr] = params.time.split(':');
  const start = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    Number(hStr) || 10,
    Number(mStr) || 0,
  );
  const end = new Date(start.getTime() + params.durationMinutes * 60 * 1000);

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CitaClaro Demo//Edg4rt//ES',
    'BEGIN:VEVENT',
    `UID:${params.code}@citaclaro-demo.local`,
    `DTSTAMP:${formatIcsDate(new Date())}`,
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${params.title}`,
    `DESCRIPTION:${params.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

function getTodayStart(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function getMonthGridCells(year: number, month: number): readonly (Date | null)[] {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (firstDay.getDay() + 6) % 7; // Monday = 0
  const cells: (Date | null)[] = [];

  for (let i = 0; i < offset; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, month, day));
  }
  return cells;
}

function getInitialBookingDate(todayStart: Date): { date: Date; offset: number } {
  const year = todayStart.getFullYear();
  const month = todayStart.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  let remainingWeekdays = 0;
  for (let d = todayStart.getDate() + 1; d <= daysInMonth; d += 1) {
    const dow = new Date(year, month, d).getDay();
    if (dow !== 0 && dow !== 6) remainingWeekdays += 1;
  }
  if (remainingWeekdays >= 8) {
    return { date: getNextAvailableWeekday(todayStart), offset: 0 };
  }
  const firstOfNext = new Date(year, month + 1, 1);
  while (firstOfNext.getDay() === 0 || firstOfNext.getDay() === 6) {
    firstOfNext.setDate(firstOfNext.getDate() + 1);
  }
  return { date: firstOfNext, offset: 1 };
}

export default function BookingSystemDemo() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [todayStart] = useState<Date>(getTodayStart);
  const initialBooking = getInitialBookingDate(todayStart);
  const defaultDateObj = initialBooking.date;
  const defaultIso = toIsoDate(defaultDateObj);
  const defaultSlot = getSlotsForDate(defaultIso).find((s) => s.available)?.time ?? '10:00';

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('ux-review');
  const [monthOffset, setMonthOffset] = useState<number>(initialBooking.offset);
  const [selectedDateIso, setSelectedDateIso] = useState<string>(defaultIso);
  const [selectedTime, setSelectedTime] = useState<string>(defaultSlot);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmationCode, setConfirmationCode] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  usePageMeta({
    title: isEn
      ? 'CitaClaro — Booking System Demo | Edgar Betancourt'
      : 'CitaClaro — Demo Sistema de Reservas | Edgar Betancourt',
    description: isEn
      ? 'Interactive editorial booking experience with service cards, full monthly calendar, morning/afternoon slots, live summary, and ticket confirmation.'
      : 'Experiencia conceptual de reservas con selección de servicios, calendario mensual interactivo, horarios de mañana/tarde, resumen en vivo y confirmación.',
    locale: isEn ? 'en_US' : 'es_ES',
    canonicalPath: '#/demo/booking-system',
    robots: 'noindex, follow',
  });

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
  const timeSlots = getSlotsForDate(selectedDateIso);
  const morningSlots = timeSlots.filter((s) => s.period === 'morning');
  const afternoonSlots = timeSlots.filter((s) => s.period === 'afternoon');

  const displayDate = new Date(todayStart.getFullYear(), todayStart.getMonth() + monthOffset, 1);
  const displayYear = displayDate.getFullYear();
  const displayMonth = displayDate.getMonth();
  const monthCells = getMonthGridCells(displayYear, displayMonth);
  const monthTitle = `${(isEn ? MONTH_NAMES_EN : MONTH_NAMES_ES)[displayMonth] ?? ''} ${displayYear}`;
  const weekdays = isEn ? WEEKDAYS_EN : WEEKDAYS_ES;

  const handleSelectDate = (iso: string) => {
    setSelectedDateIso(iso);
    const nextSlots = getSlotsForDate(iso);
    const stillAvailable = nextSlots.some((s) => s.time === selectedTime && s.available);
    if (!stillAvailable) {
      const firstOpen = nextSlots.find((s) => s.available);
      if (firstOpen) setSelectedTime(firstOpen.time);
    }
  };

  const validateAndConfirm = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.name = isEn
        ? 'Please enter at least 2 characters for your name.'
        : 'Introduce al menos 2 caracteres para tu nombre.';
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = isEn
        ? 'Please enter a valid email address.'
        : 'Introduce una dirección de correo válida.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = isEn
        ? 'Please enter a contact phone (at least 7 digits).'
        : 'Introduce un teléfono de contacto (mínimo 7 dígitos).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    setConfirmationCode(`CC-DEMO-${suffix}`);
    setCopiedCode(false);
    setStep(5);
  };

  const handleCopyCode = async () => {
    if (!confirmationCode) return;
    try {
      await navigator.clipboard.writeText(confirmationCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  const handleDownloadIcs = () => {
    if (!selectedService || !confirmationCode) return;
    const ics = buildIcsContent({
      title: `CitaClaro (Demo) — ${isEn ? selectedService.nameEn : selectedService.nameEs}`,
      description: isEn
        ? `Simulated reservation ${confirmationCode}. No real meeting scheduled.`
        : `Reserva simulada ${confirmationCode}. No se ha agendado una reunión real.`,
      isoDate: selectedDateIso,
      time: selectedTime,
      durationMinutes: selectedService.durationMinutes,
      code: confirmationCode,
    });
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${confirmationCode.toLowerCase()}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const resetDemo = () => {
    setStep(1);
    setSelectedServiceId('ux-review');
    setSelectedDateIso(defaultIso);
    setSelectedTime(defaultSlot);
    setMonthOffset(initialBooking.offset);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrors({});
    setConfirmationCode('');
    setCopiedCode(false);
  };

  const stepLabels = isEn
    ? ['Service', 'Calendar', 'Time', 'Details']
    : ['Servicio', 'Calendario', 'Horario', 'Datos'];

  const readableDate = formatReadableDate(selectedDateIso, isEn);

  return (
    <div className="min-h-screen bg-[#faf9f6] pt-24 pb-20 sm:pt-28 dark:bg-[#0b110f]">
      <DemoBanner
        isEn={isEn}
        accent="emerald"
        caseStudyPath="/proyecto/citaclaro-booking"
        noteEs="Flujo local sin backend ni cobros reales"
        noteEn="Client-side booking flow only (no backend or payment)"
      />

      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
        {/* Editorial Serif Header */}
        <header className="mb-10 flex flex-col justify-between gap-4 border-b border-stone-200/90 pb-8 md:flex-row md:items-end dark:border-emerald-950/70">
          <div className="max-w-2xl">
            <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-emerald-800 uppercase dark:text-emerald-400">
              CitaClaro · {isEn ? 'Appointment Concierge' : 'Reserva de Sesiones'}
            </p>
            <h1 className="font-serif text-3xl leading-tight font-semibold tracking-tight text-stone-950 sm:text-5xl dark:text-stone-50">
              {isEn
                ? 'Reserve a quiet, focused session.'
                : 'Agenda una sesión clara y sin fricciones.'}
            </h1>
          </div>
          <p className="flex items-center gap-2 font-mono text-xs text-stone-500 dark:text-stone-400">
            <Globe2 className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <span>{isEn ? 'Local browser timezone (demo)' : 'Horario local (simulado)'}</span>
          </p>
        </header>

        {/* Interactive Step Rail */}
        {step <= 4 && (
          <ol
            aria-label={isEn ? 'Booking steps' : 'Pasos de reserva'}
            className="mb-8 grid grid-cols-4 gap-3 sm:gap-5"
          >
            {stepLabels.map((label, idx) => {
              const stepNum = (idx + 1) as 1 | 2 | 3 | 4;
              const isCurrent = step === stepNum;
              const isDone = step > stepNum;
              const canJump = stepNum <= step;
              return (
                <li key={label}>
                  <button
                    type="button"
                    disabled={!canJump}
                    onClick={() => setStep(stepNum)}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`w-full space-y-2.5 text-left transition-opacity ${
                      canJump ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'
                    }`}
                  >
                    <div className="relative h-1 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-emerald-950/90">
                      {isDone && (
                        <span className="absolute inset-0 bg-emerald-700/45 dark:bg-emerald-400/45" />
                      )}
                      {isCurrent && (
                        <motion.span
                          layoutId="citaclaro-progress"
                          className="absolute inset-0 bg-emerald-700 dark:bg-emerald-400"
                        />
                      )}
                    </div>
                    <p
                      className={`flex flex-col font-mono text-[10px] font-semibold tracking-wide sm:flex-row sm:items-center sm:gap-1.5 sm:text-[11px] ${
                        isCurrent
                          ? 'text-emerald-800 dark:text-emerald-300'
                          : isDone
                            ? 'text-stone-800 hover:text-emerald-800 dark:text-stone-200 dark:hover:text-emerald-300'
                            : 'text-stone-500 dark:text-stone-500'
                      }`}
                    >
                      <span className="tabular-nums">0{stepNum}</span>
                      <span className="hidden sm:inline" aria-hidden="true">·</span>
                      <span>{label}</span>
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Main Step Canvas */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_20px_50px_-32px_rgba(28,25,23,0.16)] sm:p-9 dark:border-emerald-950/80 dark:bg-[#111916] dark:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <h2 className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                      {isEn ? 'Choose a session type' : 'Selecciona el tipo de sesión'}
                    </h2>
                    <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
                      {isEn
                        ? 'Select the format that best fits what you want to review.'
                        : 'Elige la duración y el enfoque que mejor se ajusten a tu consulta.'}
                    </p>

                    <div className="mt-6 space-y-3.5">
                      {SERVICES.map((service) => {
                        const active = selectedServiceId === service.id;
                        const deliverables = isEn
                          ? service.deliverablesEn
                          : service.deliverablesEs;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => setSelectedServiceId(service.id)}
                            aria-pressed={active}
                            className={`w-full cursor-pointer rounded-xl border p-5 text-left transition-all ${
                              active
                                ? 'border-emerald-700 bg-emerald-50/50 dark:border-emerald-400 dark:bg-emerald-950/30'
                                : 'border-stone-200 bg-white hover:border-emerald-300 dark:border-emerald-950/80 dark:bg-[#111916] dark:hover:border-emerald-800'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-3.5">
                                <span
                                  aria-hidden="true"
                                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                    active
                                      ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-400 dark:bg-emerald-400 dark:text-stone-950'
                                      : 'border-stone-300 dark:border-stone-600'
                                  }`}
                                >
                                  {active && <Check className="h-3 w-3" />}
                                </span>
                                <div>
                                  <h3 className="text-base font-bold text-stone-950 dark:text-stone-50">
                                    {isEn ? service.nameEn : service.nameEs}
                                  </h3>
                                  <p className="mt-0.5 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                                    {isEn ? service.formatEn : service.formatEs}
                                  </p>
                                </div>
                              </div>
                              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-emerald-800 tabular-nums dark:text-emerald-300">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                {service.duration}
                              </span>
                            </div>

                            <p className="mt-3 pl-8.5 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                              {isEn ? service.descriptionEn : service.descriptionEs}
                            </p>

                            <p className="mt-2.5 pl-8.5 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                              {deliverables.join(' · ')}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-8 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-emerald-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 dark:bg-emerald-500 dark:text-stone-950 dark:hover:bg-emerald-400"
                      >
                        <span>{isEn ? 'Choose date' : 'Elegir fecha'}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                          {monthTitle}
                        </h2>
                        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                          {isEn
                            ? 'Weekdays from tomorrow onward are open for this demo.'
                            : 'Los días laborables a partir de mañana muestran disponibilidad simulada.'}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={monthOffset === 0}
                          onClick={() => setMonthOffset((prev) => Math.max(0, prev - 1))}
                          aria-label={isEn ? 'Previous month' : 'Mes anterior'}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-stone-200 text-stone-700 transition-colors hover:border-emerald-400 hover:text-emerald-800 disabled:cursor-not-allowed disabled:opacity-40 dark:border-emerald-950 dark:text-stone-300 dark:hover:border-emerald-600"
                        >
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={monthOffset >= 2}
                          onClick={() => setMonthOffset((prev) => Math.min(2, prev + 1))}
                          aria-label={isEn ? 'Next month' : 'Mes siguiente'}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-stone-200 text-stone-700 transition-colors hover:border-emerald-400 hover:text-emerald-800 disabled:cursor-not-allowed disabled:opacity-40 dark:border-emerald-950 dark:text-stone-300 dark:hover:border-emerald-600"
                        >
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Weekday Header */}
                    <div className="mb-2 grid grid-cols-7 gap-1 text-center font-mono text-[11px] font-medium text-stone-500 uppercase dark:text-stone-400">
                      {weekdays.map((wd) => (
                        <div key={wd} className="py-1.5">
                          {wd}
                        </div>
                      ))}
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                      {monthCells.map((cell, idx) => {
                        if (!cell) {
                          return <div key={`empty-${idx}`} className="h-11 sm:h-12" />;
                        }
                        const iso = toIsoDate(cell);
                        const dayOfWeek = cell.getDay();
                        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
                        const isPast = cell <= todayStart;
                        const disabled = isWeekend || isPast;
                        const isSelected = selectedDateIso === iso;
                        const openCount = disabled
                          ? 0
                          : getSlotsForDate(iso).filter((s) => s.available).length;
                        const limited = openCount > 0 && openCount <= 5;

                        return (
                          <button
                            key={iso}
                            type="button"
                            disabled={disabled}
                            aria-pressed={isSelected}
                            aria-label={`${formatReadableDate(iso, isEn)}${
                              disabled
                                ? isEn
                                  ? ' (unavailable)'
                                  : ' (no disponible)'
                                : ` (${openCount} ${isEn ? 'slots' : 'horarios'})`
                            }`}
                            onClick={() => handleSelectDate(iso)}
                            className={`relative flex h-11 cursor-pointer flex-col items-center justify-center rounded-xl border text-sm font-semibold tabular-nums transition-all sm:h-12 ${
                              disabled
                                ? 'cursor-not-allowed border-transparent bg-transparent text-stone-300 dark:text-stone-700'
                                : isSelected
                                  ? 'border-emerald-800 bg-emerald-800 text-white shadow-[0_8px_18px_-8px_rgba(6,95,70,0.65)] dark:border-emerald-400 dark:bg-emerald-500 dark:text-stone-950'
                                  : 'border-stone-200/80 bg-[#faf9f6] text-stone-900 hover:border-emerald-500 hover:bg-emerald-50/60 dark:border-emerald-950/80 dark:bg-[#16211d] dark:text-stone-100 dark:hover:border-emerald-500'
                            }`}
                          >
                            <span>{cell.getDate()}</span>
                            {!disabled && (
                              <span
                                aria-hidden="true"
                                className={`mt-1 h-1 w-1 rounded-full ${
                                  isSelected
                                    ? 'bg-emerald-200 dark:bg-stone-950'
                                    : limited
                                      ? 'bg-amber-500'
                                      : 'bg-emerald-600 dark:bg-emerald-400'
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Availability Legend */}
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-200/80 pt-4 font-mono text-[11px] text-stone-500 dark:border-emerald-950/70 dark:text-stone-400">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                        {isEn ? 'Open' : 'Disponible'}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        {isEn ? 'Few slots' : 'Pocas plazas'}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-stone-300 dark:bg-stone-700" />
                        {isEn ? 'Unavailable' : 'No disponible'}
                      </span>
                    </div>

                    <div className="mt-7 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-50 dark:border-emerald-900 dark:text-stone-200 dark:hover:bg-emerald-950/40"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>{isEn ? 'Back' : 'Atrás'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-emerald-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 dark:bg-emerald-500 dark:text-stone-950 dark:hover:bg-emerald-400"
                      >
                        <span>{isEn ? 'Select time' : 'Elegir horario'}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                        {isEn ? 'Pick an available time' : 'Escoge un horario disponible'}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="cursor-pointer font-mono text-xs font-semibold text-emerald-800 underline underline-offset-4 dark:text-emerald-400"
                      >
                        {isEn ? 'Change date' : 'Cambiar fecha'}
                      </button>
                    </div>
                    <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
                      {readableDate}
                    </p>

                    <div className="mt-6 space-y-6">
                      <div>
                        <p className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                          {isEn ? 'Morning' : 'Mañana'}
                        </p>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                          {morningSlots.map((slot) => {
                            const active = selectedTime === slot.time && slot.available;
                            return (
                              <button
                                key={slot.time}
                                type="button"
                                disabled={!slot.available}
                                aria-pressed={active}
                                onClick={() => setSelectedTime(slot.time)}
                                className={`min-h-[48px] rounded-xl border px-3 py-3 font-mono text-sm font-semibold tabular-nums transition-all ${
                                  !slot.available
                                    ? 'cursor-not-allowed border-stone-200/70 bg-stone-100 text-stone-400 line-through dark:border-emerald-950/60 dark:bg-stone-900/40 dark:text-stone-600'
                                    : active
                                      ? 'cursor-pointer border-emerald-800 bg-emerald-800 text-white shadow-[0_8px_18px_-8px_rgba(6,95,70,0.65)] dark:border-emerald-400 dark:bg-emerald-500 dark:text-stone-950'
                                      : 'cursor-pointer border-stone-200 bg-[#faf9f6] text-stone-900 hover:border-emerald-500 dark:border-emerald-950 dark:bg-[#16211d] dark:text-stone-100 dark:hover:border-emerald-400'
                                }`}
                              >
                                {slot.time}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="mb-3 font-mono text-[11px] font-semibold tracking-wider text-stone-500 uppercase dark:text-stone-400">
                          {isEn ? 'Afternoon' : 'Tarde'}
                        </p>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                          {afternoonSlots.map((slot) => {
                            const active = selectedTime === slot.time && slot.available;
                            return (
                              <button
                                key={slot.time}
                                type="button"
                                disabled={!slot.available}
                                aria-pressed={active}
                                onClick={() => setSelectedTime(slot.time)}
                                className={`min-h-[48px] rounded-xl border px-3 py-3 font-mono text-sm font-semibold tabular-nums transition-all ${
                                  !slot.available
                                    ? 'cursor-not-allowed border-stone-200/70 bg-stone-100 text-stone-400 line-through dark:border-emerald-950/60 dark:bg-stone-900/40 dark:text-stone-600'
                                    : active
                                      ? 'cursor-pointer border-emerald-800 bg-emerald-800 text-white shadow-[0_8px_18px_-8px_rgba(6,95,70,0.65)] dark:border-emerald-400 dark:bg-emerald-500 dark:text-stone-950'
                                      : 'cursor-pointer border-stone-200 bg-[#faf9f6] text-stone-900 hover:border-emerald-500 dark:border-emerald-950 dark:bg-[#16211d] dark:text-stone-100 dark:hover:border-emerald-400'
                                }`}
                              >
                                {slot.time}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-50 dark:border-emerald-900 dark:text-stone-200 dark:hover:bg-emerald-950/40"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>{isEn ? 'Back' : 'Atrás'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-emerald-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 dark:bg-emerald-500 dark:text-stone-950 dark:hover:bg-emerald-400"
                      >
                        <span>{isEn ? 'Continue to details' : 'Continuar a tus datos'}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.form
                    key="step-4"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    onSubmit={validateAndConfirm}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50">
                        {isEn ? 'Your contact details' : 'Tus datos de contacto'}
                      </h2>
                      <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                        {isEn
                          ? 'Simulated form: nothing is sent or stored outside this browser.'
                          : 'Formulario simulado: ningún dato se envía ni sale de tu navegador.'}
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-name"
                        className="mb-1.5 block text-sm font-medium text-stone-800 dark:text-stone-200"
                      >
                        {isEn ? 'Full name' : 'Nombre completo'}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'booking-name-error' : undefined}
                        placeholder={isEn ? 'e.g. Alex Rivera' : 'ej. Laura Méndez'}
                        className="w-full rounded-xl border border-stone-300 bg-[#faf9f6] px-4 py-2.5 text-sm text-stone-950 focus:border-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 dark:border-emerald-900 dark:bg-[#16211d] dark:text-stone-50"
                      />
                      {errors.name && (
                        <p id="booking-name-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="booking-email"
                          className="mb-1.5 block text-sm font-medium text-stone-800 dark:text-stone-200"
                        >
                          {isEn ? 'Email address' : 'Correo electrónico'}
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'booking-email-error' : undefined}
                          placeholder="name@example.com"
                          className="w-full rounded-xl border border-stone-300 bg-[#faf9f6] px-4 py-2.5 text-sm text-stone-950 focus:border-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 dark:border-emerald-900 dark:bg-[#16211d] dark:text-stone-50"
                        />
                        {errors.email && (
                          <p id="booking-email-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="mb-1.5 block text-sm font-medium text-stone-800 dark:text-stone-200"
                        >
                          {isEn ? 'Phone number' : 'Teléfono'}
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                          placeholder="+34 600 000 000"
                          className="w-full rounded-xl border border-stone-300 bg-[#faf9f6] px-4 py-2.5 text-sm text-stone-950 focus:border-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 dark:border-emerald-900 dark:bg-[#16211d] dark:text-stone-50"
                        />
                        {errors.phone && (
                          <p id="booking-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="mb-1.5 block text-sm font-medium text-stone-800 dark:text-stone-200"
                      >
                        {isEn ? 'Notes (optional)' : 'Notas (opcional)'}
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          isEn
                            ? 'Briefly describe what you want to review...'
                            : 'Resume brevemente qué tema quieres revisar...'
                        }
                        className="w-full rounded-xl border border-stone-300 bg-[#faf9f6] px-4 py-2.5 text-sm text-stone-950 focus:border-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/35 dark:border-emerald-900 dark:bg-[#16211d] dark:text-stone-50"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-3">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-800 hover:bg-stone-50 dark:border-emerald-900 dark:text-stone-200 dark:hover:bg-emerald-950/40"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>{isEn ? 'Back' : 'Atrás'}</span>
                      </button>
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-emerald-800 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 dark:bg-emerald-500 dark:text-stone-950 dark:hover:bg-emerald-400"
                      >
                        {isEn ? 'Confirm demo booking' : 'Confirmar reserva demo'}
                      </button>
                    </div>
                  </motion.form>
                )}

                {step === 5 && (
                  <motion.output
                    key="step-5"
                    aria-live="polite"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.28 }}
                    className="block"
                  >
                    <div className="text-center">
                      <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
                        <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <h2 className="font-serif text-3xl font-semibold text-stone-950 dark:text-stone-50">
                        {isEn ? 'Reservation confirmed' : 'Reserva confirmada'}
                      </h2>
                      <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                        {isEn
                          ? `Your demo pass for ${fullName.trim()} is ready.`
                          : `Tu pase de demostración para ${fullName.trim()} está listo.`}
                      </p>
                    </div>

                    {/* Ticket / Pass Cutout Block */}
                    <div className="relative mt-8 overflow-hidden rounded-2xl border border-stone-200 bg-[#faf9f6] dark:border-emerald-900/80 dark:bg-[#16211d]">
                      <div className="p-6 text-center">
                        <p className="font-mono text-[10px] font-semibold tracking-widest text-stone-500 uppercase dark:text-stone-400">
                          {isEn ? 'Reference Code' : 'Código de referencia'}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                          <span className="font-mono text-2xl font-bold tracking-widest text-emerald-800 dark:text-emerald-300">
                            {confirmationCode}
                          </span>
                          <button
                            type="button"
                            onClick={() => void handleCopyCode()}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 font-mono text-[11px] font-semibold text-stone-700 transition-colors hover:border-emerald-500 hover:text-emerald-800 dark:border-emerald-900 dark:bg-[#0b110f] dark:text-stone-200 dark:hover:border-emerald-400"
                          >
                            {copiedCode ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                                <span>{isEn ? 'Copied' : 'Copiado'}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>{isEn ? 'Copy' : 'Copiar'}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="border-t border-dashed border-stone-300 px-6 py-5 dark:border-emerald-800/80">
                        <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                          <div>
                            <dt className="font-mono text-[10px] tracking-wider text-stone-500 uppercase dark:text-stone-400">
                              {isEn ? 'Session' : 'Sesión'}
                            </dt>
                            <dd className="mt-1 font-semibold text-stone-950 dark:text-stone-50">
                              {selectedService ? (isEn ? selectedService.nameEn : selectedService.nameEs) : ''}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[10px] tracking-wider text-stone-500 uppercase dark:text-stone-400">
                              {isEn ? 'Date & Time' : 'Fecha y hora'}
                            </dt>
                            <dd className="mt-1 font-semibold text-stone-950 tabular-nums dark:text-stone-50">
                              {readableDate} · {selectedTime}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[10px] tracking-wider text-stone-500 uppercase dark:text-stone-400">
                              {isEn ? 'Attendee' : 'Asistente'}
                            </dt>
                            <dd className="mt-1 text-stone-800 dark:text-stone-200">{fullName.trim()}</dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[10px] tracking-wider text-stone-500 uppercase dark:text-stone-400">
                              {isEn ? 'Contact' : 'Correo'}
                            </dt>
                            <dd className="mt-1 break-all text-stone-800 dark:text-stone-200">
                              {email.trim()}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <p className="mx-auto mt-5 max-w-md text-center text-xs text-stone-500 dark:text-stone-400">
                      {isEn
                        ? 'Simulated confirmation stored only in memory. No email or external invite was sent.'
                        : 'Confirmación simulada en memoria. No se envió correo ni invitación externa.'}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleDownloadIcs}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 dark:bg-emerald-500 dark:text-stone-950 dark:hover:bg-emerald-400"
                      >
                        <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                        <span>{isEn ? 'Download .ics file' : 'Descargar .ics'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={resetDemo}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-900 hover:bg-stone-100 dark:border-emerald-900 dark:text-stone-100 dark:hover:bg-emerald-950/50"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        <span>{isEn ? 'Book another demo slot' : 'Hacer otra reserva demo'}</span>
                      </button>
                    </div>
                  </motion.output>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Persistent Live Booking Summary */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 dark:border-emerald-950/80 dark:bg-[#111916]">
              <div className="mb-5 flex items-center gap-3 border-b border-stone-200/80 pb-4 dark:border-emerald-950/70">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-800 font-serif text-sm font-semibold text-white dark:bg-emerald-500 dark:text-stone-950"
                >
                  CC
                </span>
                <div>
                  <p className="text-sm font-bold text-stone-950 dark:text-stone-50">
                    CitaClaro
                  </p>
                  <p className="font-mono text-[10px] text-stone-500 dark:text-stone-400">
                    {isEn ? 'Live booking summary' : 'Resumen en vivo'}
                  </p>
                </div>
              </div>

              <dl className="space-y-4 text-sm">
                <div className="border-b border-stone-200/70 pb-3.5 dark:border-emerald-950/60">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="font-mono text-[10px] tracking-wider text-stone-500 uppercase dark:text-stone-400">
                      {isEn ? 'Service' : 'Servicio'}
                    </dt>
                    {step > 1 && step < 5 && (
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="cursor-pointer font-mono text-[10px] font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
                      >
                        {isEn ? 'Edit' : 'Editar'}
                      </button>
                    )}
                  </div>
                  <dd className="mt-1 font-semibold text-stone-950 dark:text-stone-50">
                    {selectedService ? (isEn ? selectedService.nameEn : selectedService.nameEs) : ''}
                  </dd>
                  <dd className="mt-0.5 font-mono text-xs text-emerald-800 dark:text-emerald-400">
                    {selectedService?.duration}
                  </dd>
                </div>

                <div className="border-b border-stone-200/70 pb-3.5 dark:border-emerald-950/60">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="font-mono text-[10px] tracking-wider text-stone-500 uppercase dark:text-stone-400">
                      {isEn ? 'Date' : 'Fecha'}
                    </dt>
                    {step > 2 && step < 5 && (
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="cursor-pointer font-mono text-[10px] font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
                      >
                        {isEn ? 'Edit' : 'Editar'}
                      </button>
                    )}
                  </div>
                  <dd className="mt-1 font-semibold text-stone-950 tabular-nums dark:text-stone-50">
                    {readableDate}
                  </dd>
                </div>

                <div className={fullName.trim() ? 'border-b border-stone-200/70 pb-3.5 dark:border-emerald-950/60' : ''}>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="font-mono text-[10px] tracking-wider text-stone-500 uppercase dark:text-stone-400">
                      {isEn ? 'Time slot' : 'Horario'}
                    </dt>
                    {step > 3 && step < 5 && (
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="cursor-pointer font-mono text-[10px] font-semibold text-emerald-800 hover:underline dark:text-emerald-400"
                      >
                        {isEn ? 'Edit' : 'Editar'}
                      </button>
                    )}
                  </div>
                  <dd className="mt-1 font-mono text-base font-semibold text-stone-950 tabular-nums dark:text-stone-50">
                    {selectedTime}
                  </dd>
                </div>

                {fullName.trim() && (
                  <div>
                    <dt className="font-mono text-[10px] tracking-wider text-stone-500 uppercase dark:text-stone-400">
                      {isEn ? 'Attendee' : 'Asistente'}
                    </dt>
                    <dd className="mt-1 font-semibold text-stone-950 dark:text-stone-50">
                      {fullName.trim()}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </aside>
        </div>
      </div>

      <DemoSummaryFooter
        isEn={isEn}
        accent="emerald"
        objectiveEs="Diseñar una experiencia de reserva editorial y serena con calendario mensual real, horarios organizados y confirmación memorable."
        objectiveEn="Design a calm editorial booking flow featuring a full interactive monthly calendar, structured time slots, and a memorable confirmation pass."
        featuresEs={[
          'Calendario mensual navegable con días hábiles e indicadores de disponibilidad',
          'Horarios de mañana/tarde distintos por fecha con ajuste automático',
          'Resumen persistente, validación inline, copia de código y descarga .ics',
        ]}
        featuresEn={[
          'Navigable monthly calendar with weekday rules and availability dots',
          'Date-specific morning and afternoon slots with automatic fallback',
          'Sticky live summary, inline validation, copyable code, and .ics export',
        ]}
        stack={
          isEn
            ? ['React', 'TypeScript', 'Tailwind CSS', 'Motion']
            : ['React', 'TypeScript', 'Tailwind CSS', 'Motion']
        }
      />
    </div>
  );
}
