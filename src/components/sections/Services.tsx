import React from 'react';
import { ShieldCheck, Truck, CheckCircle2 } from '../Icons';

const SERVICES = [
  {
    num: '01',
    title: 'OOPP, pracovní oděvy a obuv',
    desc: 'Přes 6 500 položek skladem včetně vlastní značky DYKENO® (Work&Safety, Tech, Premium).',
  },
  {
    num: '02',
    title: 'Brusivo & průmyslový materiál',
    desc: 'Autorizovaný distributor 3M. Brusné systémy, průmyslové pásky, lepidla a technická chemie.',
  },
  {
    num: '03',
    title: 'Obalové materiály a čištění',
    desc: 'Kompletní dodávky obalů, čisticích prostředků a bezpečnostních listů PDF přímo u produktů.',
  },
  {
    num: '04',
    title: 'Zakázkový potisk a výšivka',
    desc: 'Vlastní dílna v ČR pro sítotisk, DTF i strojní výšivky firemních log s odolností do 90 °C.',
  },
  {
    num: '05',
    title: 'B2B portál a integrace',
    desc: 'Napojení na ERP Altus Vario, individuální ceníky, limity spotřeby a rychlá registrace přes IČO.',
  },
  {
    num: '06',
    title: 'Optimalizace logistiky',
    desc: 'Distribuční centrum 5 000 m² v Podbořanech, konsignační sklady a výdejní automaty OOPP.',
  },
  {
    num: '07',
    title: 'Odborné poradenství a vzorkování',
    desc: 'Bezplatná školení, audity pracovišť a dovoz vzorků pro zkoušení velikostí přímo ve výrobě.',
  },
  {
    num: '08',
    title: '100% Náhradní plnění',
    desc: 'Legislativní úspora dle zákona č. 435/2004 Sb. (OZP) při odběru zboží a služeb od KORUS.',
  },
];

export const Services: React.FC = () => {
  return (
    <section id="sluzby" className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#c93b0e] dark:text-[#dc4a1a]">
              Portfolio služeb KORUS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight mt-1">
              Komplexní servis pro výrobní a logistické provozy
            </h2>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#c93b0e] dark:text-[#dc4a1a]" /> ISO 9001
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#c93b0e] dark:text-[#dc4a1a]" /> Expedice 24 h
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#c93b0e] dark:text-[#dc4a1a]" /> EKO-KOM
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((s) => (
            <div key={s.num} className="eshop-card group p-5 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold tabular-nums text-[#c93b0e] dark:text-[#dc4a1a]">
                  {s.num}
                </span>
                <span className="w-4 h-px bg-gray-200 dark:bg-zinc-700 group-hover:w-7 group-hover:bg-[#c93b0e] transition-all duration-300" />
              </div>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-[#c93b0e] dark:group-hover:text-[#dc4a1a] transition-colors mb-1.5">
                {s.title}
              </h3>
              <p className="text-xs text-gray-600 dark:text-zinc-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
