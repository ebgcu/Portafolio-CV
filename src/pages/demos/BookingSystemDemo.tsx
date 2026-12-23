import { ArrowLeft, ArrowRight, CheckCircle2, Clock, RotateCcw } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { DemoBanner, DemoSummaryFooter } from '@/components/ui/DemoChrome';
import { useLanguage } from '@/context/LanguageContext';
import { usePageMeta } from '@/hooks/usePageMeta';

interface ServiceOption {
  readonly id: string;
  readonly nameEs: string;
  readonly nameEn: string;
  readonly duration: string;
  readonly descriptionEs: string;
  readonly descriptionEn: string;
}

interface DayOption {
  readonly id: string;
  readonly weekdayEs: string;
  readonly weekdayEn: string;
  readonly day: string;
  readonly monthEs: string;
  readonly monthEn: string;
}

interface TimeSlot {
  readonly time: string;
  readonly available: boolean;
}

const SERVICES: readonly ServiceOption[] = [
  {
    id: 'ux-review',
    nameEs: 'Revisión UX de pantalla',
    nameEn: 'UX Screen Review',
    duration: '30 min',
    descriptionEs: 'Análisis de jerarquía visual, fricción en formularios y mejoras rápidas.',
    descriptionEn: 'Visual hierarchy check, form friction review, and quick wins.',
  },
  {
    id: 'product-discovery',
    nameEs: 'Sesión de descubrimiento',
    nameEn: 'Product Discovery Session',
    duration: '45 min',
    descriptionEs: 'Definición de alcance inicial, flujos críticos y prioridades de interfaz.',
    descriptionEn: 'Initial scope definition, critical user flows, and UI priorities.',
  },
  {
    id: 'frontend-audit',
    nameEs: 'Consulta de frontend',
    nameEn: 'Frontend Consultation',
    duration: '60 min',
    descriptionEs: 'Revisión de arquitectura de componentes, rendimiento y accesibilidad.',
    descriptionEn: 'Component architecture, performance, and accessibility review.',
  },
];

const DAYS: readonly DayOption[] = [
  { id: 'd1', weekdayEs: 'Lun', weekdayEn: 'Mon', day: '12', monthEs: 'May', monthEn: 'May' },
  { id: 'd2', weekdayEs: 'Mar', weekdayEn: 'Tue', day: '13', monthEs: 'May', monthEn: 'May' },
  { id: 'd3', weekdayEs: 'Mié', weekdayEn: 'Wed', day: '14', monthEs: 'May', monthEn: 'May' },
  { id: 'd4', weekdayEs: 'Jue', weekdayEn: 'Thu', day: '15', monthEs: 'May', monthEn: 'May' },
  { id: 'd5', weekdayEs: 'Vie', weekdayEn: 'Fri', day: '16', monthEs: 'May', monthEn: 'May' },
];

const DAY_SLOTS: Record<string, readonly TimeSlot[]> = {
  d1: [
    { time: '09:30', available: true },
    { time: '10:30', available: false },
    { time: '11:30', available: true },
    { time: '14:00', available: true },
    { time: '15:30', available: false },
    { time: '16:30', available: true },
  ],
  d2: [
    { time: '09:30', available: false },
    { time: '10:30', available: true },
    { time: '11:30', available: true },
    { time: '14:00', available: false },
    { time: '15:30', available: true },
    { time: '16:30', available: true },
  ],
  d3: [
    { time: '09:30', available: true },
    { time: '10:30', available: true },
    { time: '11:30', available: false },
    { time: '14:00', available: true },
    { time: '15:30', available: true },
    { time: '16:30', available: false },
  ],
  d4: [
    { time: '09:30', available: true },
    { time: '10:30', available: false },
    { time: '11:30', available: false },
    { time: '14:00', available: true },
    { time: '15:30', available: true },
    { time: '16:30', available: true },
  ],
  d5: [
    { time: '09:30', available: true },
    { time: '10:30', available: true },
    { time: '11:30', available: true },
    { time: '14:00', available: false },
    { time: '15:30', available: false },
    { time: '16:30', available: true },
  ],
};
const DEFAULT_SLOTS: readonly TimeSlot[] = DAY_SLOTS.d1 ?? [];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
}

