import { motion } from 'motion/react';
import { useState } from 'react';
import { FadeIn } from '@/components/ui/FadeIn';
import { useLanguage } from '@/context/LanguageContext';

interface ContrastPreset {
  readonly label: string;
  readonly fg: string;
  readonly bg: string;
}

const CONTRAST_PRESETS: readonly ContrastPreset[] = [
  { label: 'Navy / White', fg: '#0f172a', bg: '#ffffff' },
  { label: 'Blue / Dark', fg: '#60a5fa', bg: '#0b1120' },
  { label: 'White / Blue', fg: '#ffffff', bg: '#2563eb' },
  { label: 'Muted / Light', fg: '#64748b', bg: '#f8fafc' },
];

type SpringMode = 'soft' | 'snappy' | 'firm';

const SPRING_CONFIGS: Record<SpringMode, { stiffness: number; damping: number; labelEs: string; labelEn: string }> = {
  soft: { stiffness: 140, damping: 18, labelEs: 'Suave', labelEn: 'Soft' },
  snappy: { stiffness: 320, damping: 24, labelEs: 'Ágil', labelEn: 'Snappy' },
  firm: { stiffness: 520, damping: 34, labelEs: 'Firme', labelEn: 'Firm' },
};

function relativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) {
    return 0;
  }
  const [r = 0, g = 0, b = 0] = [0, 2, 4].map((offset) => {
    const raw = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return raw <= 0.03928 ? raw / 12.92 : Math.pow((raw + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function getContrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function LabSection() {
  const { language } = useLanguage();
  const isEn = language === 'en';

  const [springMode, setSpringMode] = useState<SpringMode>('snappy');
  const [toggleOn, setToggleOn] = useState(true);
  const [presetIndex, setPresetIndex] = useState(0);
  const [scaleSize, setScaleSize] = useState(28);

  const fallbackPreset: ContrastPreset = { label: 'Navy / White', fg: '#0f172a', bg: '#ffffff' };
  const activePreset = CONTRAST_PRESETS[presetIndex] ?? CONTRAST_PRESETS[0] ?? fallbackPreset;
  const ratio = getContrastRatio(activePreset.fg, activePreset.bg);
  const passesAA = ratio >= 4.5;
  const passesAAA = ratio >= 7;

  return (
    <section
      id="lab"
      className="mx-auto w-full max-w-6xl scroll-mt-24 border-t border-slate-200 px-4 py-16 sm:px-6 sm:py-24 dark:border-slate-800"
    >
      <FadeIn>
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="mb-2 font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase dark:text-blue-400">
            LAB · {isEn ? 'Digital explorations' : 'Exploraciones digitales'}
          </p>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {isEn ? 'Interactive UI Experiments' : 'Experimentos UI Interactivos'}
          </h2>
          <p className="text-base text-slate-600 sm:text-lg dark:text-slate-400">
            {isEn
              ? 'Small live components exploring motion physics, accessibility contrast, and fluid typography.'
              : 'Pequeñas pruebas en vivo sobre física de movimiento, contraste accesible y tipografía fluida.'}
          </p>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <FadeIn delay={0.04}>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
            <div>
              <p className="mb-1 font-mono text-[11px] font-medium text-slate-600 dark:text-slate-400">
                01 · {isEn ? 'Microinteraction' : 'Microinteracción'}
              </p>
              <h3 className="mb-4 text-lg font-bold text-slate-950 dark:text-white">
                {isEn ? 'Spring Physics Switch' : 'Interruptor con Física'}
              </h3>

              <div className="mb-5 flex min-h-[104px] items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#0b1120]">
                <button
                  type="button"
                  role="switch"
                  aria-checked={toggleOn}
                  aria-label={isEn ? 'Test spring toggle' : 'Probar interruptor con física'}
                  onClick={() => setToggleOn((prev) => !prev)}
                  className={`flex h-10 w-20 cursor-pointer items-center rounded-full p-1 transition-colors ${
                    toggleOn ? 'justify-end bg-blue-600' : 'justify-start bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <motion.span
                    layout
                    transition={{
                      type: 'spring',
                      stiffness: SPRING_CONFIGS[springMode].stiffness,
                      damping: SPRING_CONFIGS[springMode].damping,
                    }}
                    className="h-8 w-8 rounded-full bg-white shadow-sm"
                  />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              {(['soft', 'snappy', 'firm'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={springMode === mode}
                  onClick={() => setSpringMode(mode)}
                  className={`inline-flex min-h-[36px] cursor-pointer items-center border-b-2 px-2 pb-1 text-xs font-semibold transition-colors ${
                    springMode === mode
                      ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                      : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {isEn ? SPRING_CONFIGS[mode].labelEn : SPRING_CONFIGS[mode].labelEs}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
            <div>
              <p className="mb-1 font-mono text-[11px] font-medium text-slate-600 dark:text-slate-400">
                02 · {isEn ? 'Accessibility' : 'Accesibilidad'}
              </p>
              <h3 className="mb-4 text-lg font-bold text-slate-950 dark:text-white">
                {isEn ? 'WCAG Contrast Checker' : 'Verificador WCAG'}
              </h3>

              <div
                style={{ backgroundColor: activePreset.bg, color: activePreset.fg }}
                className="mb-5 flex min-h-[104px] flex-col items-center justify-center rounded-xl border border-slate-200/80 p-4 text-center transition-colors dark:border-slate-700"
              >
                <span className="text-2xl font-bold tabular-nums">{ratio.toFixed(2)}:1</span>
                <span className="mt-1 font-mono text-[11px] font-semibold">
                  AA {passesAA ? '✓' : '×'} · AAA {passesAAA ? '✓' : '×'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1 border-t border-slate-100 pt-3 dark:border-slate-800">
              <div className="flex items-center">
                {CONTRAST_PRESETS.map((preset, index) => (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={presetIndex === index}
                    onClick={() => setPresetIndex(index)}
                    className={`flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-full transition-opacity ${
                      presetIndex === index ? 'opacity-100' : 'opacity-55 hover:opacity-90'
                    }`}
                    aria-label={preset.label}
                  >
                    <span
                      style={{ backgroundColor: preset.bg, borderColor: preset.fg }}
                      className="h-3.5 w-3.5 rounded-full border-2"
                    />
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
                {activePreset.label}
              </span>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 dark:border-slate-800 dark:bg-[#111827]">
            <div>
              <p className="mb-1 font-mono text-[11px] font-medium text-slate-600 dark:text-slate-400">
                03 · {isEn ? 'UI Tokens' : 'Tokens UI'}
              </p>
              <h3 className="mb-4 text-lg font-bold text-slate-950 dark:text-white">
                {isEn ? 'Fluid Type Scale' : 'Escala Tipográfica'}
              </h3>

              <div className="mb-5 flex min-h-[104px] items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-4 text-center dark:border-slate-800 dark:bg-[#0b1120]">
                <span
                  style={{ fontSize: `${scaleSize}px` }}
                  className="leading-none font-bold tracking-tight text-slate-950 transition-all duration-150 dark:text-white"
                >
                  Aa · EBG
                </span>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-600 dark:text-slate-400">
                <label htmlFor="lab-type-scale">
                  {isEn ? 'Size' : 'Tamaño'}
                </label>
                <span className="tabular-nums">{scaleSize}px</span>
              </div>
              <input
                id="lab-type-scale"
                type="range"
                min={18}
                max={42}
                value={scaleSize}
                onChange={(event) => setScaleSize(Number(event.target.value))}
                className="min-h-[36px] w-full cursor-pointer accent-blue-600"
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
