import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Truck } from './Icons';
import { ProductCatalogList } from './sections/ProductCatalogList';
import { KvalitaBezHranic } from './sections/KvalitaBezHranic';
import { Contact } from './sections/Contact';

export type SubpageId =
  | 'sluzby'
  | 'sortiment'
  | 'nahradni-plneni'
  | 'o-nas'
  | 'kariera'
  | 'kontakt';

interface SubpageViewProps {
  page: SubpageId;
  onNavigate: (page: SubpageId | null) => void;
}

const PAGE_META: Record<SubpageId, { eyebrow: string; title: string; subtitle: string }> = {
  sluzby: {
    eyebrow: 'Služby KORUS EU a.s.',
    title: 'Komplexní průmyslový servis od auditu po výdejní automaty',
    subtitle:
      'Nejsme jen dodavatel zboží. Zajišťujeme kompletní správu ochranných pomůcek, logistiku na míru a technické poradenství přímo ve vašich provozech.',
  },
  sortiment: {
    eyebrow: 'Architektura značek & sortiment',
    title: 'Pro lidi. Pro stroje. Pro výkon.',
    subtitle:
      'Přes 6 500 položek skladem v Podbořanech – od vlastní značky pracovních oděvů a obuvi DYKENO® přes ochranu strojů DYKENO Defender až po autorizovanou distribuci 3M™.',
  },
  'nahradni-plneni': {
    eyebrow: 'Legislativa • Zákon č. 435/2004 Sb.',
    title: '100% Náhradní plnění bez administrativní zátěže',
    subtitle:
      'Podrobné vysvětlení povinného podílu zaměstnávání osob se zdravotním postižením (OZP) a jak jej efektivně vyřešit odběrem OOPP od KORUS.',
  },
  'o-nas': {
    eyebrow: 'O společnosti KORUS EU a.s.',
    title: 'Spolehlivost v reálném provozu již od roku 1999',
    subtitle:
      'Český technologický partner pro více než 200 průmyslových závodů v 8 zemích Evropy. Vlastní logistické centrum 5 000 m² v Podbořanech a certifikace ISO 9001.',
  },
  kariera: {
    eyebrow: 'Kariéra v KORUS',
    title: 'Přidejte se k týmu, který drží průmysl v chodu',
    subtitle:
      'Stabilní česká firma v Podbořanech s přátelskou atmosférou, férovým přístupem a prostorem pro vlastní nápady.',
  },
  kontakt: {
    eyebrow: 'Kontakt & Logistické centrum',
    title: 'Obchodní oddělení B2B a provozovna Podbořany',
    subtitle:
      'Domluvte si nezávaznou schůzku, audit pracoviště nebo vyčíslení limitu náhradního plnění přímo s naším obchodním týmem.',
  },
};

