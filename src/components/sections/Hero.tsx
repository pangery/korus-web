import React, { useEffect, useState } from 'react';
import { ArrowRight, Truck, ShieldCheck, CheckCircle2, Download } from '../Icons';

export interface HeroProps {
  onOpenBrochure: () => void;
}

const SLIDES = [
  {
    id: 'dykeno-obuv',
    num: '01',
    shortLabel: 'DYKENO® Obuv S3S',
    badge: 'Novinka v katalogu',
    title: 'Bezpečnostní obuv DYKENO® S3S',
    description:
      'Karbonová špička, kevlarová planžeta proti propichu a ESD certifikace. Skladem v Podbořanech s expedicí do 24 hodin.',
    cta: 'Prohlédnout portfolio',
    href: '#sluzby',
    image: 'assets/korus-hq-hero.jpg',
    imageAlt: 'Sídlo a distribuční centrum KORUS EU a.s. Podbořany',
  },
  {
    id: 'dykeno-odevy',
    num: '02',
    shortLabel: 'DYKENO® Oděvy',
    badge: 'Akce 3+1 na sady',
    title: 'Pracovní oděvy DYKENO® Premium',
    description:
      '4-směrný stretch s výztuhami Cordura® 500D. Možnost zakázkového potisku nebo strojní výšivky firemního loga.',
    cta: 'Zobrazit služby & potisk',
    href: '#sluzby',
    image: 'assets/dykeno_premium-863x1024.jpg',
    imageAlt: 'Pracovní oděvy DYKENO Premium',
  },
  {
    id: 'b2b-velkoobchod',
    num: '03',
    shortLabel: 'B2B & ERP Vario',
    badge: 'Pro firmy a provozy',
    title: 'B2B ceníky, faktura 14 dní a náhradní plnění',
    description:
      'Rychlá registrace přes IČO (ARES), individuální slevy napojené na ERP Vario a vyhledávání variant podle EAN kódů.',
    cta: 'Zjistit podmínky B2B',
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

          {/* Right Promo Group Banners (4 cols) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            <a
              href="#partneri"
              className="eshop-card group p-6 sm:p-7 flex flex-col justify-between bg-gray-50 dark:bg-zinc-900"
            >
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#c93b0e] dark:text-[#dc4a1a]">
                  Velkoobchod B2B
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight mt-2 mb-2.5 leading-snug">
                  Individuální ceníky &amp; faktura 14 dní
                </h2>
                <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                  Automatické načtení firmy přes IČO (ARES / Foxentry), přepínání cen bez DPH a 100% náhradní plnění.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c93b0e] dark:text-[#dc4a1a]">
                Registrovat B2B účet <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href="#sluzby"
              className="eshop-card group p-6 sm:p-7 flex flex-col justify-between bg-gray-50 dark:bg-zinc-900"
            >
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Množstevní akce
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white tracking-tight mt-2 mb-2.5 leading-snug">
                  Sady pracovních oděvů &amp; akce 3+1
                </h2>
                <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                  Zvýhodněné komplety montérek, bund a obuvi pro celé provozy. Přímá expedice ze skladu Podbořany.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 dark:text-white">
                Zobrazit akční nabídku <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          </div>
        </div>

        {/* Trust & Logistics Strip (§7, §8, §9) */}
        <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-white">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#dc4a1a] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                6 500+ produktů OOPP
              </div>
              <div className="text-xs text-gray-300">
                Online skladová dostupnost z ERP Vario
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#dc4a1a] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                PPL, Zásilkovna, Balíkovna
              </div>
              <div className="text-xs text-gray-300">
                Doprava zdarma od 2 500 Kč nebo odběr Podbořany
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#dc4a1a] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                GP WebPay & Faktura 14 dní
              </div>
              <div className="text-xs text-gray-300">
                Apple Pay, Google Pay, dobírka i B2B splatnost
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#dc4a1a] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                Heureka Ověřeno zákazníky
              </div>
              <div className="text-xs text-gray-300">
                25 let na trhu • Bezpečnostní listy PDF u zboží
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
