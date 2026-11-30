import React from 'react';
import { CheckCircle2, ArrowRight } from '../Icons';

export const Partners: React.FC = () => {
  return (
    <section
      id="partneri"
      className="py-14 sm:py-16 bg-white dark:bg-[#171a21] border-y border-gray-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#e64d12]">
              Náhradní plnění • Zákon č. 435/2004 Sb.
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight mt-1 mb-3">
              Splňte povinný podíl OZP odběrem OOPP a pracovních oděvů
            </h2>
            <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed mb-5">
              Firmy s více než 25 zaměstnanci mají zákonnou povinnost zaměstnávat 4 % osob se zdravotním
              postižením. Odběrem zboží a služeb v režimu náhradního plnění od KORUS ušetříte přímé odvody
              státu a získáte kvalitní ochranné pomůcky pro vaše provozy.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-gray-700 dark:text-zinc-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#e64d12] shrink-0" />
                <span>Garantovaná evidence v elektronickém portálu MPSV</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#e64d12] shrink-0" />
                <span>100% pokrytí sortimentu OOPP, oděvů i obuvi</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#e64d12] shrink-0" />
                <span>Individuální smluvní ceny a splatnost 14 dní</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#e64d12] shrink-0" />
                <span>Vyhrazený obchodní zástupce pro váš region</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 eshop-card p-6 bg-gray-50 dark:bg-zinc-900">
            <div className="text-xs font-mono font-semibold text-gray-500 dark:text-zinc-400 uppercase mb-1">
              Rychlá B2B poptávka
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Potřebujete vyčíslit limit náhradního plnění?
            </h3>
            <p className="text-xs text-gray-600 dark:text-zinc-400 mb-5 leading-relaxed">
              Připravíme pro vás nezávaznou kalkulaci úspory a návrh sortimentu na míru vašemu provozu.
            </p>
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#e64d12] hover:bg-[#c93f0b] text-white text-xs font-semibold transition-colors"
            >
              <span>Domluvit konzultaci</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
