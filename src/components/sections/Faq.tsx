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
      className="py-14 sm:py-16 bg-white dark:bg-[#171a21] border-y border-gray-200 dark:border-zinc-800"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#e64d12]">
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
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#e64d12]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="pb-4 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