export const SubpageView: React.FC<SubpageViewProps> = ({ page, onNavigate }) => {
  const meta = PAGE_META[page];

  return (
    <div className="pt-28 md:pt-36 pb-16 bg-[#f5f6f7] dark:bg-[#0f1014] min-h-screen">
      {/* Subpage Architectural Header */}
      <div className="bg-[#131318] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C6C9CA] mb-5">
            <button
              type="button"
              onClick={() => onNavigate(null)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Domů
            </button>
            <span>/</span>
            <span className="text-white">{meta.eyebrow}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight max-w-4xl mb-4">
            {meta.title}
          </h1>
          <p className="text-sm sm:text-base text-[#C6C9CA] max-w-3xl leading-relaxed">
            {meta.subtitle}
          </p>
        </div>
      </div>

      {/* Subpage Detailed Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {page === 'sluzby' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  num: '01',
                  title: 'Audity pracovišť & BOZP poradenství',
                  desc: 'Naši specialisté navštíví váš provoz, zmapují konkrétní rizika dle platných EN norem a navrhnou optimální sestavu OOPP. Výsledkem je vyšší bezpečnost zaměstnanců a eliminace zbytečných nákladů.',
                  points: [
                    'Analýza rizik a legislativních požadavků na míru provozu',
                    'Vzorkování velikostních řad oděvů a obuvi přímo ve výrobě',
                    'Bezplatná školení a technická podpora pro BOZP manažery',
                  ],
                },
                {
                  num: '02',
                  title: 'Konsignační sklady & výdejní automaty OOPP',
                  desc: 'Pro střední a velké závody zajišťujeme nepřetržitou dostupnost ochranných pomůcek 24/7. Automatizovaný výdej snižuje spotřebu OOPP až o 30 % a minimalizuje interní administrativu.',
                  points: [
                    'Výdej na zaměstnaneckou kartu s nastavenými limity spotřeby',
                    'Pravidelné doplňování ze skladu v Podbořanech (5 000 m²)',
                    'Přehledný měsíční reporting spotřeby po jednotlivých střediscích',
                  ],
                },
                {
                  num: '03',
                  title: 'Zakázkový potisk a strojní výšivka (vlastní dílna)',
                  desc: 'Vlastní výrobní dílna v ČR zajišťuje firemní branding pracovních oděvů s certifikovanou odolností pro průmyslové praní až do 90 °C.',
                  points: [
                    'Sítotisk, DTF transfer i precizní strojní výšivky firemních log',
                    'Držíme skladovou rezervu pro rychlé došívání pro nové zaměstnance',
                    'Jednotný reprezentativní vzhled pracovních týmů napříč závody',
                  ],
                },
                {
                  num: '04',
                  title: 'B2B portál & integrace na ERP',
                  desc: 'Pro smluvní partnery poskytujeme přehledný B2B portál s individuálními ceníky, schvalovacím workflow objednávek a historií dokladů.',
                  points: [
                    'Individuální ceníky bez DPH a faktura se splatností',
                    'Napojení na podnikové systémy (ERP Altus Vario, EAN kódy)',
                    'Okamžité stažení bezpečnostních a technických listů (PDF)',
                  ],
                },
              ].map((s) => (
                <div
                  key={s.num}
                  className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm p-6 sm:p-8"
                >
                  <span className="text-xs font-mono font-bold text-[#c93b0e] dark:text-[#dc4a1a]">
                    SLUŽBA {s.num}
                  </span>
                  <h2 className="text-xl font-bold text-[#131318] dark:text-white mt-1 mb-3">
                    {s.title}
                  </h2>
                  <p className="text-sm text-[#5F6268] dark:text-zinc-400 leading-relaxed mb-5">
                    {s.desc}
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#131318] dark:text-zinc-300">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#c93b0e] dark:text-[#dc4a1a] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}

        {page === 'sortiment' && (
          <>
            {/* Brand Architecture from KORUS Family Brandbook */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#131318] text-white border border-zinc-800 rounded-sm p-6">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C6C9CA]">
                  Masterbrand
                </span>
                <h2 className="text-xl font-bold mt-1 mb-2">KORUS</h2>
                <p className="text-xs sm:text-sm text-[#C6C9CA] leading-relaxed">
                  Technologický partner pro průmysl, který vyvíjí a dodává řešení zvyšující efektivitu
                  provozu, ochranu lidí i strojů a úsporu provozních nákladů.
                </p>
              </div>
              <div className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm p-6">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#5F6268] dark:text-[#C6C9CA]">
                  Sub-brand
                </span>
                <h2 className="text-xl font-bold text-[#131318] dark:text-white mt-1 mb-2">
                  DYKENO®
                </h2>
                <p className="text-xs sm:text-sm text-[#5F6268] dark:text-zinc-400 leading-relaxed">
                  Český výrobce high-end pracovních oděvů, bezpečnostní obuvi S3S a rukavic pro
                  náročné průmyslové podmínky (řady Work &amp; Safety, Tech, Premium).
                </p>
              </div>
              <div className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm p-6">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#c93b0e] dark:text-[#dc4a1a]">
                  Product Brand
                </span>
                <h2 className="text-xl font-bold text-[#131318] dark:text-white mt-1 mb-2">
                  DYKENO Defender
                </h2>
                <p className="text-xs sm:text-sm text-[#5F6268] dark:text-zinc-400 leading-relaxed">
                  Feromimetická ochrana strojních součástí. Vytváří 7 µm ochranný mikrofilm, který
                  regeneruje kovové povrchy a chrání stroje před opotřebením a korozí.
                </p>
              </div>
            </div>

            <div className="-mx-4 sm:-mx-6 lg:-mx-8">
              <ProductCatalogList />
            </div>
          </>
        )}

        {page === 'nahradni-plneni' && (
          <div className="space-y-8">
            <div className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-[#131318] dark:text-white mb-3">
                Co je náhradní plnění a koho se týká?
              </h2>
              <p className="text-sm text-[#5F6268] dark:text-zinc-400 leading-relaxed mb-6">
                Podle zákona o zaměstnanosti č. 435/2004 Sb. má každý zaměstnavatel s více než{' '}
                <strong className="text-[#131318] dark:text-white">25 zaměstnanci</strong> zákonnou
                povinnost zaměstnávat alespoň <strong className="text-[#131318] dark:text-white">4 % osob se zdravotním postižením (OZP)</strong>.
                Pokud firma tuto kvótu nesplní přímo, může ji vyřešit třemi způsoby:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-sm bg-[#f5f6f7] dark:bg-[#1a1b22] border border-[#C6C9CA] dark:border-zinc-800">
                  <div className="text-xs font-mono font-bold text-[#5F6268] mb-1">MOŽNOST 01</div>
                  <h3 className="text-base font-bold text-[#131318] dark:text-white mb-1.5">
                    Přímé zaměstnávání OZP
                  </h3>
                  <p className="text-xs text-[#5F6268] dark:text-zinc-400 leading-relaxed">
                    V náročných výrobních provozech je často technicky obtížné nebo nereálné splnit
                    celou 4% kvótu přímým náborem.
                  </p>
                </div>
                <div className="p-5 rounded-sm bg-[#f5f6f7] dark:bg-[#1a1b22] border border-[#C6C9CA] dark:border-zinc-800">
                  <div className="text-xs font-mono font-bold text-[#5F6268] mb-1">MOŽNOST 02</div>
                  <h3 className="text-base font-bold text-[#131318] dark:text-white mb-1.5">
                    Odvod do státního rozpočtu
                  </h3>
                  <p className="text-xs text-[#5F6268] dark:text-zinc-400 leading-relaxed">
                    Nejméně výhodná varianta – firma odvede státu desítky až stovky tisíc korun ročně
                    bez jakékoliv protihodnoty.
                  </p>
                </div>
                <div className="p-5 rounded-sm bg-[#131318] text-white border border-[#131318]">
                  <div className="text-xs font-mono font-bold text-[#dc4a1a] mb-1">DOPORUČENO • 03</div>
                  <h3 className="text-base font-bold mb-1.5">
                    100% Náhradní plnění od KORUS
                  </h3>
                  <p className="text-xs text-[#C6C9CA] leading-relaxed">
                    Místo odvodu státu nakoupíte ochranné pomůcky, oděvy a obuv, které stejně potřebujete.
                    Veškerou evidenci v portálu MPSV vyřídíme za vás.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-bold text-[#131318] dark:text-white mb-1">
                  Chcete přesně spočítat váš roční limit náhradního plnění?
                </h3>
                <p className="text-sm text-[#5F6268] dark:text-zinc-400">
                  Připravíme pro vás nezávaznou kalkulaci a rezervaci limitu v portálu MPSV.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('kontakt')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#c93b0e] hover:bg-[#a82f09] text-white text-xs font-semibold uppercase tracking-wide transition-colors cursor-pointer shrink-0"
              >
                <span>Domluvit konzultaci</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {page === 'o-nas' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm p-6">
                <ShieldCheck className="w-6 h-6 text-[#c93b0e] mb-3" />
                <h2 className="text-lg font-bold text-[#131318] dark:text-white mb-2">
                  Certifikace ISO 9001 &amp; EKO-KOM
                </h2>
                <p className="text-sm text-[#5F6268] dark:text-zinc-400 leading-relaxed">
                  Řízení kvality podle mezinárodní normy ISO 9001 a odpovědný přístup k obalovému
                  hospodářství v systému EKO-KOM.
                </p>
              </div>
              <div className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm p-6">
                <Truck className="w-6 h-6 text-[#c93b0e] mb-3" />
                <h2 className="text-lg font-bold text-[#131318] dark:text-white mb-2">
                  Distribuční centrum 5 000 m²
                </h2>
                <p className="text-sm text-[#5F6268] dark:text-zinc-400 leading-relaxed">
                  Vlastní skladové zázemí v Podbořanech s více než 6 500 položkami skladem a přímou
                  distribucí do 8 evropských zemí.
                </p>
              </div>
              <div className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm p-6">
                <CheckCircle2 className="w-6 h-6 text-[#c93b0e] mb-3" />
                <h2 className="text-lg font-bold text-[#131318] dark:text-white mb-2">
                  25+ let partnerství v průmyslu
                </h2>
                <p className="text-sm text-[#5F6268] dark:text-zinc-400 leading-relaxed">
                  Od roku 1999 stojíme po boku více než 200 výrobních závodů v automotive,
                  strojírenství, energetice, chemii i stavebnictví.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm overflow-hidden">
              <KvalitaBezHranic />
            </div>
          </div>
        )}

        {page === 'kariera' && (
          <div className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm p-6 sm:p-10 space-y-6">
            <h2 className="text-2xl font-bold text-[#131318] dark:text-white">
              Proč pracovat v KORUS Podbořany?
            </h2>
            <p className="text-sm text-[#5F6268] dark:text-zinc-400 leading-relaxed max-w-3xl">
              Jsme česká rodinná firma s více než 25letou historií. Nehrajeme si na zbytečnou
              byrokracii – hledáme schopné kolegy do obchodu, logistiky, skladu i zákaznické podpory,
              kteří chtějí vidět výsledky své práce.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                'Příspěvky na obědy přímo do firmy',
                'Den dovolené navíc za každý odpracovaný rok',
                'Neformální prostředí bez přísného dress codu',
                'Podpora vlastních nápadů, odborné vzdělávání a teambuildingy',
              ].map((b) => (
                <div
                  key={b}
                  className="p-4 rounded-sm bg-[#f5f6f7] dark:bg-[#1a1b22] border border-[#C6C9CA] dark:border-zinc-800 flex items-center gap-3 text-sm font-medium text-[#131318] dark:text-zinc-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#c93b0e] shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <a
                href="mailto:kariera@korus.eu"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#131318] dark:bg-white text-white dark:text-[#131318] hover:bg-[#c93b0e] dark:hover:bg-[#dc4a1a] dark:hover:text-white text-xs font-semibold uppercase tracking-wide transition-colors"
              >
                <span>Poslat životopis na kariera@korus.eu</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {page === 'kontakt' && (
          <div className="-mx-4 sm:-mx-6 lg:-mx-8">
            <Contact />
          </div>
        )}

        {/* Back to Overview Bar */}
        <div className="pt-6 border-t border-[#C6C9CA] dark:border-zinc-800 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate(null)}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#131318] dark:text-white hover:text-[#c93b0e] transition-colors cursor-pointer"
          >
            <span>← Zpět na hlavní stránku KORUS</span>
          </button>
          <span className="text-xs font-mono text-[#5F6268] dark:text-zinc-500">
            KORUS EU a.s. • +420 411 135 111 • info@korus.eu
          </span>
        </div>
      </div>
    </div>
  );
};