export default function BookingSystemDemo() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('ux-review');
  const [selectedDayId, setSelectedDayId] = useState<string>('d1');
  const [selectedTime, setSelectedTime] = useState<string>('11:30');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmationCode, setConfirmationCode] = useState('');

  usePageMeta({
    title: isEn
      ? 'CitaClaro — Booking System Demo | Edgar Betancourt'
      : 'CitaClaro — Demo Sistema de Reservas | Edgar Betancourt',
    description: isEn
      ? 'Interactive 4-step concept booking flow with service selection, date/time availability, inline validation, and demo confirmation.'
      : 'Demo interactiva conceptual de reservas en 4 pasos con selección de servicio, fecha, horario, validación y confirmación.',
    locale: isEn ? 'en_US' : 'es_ES',
    canonicalPath: '#/demo/booking-system',
    robots: 'noindex, follow',
  });

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
  const selectedDay = DAYS.find((d) => d.id === selectedDayId) ?? DAYS[0];
  const timeSlots = DAY_SLOTS[selectedDayId] ?? DEFAULT_SLOTS;

  const handleSelectDay = (dayId: string) => {
    setSelectedDayId(dayId);
    const nextSlots = DAY_SLOTS[dayId] ?? DEFAULT_SLOTS;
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
    setStep(5);
  };

  const resetDemo = () => {
    setStep(1);
    setSelectedServiceId('ux-review');
    setSelectedDayId('d1');
    setSelectedTime('11:30');
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrors({});
    setConfirmationCode('');
  };

  const stepLabels = isEn
    ? ['Service', 'Date', 'Time', 'Details']
    : ['Servicio', 'Fecha', 'Horario', 'Datos'];

  return (
    <div className="min-h-screen pt-24 pb-20 sm:pt-28">
      <DemoBanner
        isEn={isEn}
        caseStudyPath="/proyecto/citaclaro-booking"
        noteEs="Flujo local sin backend ni cobros reales"
        noteEn="Client-side booking flow only (no backend or payment)"
      />

      <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 sm:pt-12">
        <header className="mb-8">
          <p className="mb-1.5 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            CitaClaro · {isEn ? '4-Step Booking Flow' : 'Flujo de Reserva en 4 Pasos'}
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {isEn ? 'Schedule a demo session' : 'Agenda una sesión de demostración'}
          </h1>
        </header>

        {step <= 4 && (
          <ol className="mb-8 grid grid-cols-4 gap-2" aria-label={isEn ? 'Booking steps' : 'Pasos de reserva'}>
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
                    className={`w-full space-y-2 text-left ${canJump ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                  >
                    <div
                      className={`h-1.5 rounded-full transition-colors ${
                        isDone || isCurrent
                          ? 'bg-blue-600 dark:bg-blue-400'
                          : 'bg-slate-200 dark:bg-slate-800'
                      }`}
                    />
                    <p
                      className={`font-mono text-[11px] font-semibold ${
                        isCurrent
                          ? 'text-blue-600 dark:text-blue-400'
                          : isDone
                            ? 'text-slate-800 hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400'
                            : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      0{stepNum} · {label}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#111827]">
              {step === 1 && (
                <div>
                  <h2 className="mb-5 text-xl font-bold text-slate-950 dark:text-white">
                    {isEn ? '1. Choose a service' : '1. Selecciona un servicio'}
                  </h2>
                  <div className="space-y-3">
                    {SERVICES.map((service) => {
                      const active = selectedServiceId === service.id;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => setSelectedServiceId(service.id)}
                          aria-pressed={active}
                          className={`w-full cursor-pointer rounded-xl border p-5 text-left transition-colors ${
                            active
                              ? 'border-blue-600 bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/30'
                              : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-base font-bold text-slate-950 dark:text-white">
                              {isEn ? service.nameEn : service.nameEs}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-600 dark:text-slate-300">
                              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                              {service.duration}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                            {isEn ? service.descriptionEn : service.descriptionEs}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-7 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                      <span>{isEn ? 'Continue to date' : 'Continuar a fecha'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="mb-5 text-xl font-bold text-slate-950 dark:text-white">
                    {isEn ? '2. Select a date' : '2. Elige una fecha'}
                  </h2>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                    {DAYS.map((item) => {
                      const active = selectedDayId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectDay(item.id)}
                          aria-pressed={active}
                          className={`flex cursor-pointer flex-col items-center rounded-xl border px-3 py-4 transition-colors ${
                            active
                              ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-400 dark:bg-blue-500'
                              : 'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-100'
                          }`}
                        >
                          <span
                            className={`font-mono text-[11px] uppercase ${
                              active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {isEn ? item.weekdayEn : item.weekdayEs}
                          </span>
                          <span className="mt-1 text-2xl font-bold tabular-nums">{item.day}</span>
                          <span
                            className={`text-xs ${
                              active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {isEn ? item.monthEn : item.monthEs}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-7 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>{isEn ? 'Back' : 'Atrás'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                      <span>{isEn ? 'Continue to time' : 'Continuar a horario'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="mb-2 text-xl font-bold text-slate-950 dark:text-white">
                    {isEn ? '3. Pick an available time' : '3. Escoge un horario disponible'}
                  </h2>
                  <p className="mb-5 text-sm text-slate-500 dark:text-slate-400">
                    {isEn
                      ? 'Unavailable slots are disabled to prevent conflicting requests.'
                      : 'Los horarios ocupados aparecen deshabilitados para evitar conflictos.'}
                  </p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {timeSlots.map((slot) => {
                      const active = selectedTime === slot.time && slot.available;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          aria-pressed={active}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`rounded-xl border px-4 py-3.5 font-mono text-sm font-semibold transition-colors ${
                            !slot.available
                              ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 line-through dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-600'
                              : active
                                ? 'cursor-pointer border-blue-600 bg-blue-600 text-white dark:border-blue-400 dark:bg-blue-500'
                                : 'cursor-pointer border-slate-200 bg-white text-slate-900 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {slot.time}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-7 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>{isEn ? 'Back' : 'Atrás'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                      <span>{isEn ? 'Continue to details' : 'Continuar a tus datos'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <form onSubmit={validateAndConfirm} noValidate className="space-y-5">
                  <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                    {isEn ? '4. Your contact details' : '4. Tus datos de contacto'}
                  </h2>

                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-1.5 block text-sm font-medium text-slate-800 dark:text-slate-200"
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
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                    {errors.name && (
                      <p id="booking-name-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="mb-1.5 block text-sm font-medium text-slate-800 dark:text-slate-200"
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
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                      {errors.email && (
                        <p id="booking-email-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-sm font-medium text-slate-800 dark:text-slate-200"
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
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                      />
                      {errors.phone && (
                        <p id="booking-phone-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="mb-1.5 block text-sm font-medium text-slate-800 dark:text-slate-200"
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
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 focus:border-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      <span>{isEn ? 'Back' : 'Atrás'}</span>
                    </button>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                    >
                      {isEn ? 'Confirm demo booking' : 'Confirmar reserva demo'}
                    </button>
                  </div>
                </form>
              )}

              {step === 5 && (
                <output aria-live="polite" className="block py-6 text-center">
                  <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-950 dark:text-white">
                    {isEn ? 'Demo booking confirmed' : 'Reserva de demostración confirmada'}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {isEn
                      ? `Reference code for ${fullName.trim()}:`
                      : `Código de referencia para ${fullName.trim()}:`}
                  </p>
                  <p className="mt-3 inline-block rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 font-mono text-lg font-bold tracking-wider text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-blue-400">
                    {confirmationCode}
                  </p>
                  <p className="mx-auto mt-4 max-w-md text-xs text-slate-500 dark:text-slate-400">
                    {isEn
                      ? 'This is a simulated confirmation stored only in memory. No email or real calendar event was sent.'
                      : 'Esta es una confirmación simulada en memoria. No se envió correo ni se creó evento real.'}
                  </p>
                  <button
                    type="button"
                    onClick={resetDemo}
                    className="mt-7 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>{isEn ? 'Book another demo slot' : 'Hacer otra reserva demo'}</span>
                  </button>
                </output>
              )}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
              <h2 className="mb-4 font-mono text-xs font-bold tracking-widest text-slate-500 uppercase dark:text-slate-400">
                {isEn ? 'Booking Summary' : 'Resumen'}
              </h2>
              <dl className="space-y-4 text-sm">
                <div className="border-b border-slate-200/80 pb-3 dark:border-slate-800">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    {isEn ? 'Service' : 'Servicio'}
                  </dt>
                  <dd className="mt-1 font-semibold text-slate-950 dark:text-white">
                    {selectedService ? (isEn ? selectedService.nameEn : selectedService.nameEs) : ''}
                  </dd>
                  <dd className="font-mono text-xs text-blue-600 dark:text-blue-400">
                    {selectedService?.duration}
                  </dd>
                </div>
                <div className="border-b border-slate-200/80 pb-3 dark:border-slate-800">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    {isEn ? 'Date' : 'Fecha'}
                  </dt>
                  <dd className="mt-1 font-semibold text-slate-950 dark:text-white">
                    {selectedDay
                      ? `${isEn ? selectedDay.weekdayEn : selectedDay.weekdayEs} ${selectedDay.day} ${isEn ? selectedDay.monthEn : selectedDay.monthEs}`
                      : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">
                    {isEn ? 'Time slot' : 'Horario'}
                  </dt>
                  <dd className="mt-1 font-mono font-semibold text-slate-950 dark:text-white">
                    {selectedTime}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>

      <DemoSummaryFooter
        isEn={isEn}
        objectiveEs="Guiar al usuario por un proceso de reserva en pasos breves, reduciendo errores de disponibilidad y validación de datos."
        objectiveEn="Guide users through a short multi-step booking flow, reducing availability conflicts and form-entry errors."
        featuresEs={[
          'Progreso interactivo en 4 pasos (servicio, fecha, horario y datos)',
          'Disponibilidad de horarios distinta según el día seleccionado',
          'Validación inline en cliente y confirmación con código de referencia',
        ]}
        featuresEn={[
          'Interactive 4-step progress (service, date, time, details)',
          'Day-specific time slot availability with automatic fallback',
          'Inline client validation and confirmation reference code',
        ]}
        stack={
          isEn
            ? ['React', 'TypeScript', 'Tailwind CSS', 'Inline validation']
            : ['React', 'TypeScript', 'Tailwind CSS', 'Validación inline']
        }
      />
    </div>
  );
}
