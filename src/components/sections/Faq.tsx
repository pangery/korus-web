import React, { useState } from 'react';
import { ChevronDown } from '../Icons';

const FAQS = [
  {
    q: 'Jak probíhá nastavení rámcové smlouvy a individuálních B2B ceníků?',
    a: 'Na základě auditu vašeho provozu a roční spotřeby připravíme individuální cenovou nabídku, smluvní splatnost faktur a dedikovaný B2B portál s limity spotřeby na jednotlivá střediska.',
  },
  {
    q: 'Zajišťujete konsignační sklady a výdejní automaty OOPP přímo v závodě?',
    a: 'Ano, pro střední a velké výrobní podniky instalujeme a pravidelně doplňujeme výdejní automaty i konsignační sklady, které snižují administrativu a šetří až 30 % spotřeby OOPP.',
  },
  {
    q: 'Lze přes KORUS čerpat 100% náhradní plnění pro celé roční odběry?',
    a: 'Ano, na kompletní sortiment OOPP, pracovních oděvů a obuvi poskytujeme 100% náhradní plnění dle zákona č. 435/2004 Sb. s garantovanou evidencí v elektronickém portálu MPSV.',
  },
  {
    q: 'Provádíte před podpisem smlouvy audit pracoviště a vzorkování velikostí?',
    a: 'Ano, naši specialisté přijedou přímo do vašeho závodu, vyhodnotí BOZP rizika dle platných norem a přivezou kompletní velikostní řady oděvů a obuvi DYKENO® k vyzkoušení.',
  },
  {
    q: 'Zvládnete zakázkový potisk nebo výšivku firemního loga pro stovky zaměstnanců?',
    a: 'Ano, disponujeme vlastní dílnou v ČR pro sítotisk, DTF i strojní výšivky s certifikovanou odolností pro průmyslové praní do 90 °C a rychlým došíváním pro nové zaměstnance.',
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
            Vše o rámcových smlouvách, logistice a OZP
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
