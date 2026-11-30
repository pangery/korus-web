import React from 'react';
import { ShieldCheck, CheckCircle2 } from '../Icons';

const STATS = [
  { value: '25+ let', label: 'Na českém a evropském trhu od roku 1999' },
  { value: '6 500+', label: 'Položek OOPP, oděvů, obuvi a brusiva' },
  { value: '200+', label: 'Mezinárodních průmyslových partnerů' },
  { value: '5 000 m²', label: 'Distribuční a logistické centrum Podbořany' },
];

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-14 sm:py-16 bg-white dark:bg-[#171a21] border-y border-gray-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#e64d12]">
              O společnosti KORUS EU a.s.
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight mt-1 mb-4">
              Český partner pro bezpečnost práce od roku 1999
            </h2>
            <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed mb-4">
              Propojujeme efektivitu, bezpečnost a komfort při práci napříč automobilovým, strojírenským,
              energetickým, stavebním, potravinářským i chemickým průmyslem. Vyvíjíme vlastní značku
              pracovních oděvů a obuvi <strong className="text-gray-900 dark:text-white">DYKENO®</strong>{' '}
              a zajišťujeme systémové dodávky do 8 evropských zemí.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-medium text-gray-700 dark:text-zinc-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800">
                <ShieldCheck className="w-4 h-4 text-[#e64d12]" /> Certifikace ISO 9001
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-[#e64d12]" /> Systém EKO-KOM
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="eshop-card p-5 bg-gray-50 dark:bg-zinc-900">
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
                  {s.value}
                </div>
                <div className="text-xs text-gray-600 dark:text-zinc-400 mt-1 leading-snug">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
