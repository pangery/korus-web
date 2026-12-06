import React, { useEffect, useState } from 'react';
import { ArrowRight, Truck, ShieldCheck, CheckCircle2, Download } from '../Icons';

export interface HeroProps {
  onOpenBrochure: () => void;
}

const SLIDES = [
  {
    id: 'enterprise-oopp',
    num: '01',
    shortLabel: 'Pro lidi & stroje',
    badge: 'Spolehlivost v reálném provozu',
    title: 'Pro lidi. Pro stroje. Pro výkon.',
    description:
      'KORUS je technologický partner profesionálů, kteří drží průmysl v chodu. Dodáváme OOPP, pracovní oděvy DYKENO®, ochranu strojů DYKENO Defender i systémovou logistiku z Podbořan.',
    cta: 'Prohlédnout sortiment',
    href: '#sortiment',
    image: 'assets/korus-hq-hero.jpg',
    imageAlt: 'Sídlo a distribuční centrum KORUS EU a.s. Podbořany',
  },
  {
    id: 'dykeno-odevy',
    num: '02',
    shortLabel: 'DYKENO® & Branding',
    badge: 'Vlastní vývoj a dílna',
    title: 'Pracovní oděvy a obuv DYKENO® s firemním logem',
    description:
      'Certifikovaná obuv S3S a oděvy s výztuhami Cordura® 500D pro náročný provoz. Vlastní dílna v ČR pro sítotisk, DTF i strojní výšivku s odolností do 90 °C.',
    cta: 'Prohlédnout služby',
    href: '#sluzby',
    image: 'assets/dykeno_premium-863x1024.jpg',
    imageAlt: 'Pracovní oděvy DYKENO Premium',
  },
  {
    id: 'b2b-velkoobchod',
    num: '03',
    shortLabel: 'Náhradní plnění & B2B',
    badge: 'Zákon č. 435/2004 Sb.',
    title: '100% náhradní plnění a B2B portál na míru',
    description:
      'Individuální smluvní ceníky napojené na ERP, limity spotřeby na jednotlivá střediska, splatnost faktur a garantovaná evidence v elektronickém portálu MPSV.',
    cta: 'Podmínky náhradního plnění',
    href: '#partneri',
    image: 'assets/tech-863x1024.jpg',
    imageAlt: 'Ochranné rukavice DYKENO Tech pro průmysl',
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenBrochure }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slide = SLIDES[activeSlide];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <div id="top" className="hero-pinned-content relative overflow-hidden bg-[#0c0e12] min-h-[100svh] flex flex-col justify-center pt-28 md:pt-36 pb-10">
      {/* Full-bleed KORUS HQ background image */}
      <img
        src={`${import.meta.env.BASE_URL}assets/korus-hq-hero.jpg`}
        alt="Sídlo společnosti KORUS EU a.s. Podbořany"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-40 dark:opacity-35 pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0e12]/75 via-[#0c0e12]/55 to-[#0c0e12]/90 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Upgates Designer 5.1 Homepage Layout: Main Carousel + 2 Side Promo Banners (§21.5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Main Carousel (8 cols) */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-8 relative rounded-sm overflow-hidden bg-gray-950 text-white min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] flex flex-col justify-between border border-gray-800"
          >
            <img
              key={slide.id}
              src={`${import.meta.env.BASE_URL}${slide.image}`}
              alt={slide.imageAlt}
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-45 hero-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c0e12]/95 via-[#0c0e12]/70 to-transparent" />

            {/* Top Slide Arrows */}
            <div className="relative z-10 px-8 sm:px-12 lg:px-14 pt-6 flex items-center justify-end gap-4">
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
                  aria-label="Předchozí snímek"
                  className="w-8 h-8 rounded-xs bg-black/40 hover:bg-black/70 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % SLIDES.length)}
                  aria-label="Další snímek"
                  className="w-8 h-8 rounded-xs bg-black/40 hover:bg-black/70 border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  →
                </button>
              </div>
            </div>

            <div key={`content-${slide.id}`} className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-2xl my-auto animate-fade-in">
              <span className="inline-block px-3 py-1.5 rounded-xs bg-[#c93b0e] text-white text-xs font-mono font-semibold uppercase tracking-widest mb-5">
                {slide.badge}
              </span>
              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.08] mb-5">
                {slide.title}
              </h1>
              <p className="text-base sm:text-lg text-gray-200 mb-9 leading-relaxed max-w-xl">
                {slide.description}
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={slide.href}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-sm bg-[#c93b0e] hover:bg-[#a82f09] text-white text-sm font-semibold uppercase tracking-wide shadow-md transition-all"
                >
                  <span>{slide.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-sm bg-white/10 hover:bg-white/20 text-white text-sm font-medium border border-white/30 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Katalog PDF</span>
                </button>
              </div>
            </div>

            {/* Interactive Numbered Slide Tabs with live 5.5s progress fill */}
            <div className="relative z-10 grid grid-cols-3 border-t border-white/15 bg-black/45 backdrop-blur-sm">
              {SLIDES.map((s, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Zobrazit snímek ${idx + 1}: ${s.title}`}
                    className={`relative px-4 sm:px-6 py-3.5 text-left transition-colors cursor-pointer border-r last:border-r-0 border-white/10 ${
                      isActive ? 'bg-white/[0.07] text-white' : 'text-gray-400 hover:text-white hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-mono font-bold tabular-nums ${
                          isActive ? 'text-[#dc4a1a]' : 'text-gray-500'
                        }`}
                      >
                        {s.num}
                      </span>
                      <span className="text-xs font-semibold truncate">{s.shortLabel}</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 overflow-hidden">
                      {isActive && (
                        <span
                          key={`progress-${slide.id}-${isPaused ? 'p' : 'r'}`}
                          className={`absolute inset-0 bg-[#dc4a1a] ${isPaused ? 'w-full' : 'hero-progress-fill'}`}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Enterprise B2B Cards (4 cols) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <a
              href="#kontakt"
              className="eshop-card group p-6 sm:p-7 flex flex-col justify-between bg-gray-50 dark:bg-zinc-900"
            >
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#c93b0e] dark:text-[#dc4a1a]">
                  Tendry &amp; Rámcové smlouvy
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight mt-2 mb-2.5 leading-snug">
                  Audit pracoviště &amp; nabídka do tendru
                </h2>
                <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                  Připravíme technickou specifikaci, vzorkování velikostí přímo ve výrobě a optimalizaci nákladů na OOPP.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c93b0e] dark:text-[#dc4a1a]">
                Poptat obchodní jednání <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href="#partneri"
              className="eshop-card group p-6 sm:p-7 flex flex-col justify-between bg-gray-50 dark:bg-zinc-900"
            >
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Zákon č. 435/2004 Sb.
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight mt-2 mb-2.5 leading-snug">
                  100% Náhradní plnění (OZP)
                </h2>
                <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                  Plné pokrytí povinného podílu OZP odběrem ochranných pomůcek s garantovanou evidencí v portálu MPSV.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 dark:text-white">
                Zjistit podmínky OZP <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          </div>
        </div>

        {/* Enterprise Credentials Strip */}
        <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-white">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#dc4a1a] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                25+ let na evropském trhu
              </div>
              <div className="text-xs text-gray-300">
                Stabilní český partner od roku 1999
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#dc4a1a] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                5 000 m² sklad Podbořany
              </div>
              <div className="text-xs text-gray-300">
                6 500+ položek OOPP k okamžité expedici
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#dc4a1a] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                200+ průmyslových závodů
              </div>
              <div className="text-xs text-gray-300">
                Systémové dodávky do 8 zemí Evropy
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#dc4a1a] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                ISO 9001 &amp; 100% OZP
              </div>
              <div className="text-xs text-gray-300">
                Certifikovaná kvalita a systém EKO-KOM
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
