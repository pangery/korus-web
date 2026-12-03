import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Truck, CheckCircle2, ArrowRight } from '../Icons';

interface StoryStep {
  id: string;
  step: string;
  label: string;
  title: string;
  description: string;
  metrics: { label: string; value: string }[];
  visualTitle: string;
  visualSubtitle: string;
  highlights: string[];
  accent: string;
}

const STEPS: StoryStep[] = [
  {
    id: 'vario-sync',
    step: '01',
    label: 'ERP Altus Vario ↔ Upgates',
    title: '6 500+ produktů a skladů v reálném čase',
    description:
      'Rozdílová (delta) synchronizace přenáší pouze reálné změny cen, zásob a variant. Šetří denní API limit 60 000 požadavků a drží e-shop i sklad v Podbořanech 100% sladěný.',
    metrics: [
      { label: 'Synchronizace', value: 'Delta Sync' },
      { label: 'API strop Upgates', value: '60 000 / den' },
    ],
    visualTitle: 'Živý datový tok Vario ↔ Upgates',
    visualSubtitle: 'Idempotentní fronta + retry logika bez ztráty objednávky',
    highlights: [
      'Produkty, varianty, SKU a EAN kódy přímo z Varia',
      'Až 300 nezávislých ceníků + individuální B2B slevy',
      'Obousměrné stavy objednávek (Přijato → Expedováno)',
    ],
    accent: 'from-[#e64d12] to-amber-500',
  },
  {
    id: 'b2b-ares',
    step: '02',
    label: 'B2B Portál & Foxentry',
    title: 'Nákup pro firmy na pár kliknutí',
    description:
      'Po zadání IČO doplněk Foxentry okamžitě načte firmu i DIČ z ARES. Schválení velkoobchodní partneři vidí ceny bez DPH, nakupují na fakturu se splatností 14 dní a čerpají náhradní plnění.',
    metrics: [
      { label: 'Registrace B2B', value: 'ARES / Foxentry' },
      { label: 'Splatnost', value: 'Faktura 14 dní' },
    ],
    visualTitle: 'Automatizovaný B2B košík',
    visualSubtitle: 'OSS režim pro EU i Reverse Charge po ověření DIČ',
    highlights: [
      'Přepínání zobrazení cen s DPH (B2C) a bez DPH (B2B)',
      'Vyhledávání variant přímo podle EAN a OEM kódů',
      'Samostatná CZ B2B mutace i expanze SK, DE, PL, HU',
    ],
    accent: 'from-emerald-600 to-teal-500',
  },
  {
    id: 'logistika',
    step: '03',
    label: 'Logistika & Platby',
    title: 'Chytré váhové limity a rychlá expedice',
    description:
      'Vario posílá hmotnost každého kusu v gramech. Košík automaticky skryje Zásilkovnu nad 5 kg, předá Branch ID výdejního místa zpět do Varia a umožní platbu přes GP WebPay včetně Apple Pay a Google Pay.',
    metrics: [
      { label: 'Kontrola váhy', value: 'Automatická (g)' },
      { label: 'Platební brána', value: 'GP WebPay' },
    ],
    visualTitle: 'Bezchybný průchod košíkem',
    visualSubtitle: 'PPL, Zásilkovna, Balíkovna & Osobní odběr Podbořany',
    highlights: [
      'XML tag <BRANCH_ID> přímo pro tisk štítků ve Variu',
      'Doprava zdarma od 2 500 Kč s živým indikátorem',
      'Apple Pay, Google Pay, dobírka i bankovní převod',
    ],
    accent: 'from-blue-600 to-indigo-500',
  },
  {
    id: 'seo-eaa',
    step: '04',
    label: 'SEO, Rychlost & EAA 2025',
    title: 'Připraveno na růst bez propadu návštěvnosti',
    description:
      'Exaktní 301 redirect mapa chrání stávající pozice ve vyhledávačích. Parametrické stránky Upgates v34 přivádějí nový long-tail traffic a čistý kód splňuje Core Web Vitals i European Accessibility Act.',
    metrics: [
      { label: 'Core Web Vitals', value: 'LCP ≤ 2,5 s' },
      { label: 'Přístupnost', value: 'EAA 2025 Ready' },
    ],
    visualTitle: 'Technická excelence & Compliance',
    visualSubtitle: 'Parametrické SEO stránky + JSON-LD + PDF bezpečnostní listy',
    highlights: [
      '100% 301 přesměrování starých URL na nové /p/ a /k/',
      'Bezpečnostní listy PDF přímo jako přílohy u chemie',
      'Sjednocený poměr fotek bez poskakování stránky (CLS ≤ 0,1)',
    ],
    accent: 'from-slate-800 to-slate-600',
  },
];

