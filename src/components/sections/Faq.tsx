import React, { useState } from 'react';
import { ChevronDown } from '../Icons';

const FAQS = [
  {
    q: 'Jak funguje přepnutí na B2B ceny bez DPH a fakturu se splatností 14 dní?',
    a: 'Stačí se zaregistrovat na IČO (údaje z ARES předvyplní Foxentry). Po schválení účtu se vám automaticky aktivují smluvní ceny z ERP Vario, zobrazení bez DPH a platební metoda Faktura se splatností 14 dní.',
  },
  {
    q: 'Jak je řešena doprava u těžších objednávek?',
    a: 'U každého produktu v ERP Vario evidujeme přesnou hmotnost v gramech. Košík váhu automaticky sčítá – při překročení 5 kg se automaticky skryje Zásilkovna a zůstanou dostupné PPL, Balíkovna nebo osobní odběr v Podbořanech.',
  },
  {
    q: 'Poskytujete k chemickým produktům a OOPP bezpečnostní listy?',
    a: 'Ano, všechny bezpečnostní listy (PDF) i technické manuály jsou nahrány přímo u detailu produktu jako přílohy ke stažení.',
  },
  {
    q: 'Lze přes KORUS čerpat 100% náhradní plnění?',
    a: 'Ano, na sortiment OOPP, pracovních oděvů a obuvi poskytujeme náhradní plnění dle zákona č. 435/2004 Sb. s řádnou evidencí v portálu MPSV.',
  },
  {
    q: 'Provádíte zakázkový potisk nebo výšivku firemního loga?',
    a: 'Ano, máme vlastní dílnu v ČR pro sítotisk, DTF i strojní výšivky s odolností pro průmyslové praní do 90 °C.',
  },
];

export const Faq: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-14 sm:py-16 bg-white dark:bg-[#13161c] border-y border-gray-200 dark:border-zinc-800"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#c93b0e] dark:text-[#dc4a1a]">
            Časté dotazy
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight mt-1">
            Vše o nákupu, B2B a logistice
          </h2>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-zinc-800 border-y border-gray-200 dark:border-zinc-800">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`transition-colors duration-200 ${
                  isOpen ? 'border-l-2 border-l-[#c93b0e] pl-4 bg-gray-50/60 dark:bg-zinc-900/40' : 'pl-0'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-4 pr-2 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white group-hover:text-[#c93b0e] dark:group-hover:text-[#dc4a1a] transition-colors">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#c93b0e] dark:text-[#dc4a1a]' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-4 pr-4 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
