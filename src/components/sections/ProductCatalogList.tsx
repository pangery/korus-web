import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from '../Icons';

type Category = 'Vše' | 'DYKENO® OOPP' | 'DYKENO Defender' | 'Brusivo & 3M' | 'Obaly & Chemie';

interface B2BProduct {
  code: string;
  name: string;
  category: Exclude<Category, 'Vše'>;
  brand: string;
  standard: string;
  spec: string;
  availability: string;
}

const CATEGORIES: Category[] = [
  'Vše',
  'DYKENO® OOPP',
  'DYKENO Defender',
  'Brusivo & 3M',
  'Obaly & Chemie',
];

const PRODUCTS: B2BProduct[] = [
  {
    code: 'DYK-S3S-01',
    name: 'Bezpečnostní obuv DYKENO® Work & Safety S3S',
    category: 'DYKENO® OOPP',
    brand: 'DYKENO®',
    standard: 'EN ISO 20345:2022 S3S ESD',
    spec: 'Karbonová špička, kevlarová planžeta, protiskluzová podešev SR',
    availability: 'Skladem Podbořany',
  },
  {
    code: 'DYK-PRM-02',
    name: 'Pracovní oděvy DYKENO® Premium Stretch',
    category: 'DYKENO® OOPP',
    brand: 'DYKENO®',
    standard: 'EN ISO 13688 • Cordura® 500D',
    spec: '4-směrný stretch, průmyslové praní, příprava pro firemní potisk / výšivku',
    availability: 'Skladem Podbořany',
  },
  {
    code: 'DYK-TCH-03',
    name: 'Protiřezné rukavice DYKENO® Tech Cut D',
    category: 'DYKENO® OOPP',
    brand: 'DYKENO®',
    standard: 'EN 388:2016 (4X42D)',
    spec: 'Extrémní přilnavost v olejovém prostředí, dotykové prsty',
    availability: 'Skladem Podbořany',
  },
  {
    code: 'DYK-DEF-07',
    name: 'DYKENO Defender – feromimetická ochrana strojů',
    category: 'DYKENO Defender',
    brand: 'DYKENO Defender',
    standard: '7 µm ochranný mikrofilm',
    spec: 'Regeneruje kovové povrchy, snižuje tření, opotřebení a korozi strojních součástí',
    availability: 'Skladem Podbořany',
  },
  {
    code: '3M-CUB-05',
    name: 'Brusné systémy a kotouče 3M™ Cubitron™ II',
    category: 'Brusivo & 3M',
    brand: '3M™ (Autorizovaný distributor)',
    standard: 'Průmyslové broušení kovů',
    spec: 'Přesně tvarované keramické zrno, až 2× vyšší rychlost úběru a životnost',
    availability: 'Skladem Podbořany',
  },
  {
    code: '3M-VHB-06',
    name: 'Průmyslové lepicí pásky 3M™ VHB™ & technická lepidla',
    category: 'Brusivo & 3M',
    brand: '3M™',
    standard: 'Konstrukční spoje',
    spec: 'Náhrada nýtů a svarů pro automotive, strojírenství a montážní linky',
    availability: 'Skladem Podbořany',
  },
  {
    code: 'KOR-CHM-07',
    name: 'Průmyslová chemie, odmašťovače a čisticí utěrky',
    category: 'Obaly & Chemie',
    brand: 'KORUS Industry',
    standard: 'Bezpečnostní listy (PDF)',
    spec: 'Kompletní technická údržba linek, absorpční rohože a havarijní soupravy',
    availability: 'Skladem Podbořany',
  },
  {
    code: 'KOR-OBL-08',
    name: 'Průmyslové obalové materiály & fixační fólie',
    category: 'Obaly & Chemie',
    brand: 'KORUS Logistics',
    standard: 'Systém EKO-KOM',
    spec: 'Stretch fólie, vázací pásky, kartonáž a ochranné výplně pro expedici',
    availability: 'Skladem Podbořany',
  },
];