export const ScrollStoryShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-index'));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const current = STEPS[activeIndex];

  return (
    <section
      id="architektura"
      className="py-14 sm:py-20 bg-white dark:bg-[#171a21] border-y border-gray-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#e64d12]">
            Proč nový Korus-eshop.cz prodává lépe
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 dark:text-white tracking-tight mt-2">
            Od skladu ve Variu až po doručení zákazníkovi
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-zinc-400 mt-3">
            Scrollujte níže a prohlédněte si, jak jednotlivé části nového řešení na platformě Upgates
            spolupracují v reálném provozu.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Scrollable Narrative Steps */}
          <div className="lg:col-span-6 space-y-6">
            {STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-step-index={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`p-6 rounded-sm border transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-gray-50 dark:bg-[#13161c] border-[#c93b0e] border-l-2 shadow-sm'
                      : 'bg-white dark:bg-[#13161c]/70 border-gray-200 dark:border-zinc-800 opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded-xs tabular-nums ${
                        isActive
                          ? 'bg-[#c93b0e] text-white'
                          : 'bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-zinc-400'
                      }`}
                    >
                      {step.step}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-zinc-400">
                      {step.label}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sticky Interactive Visual Panel (Scroll WOW Effect) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="rounded-sm overflow-hidden border border-gray-200 dark:border-zinc-800 bg-[#0f1115] text-white shadow-xl">
              {/* Dynamic Top Accent */}
              <div
                className={`h-1 w-full bg-gradient-to-r ${current.accent} transition-all duration-500`}
              />

              <div className="p-6 sm:p-8">
                {/* Step Progress Bars */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className="flex items-center gap-1.5">
                    {STEPS.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Krok ${s.step}`}
                        className={`h-1 transition-all duration-300 cursor-pointer ${
                          idx === activeIndex ? 'w-10 bg-[#dc4a1a]' : 'w-3 bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-mono tabular-nums text-gray-400">
                    Krok {current.step} / 0{STEPS.length}
                  </span>
                </div>

                {/* Animated Content Switch */}
                <div key={current.id} className="space-y-6 animate-fade-in">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#dc4a1a] mb-2">
                      {activeIndex === 2 ? (
                        <Truck className="w-4 h-4" />
                      ) : (
                        <ShieldCheck className="w-4 h-4" />
                      )}
                      <span>{current.label}</span>
                    </div>
                    <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {current.visualTitle}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-400 mt-1">
                      {current.visualSubtitle}
                    </p>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-3">
                    {current.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-3.5 rounded-sm bg-white/[0.04] border border-white/10"
                      >
                        <div className="text-[11px] uppercase tracking-wider text-gray-400">{m.label}</div>
                        <div className="text-base sm:text-lg font-bold tabular-nums text-white mt-0.5">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bullet Highlights */}
                  <ul className="space-y-2.5 pt-2">
                    {current.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-gray-200">
                        <CheckCircle2 className="w-4 h-4 text-[#dc4a1a] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <a
                      href="#katalog"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f05a1f] hover:text-orange-400 transition-colors"
                    >
                      <span>Vyzkoušet v živém katalogu</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-[11px] font-mono text-gray-500">
                      Upgates v35 • Designer 5.1
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
