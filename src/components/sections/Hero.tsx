import React, { useState } from 'react';
import { ArrowRight, Truck, ShieldCheck, CheckCircle2, Download } from '../Icons';

export interface HeroProps {
  onOpenBrochure: () => void;
}

const SLIDES = [
  {
    id: 'dykeno-obuv',
    badge: 'Novinka v katalogu',
    title: 'Bezpečnostní obuv DYKENO® S3S',
    description:
      'Karbonová špička, kevlarová planžeta proti propichu a ESD certifikace. Skladem v Podbořanech s expedicí do 24 hodin.',
    cta: 'Zobrazit obuv v katalogu',
    href: '#katalog',
    image: '/assets/worksafety-863x1024.jpg',
    imageAlt: 'Bezpečnostní obuv DYKENO Work & Safety',
  },
  {
    id: 'dykeno-odevy',
    badge: 'Akce 3+1 na sady',
    title: 'Pracovní oděvy DYKENO® Premium',
    description:
      '4-směrný stretch s výztuhami Cordura® 500D. Možnost zakázkového potisku nebo strojní výšivky firemního loga.',
    cta: 'Prohlédnout pracovní oděvy',
    href: '#katalog',
    image: '/assets/dykeno_premium-863x1024.jpg',
    imageAlt: 'Pracovní oděvy DYKENO Premium',
  },
  {
    id: 'b2b-velkoobchod',
    badge: 'Pro firmy a provozy',
    title: 'B2B ceníky, faktura 14 dní a náhradní plnění',
    description:
      'Rychlá registrace přes IČO (ARES), individuální slevy napojené na ERP Vario a vyhledávání variant podle EAN kódů.',
    cta: 'Zjistit podmínky B2B',
    href: '#b2b-vyhody',
    image: '/assets/tech-863x1024.jpg',
    imageAlt: 'Ochranné rukavice DYKENO Tech pro průmysl',
  },
];

export const Hero: React.FC<HeroProps> = ({ onOpenBrochure }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = SLIDES[activeSlide];

  return (
    <div id="top" className="hero-pinned-content bg-white dark:bg-[#171a21] pt-20 sm:pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Upgates Designer 5.1 Homepage Layout: Main Carousel + 2 Side Promo Banners (§21.5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Main Carousel (8 cols) */}
          <div className="lg:col-span-8 relative rounded-lg overflow-hidden bg-gray-900 text-white min-h-[340px] sm:min-h-[380px] flex flex-col justify-between">
            <img
              src={slide.image}
              alt={slide.imageAlt}
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-950/65 to-transparent" />

            <div className="relative z-10 p-6 sm:p-10 max-w-xl my-auto">
              <span className="inline-block px-2.5 py-1 rounded bg-[#e64d12] text-white text-xs font-semibold mb-3">
                {slide.badge}
              </span>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-3">
                {slide.title}
              </h1>
              <p className="text-sm sm:text-base text-gray-200 mb-6 leading-relaxed">
                {slide.description}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={slide.href}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#e64d12] hover:bg-[#c93f0b] text-white text-sm font-semibold transition-colors"
                >
                  <span>{slide.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/10 hover:bg-white/20 text-white text-sm font-medium border border-white/25 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Katalog PDF</span>
                </button>
              </div>
            </div>

            {/* Slide Controls */}
            <div className="relative z-10 px-6 sm:px-10 pb-4 flex items-center gap-2">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Zobrazit snímek ${idx + 1}: ${s.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide ? 'w-8 bg-[#e64d12]' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Promo Group Banners (4 cols) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <a
              href="#b2b-vyhody"
              className="eshop-card p-5 flex flex-col justify-between bg-gray-50 dark:bg-zinc-900"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-[#e64d12]">
                  Velkoobchod B2B
                </span>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mt-1 mb-1.5">
                  Individuální ceníky & faktura 14 dní
                </h2>
                <p className="text-xs text-gray-600 dark:text-zinc-400 leading-relaxed">
                  Automatické načtení firmy přes IČO (ARES / Foxentry), přepínání cen bez DPH a 100% náhradní plnění.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#e64d12]">
                Registrovat B2B účet <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <a
              href="#katalog"
              className="eshop-card p-5 flex flex-col justify-between bg-gray-50 dark:bg-zinc-900"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
                  Množstevní akce
                </span>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mt-1 mb-1.5">
                  Sady pracovních oděvů & akce 3+1
                </h2>
                <p className="text-xs text-gray-600 dark:text-zinc-400 leading-relaxed">
                  Zvýhodněné komplety montérek, bund a obuvi pro celé provozy. Přímá expedice ze skladu Podbořany.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-gray-900 dark:text-white">
                Zobrazit akční nabídku <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>
        </div>

        {/* Trust & Logistics Strip (§7, §8, §9) */}
        <div className="mt-6 pt-5 border-t border-gray-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#e64d12] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                6 500+ produktů OOPP
              </div>
              <div className="text-xs text-gray-600 dark:text-zinc-400">
                Online skladová dostupnost z ERP Vario
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-[#e64d12] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                PPL, Zásilkovna, Balíkovna
              </div>
              <div className="text-xs text-gray-600 dark:text-zinc-400">
                Doprava zdarma od 2 500 Kč nebo odběr Podbořany
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#e64d12] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                GP WebPay & Faktura 14 dní
              </div>
              <div className="text-xs text-gray-600 dark:text-zinc-400">
                Apple Pay, Google Pay, dobírka i B2B splatnost
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#e64d12] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                Heureka Ověřeno zákazníky
              </div>
              <div className="text-xs text-gray-600 dark:text-zinc-400">
                25 let na trhu • Bezpečnostní listy PDF u zboží
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
