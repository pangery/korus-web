import React from 'react';
import { CheckCircle2, ArrowRight } from '../Icons';

const BENEFITS = [
  'Příspěvky na obědy přímo do firmy',
  'Den dovolené navíc každý odpracovaný rok',
  'Neformální pracovní prostředí bez přísného dress codu',
  'Podpora vlastních nápadů, vzdělávání a teambuildingy',
];

export const Career: React.FC = () => {
  return (
    <section id="kariera" className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="eshop-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#c93b0e] dark:text-[#dc4a1a]">
              Kariéra v KORUS
            </span>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight mt-1 mb-2">
              Přidejte se do stabilní české firmy v Podbořanech
            </h2>
            <p className="text-sm text-gray-600 dark:text-zinc-400 mb-4">
              Hledáme kolegy do obchodu, logistiky i zákaznické podpory, kteří chtějí pracovat v přátelském
              týmu s reálným dopadem.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 dark:text-zinc-300">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#c93b0e] dark:text-[#dc4a1a] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="shrink-0">
            <a
              href="mailto:kariera@korus.eu"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#0f1116] dark:bg-white text-white dark:text-gray-900 hover:bg-[#c93b0e] dark:hover:bg-[#dc4a1a] dark:hover:text-white text-xs sm:text-sm font-semibold uppercase tracking-wide transition-colors"
            >
              <span>Napsat na kariera@korus.eu</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