export const ProductCatalogList: React.FC = () => {
  const [activeCat, setActiveCat] = useState<Category>('Vše');

  const filtered =
    activeCat === 'Vše' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCat);

  return (
    <section id="sortiment" className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#5F6268] dark:text-[#C6C9CA]">
              Přehled sortimentu • 6 500+ položek skladem
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#131318] dark:text-white tracking-tight mt-1.5">
              Základní produktové portfolio pro průmysl
            </h2>
            <p className="text-sm text-[#5F6268] dark:text-zinc-400 mt-2 leading-relaxed">
              Od ochranných pomůcek vlastní značky <strong className="text-[#131318] dark:text-white">DYKENO®</strong> a
              ochrany strojů <strong className="text-[#131318] dark:text-white">DYKENO Defender</strong> až po autorizovanou
              distribuci <strong className="text-[#131318] dark:text-white">3M™</strong>, průmyslovou chemii a obaly.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const isActive = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`px-3.5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wide transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[#131318] dark:bg-white text-white dark:text-[#131318] border-[#131318] dark:border-white'
                      : 'bg-white dark:bg-[#1a1b22] text-[#5F6268] dark:text-zinc-300 border-[#C6C9CA] dark:border-zinc-700 hover:border-[#131318] dark:hover:border-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean B2B Specification Table */}
        <div className="bg-white dark:bg-[#131318] border border-[#C6C9CA] dark:border-zinc-800 rounded-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#C6C9CA] dark:border-zinc-800 bg-[#f5f6f7] dark:bg-[#1a1b22] text-[11px] font-mono uppercase tracking-wider text-[#5F6268] dark:text-zinc-400">
                  <th className="py-3.5 px-4 sm:px-5 font-semibold">Kód</th>
                  <th className="py-3.5 px-4 sm:px-5 font-semibold">Produkt / Řada</th>
                  <th className="py-3.5 px-4 sm:px-5 font-semibold hidden md:table-cell">Norma / Parametr</th>
                  <th className="py-3.5 px-4 sm:px-5 font-semibold hidden sm:table-cell">Dostupnost</th>
                  <th className="py-3.5 px-4 sm:px-5 font-semibold text-right">B2B Akce</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C6C9CA]/60 dark:divide-zinc-800/80 text-sm">
                {filtered.map((item) => (
                  <tr
                    key={item.code}
                    className="group hover:bg-[#f7f8f9] dark:hover:bg-[#1a1b22]/70 transition-colors"
                  >
                    <td className="py-4 px-4 sm:px-5 font-mono text-xs font-semibold text-[#5F6268] dark:text-zinc-400 whitespace-nowrap align-top">
                      {item.code}
                    </td>
                    <td className="py-4 px-4 sm:px-5 align-top">
                      <div className="font-bold text-[#131318] dark:text-white group-hover:text-[#c93b0e] dark:group-hover:text-[#dc4a1a] transition-colors">
                        {item.name}
                      </div>
                      <div className="text-xs text-[#5F6268] dark:text-zinc-400 mt-0.5 leading-relaxed">
                        {item.spec}
                      </div>
                    </td>
                    <td className="py-4 px-4 sm:px-5 hidden md:table-cell align-top">
                      <span className="inline-block px-2 py-0.5 rounded-xs bg-[#f2f3f5] dark:bg-zinc-800 text-[11px] font-mono font-medium text-[#131318] dark:text-zinc-200 whitespace-nowrap">
                        {item.standard}
                      </span>
                    </td>
                    <td className="py-4 px-4 sm:px-5 hidden sm:table-cell whitespace-nowrap align-top">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.availability}</span>
                      </span>
                    </td>
                    <td className="py-4 px-4 sm:px-5 text-right whitespace-nowrap align-top">
                      <a
                        href="#kontakt"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#131318] dark:text-white hover:text-[#c93b0e] dark:hover:text-[#dc4a1a] transition-colors"
                      >
                        <span>Poptat</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-4 sm:px-5 py-3.5 bg-[#f5f6f7] dark:bg-[#1a1b22] border-t border-[#C6C9CA] dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5F6268] dark:text-zinc-400">
            <span>
              Kompletní sortiment zahrnuje přes <strong className="text-[#131318] dark:text-white">6 500 položek</strong> včetně technických a bezpečnostních listů (PDF).
            </span>
            <a
              href="#kontakt"
              className="inline-flex items-center gap-1.5 font-semibold text-[#131318] dark:text-white hover:text-[#c93b0e] transition-colors shrink-0"
            >
              <span>Vyžádat kompletní B2B ceník</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
