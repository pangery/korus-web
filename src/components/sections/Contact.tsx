import React, { useState } from 'react';
import { Phone, Mail, CheckCircle2 } from '../Icons';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Logistics Hub & Billing Info */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#c93b0e] dark:text-[#dc4a1a]">
                Kontakt &amp; Logistické centrum
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight mt-1">
                Domluvte si obchodní jednání nebo audit
              </h2>
            </div>

            <div className="eshop-card p-5 space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-semibold">
                <Phone className="w-4 h-4 text-[#c93b0e] dark:text-[#dc4a1a]" />
                <a href="tel:+420415210210" className="hover:text-[#c93b0e] transition-colors font-mono">
                  +420 415 210 210
                </a>
                <span className="text-xs font-normal text-gray-500 dark:text-zinc-400">
                  (Po–Pá 7:00–15:30)
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-gray-900 dark:text-white font-semibold">
                <Mail className="w-4 h-4 text-[#c93b0e] dark:text-[#dc4a1a]" />
                <a href="mailto:eshop@korus.eu" className="hover:text-[#c93b0e] transition-colors">
                  eshop@korus.eu
                </a>
              </div>
              <div className="pt-3 border-t border-gray-200 dark:border-zinc-800 text-xs text-gray-600 dark:text-zinc-400 space-y-1">
                <div>
                  <strong className="text-gray-900 dark:text-white">Provozovna a osobní odběr:</strong>{' '}
                  29. srpna 792, 441 01 Podbořany
                </div>
                <div>
                  <strong className="text-gray-900 dark:text-white">Fakturační adresa:</strong>{' '}
                  KORUS EU a.s., Masarykova 1247/164, Ústí nad Labem
                </div>
                <div>IČ: 27289095 • DIČ: CZ27289095</div>
              </div>
            </div>
          </div>

          {/* Right: Clean Inquiry Form */}
          <div className="lg:col-span-7 eshop-card p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Poptávka byla odeslána
                </h3>
                <p className="text-sm text-gray-600 dark:text-zinc-400">
                  Obchodní tým KORUS se vám ozve nejpozději do dalšího pracovního dne.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-base font-bold text-gray-900 dark:text-white">
                  Poptávka rámcové smlouvy / výběrového řízení
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-medium text-gray-700 dark:text-zinc-300 mb-1">
                      Jméno a příjmení *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      placeholder="Jan Novák"
                      className="w-full px-3 py-2 text-sm rounded-md bg-gray-50 dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-ico" className="block text-xs font-medium text-gray-700 dark:text-zinc-300 mb-1">
                      Firma / IČO (pro B2B)
                    </label>
                    <input
                      id="c-ico"
                      type="text"
                      placeholder="IČO pro načtení z ARES"
                      className="w-full px-3 py-2 text-sm rounded-md bg-gray-50 dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-medium text-gray-700 dark:text-zinc-300 mb-1">
                    E-mail *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    placeholder="novak@firma.cz"
                    className="w-full px-3 py-2 text-sm rounded-md bg-gray-50 dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label htmlFor="c-msg" className="block text-xs font-medium text-gray-700 dark:text-zinc-300 mb-1">
                    Zpráva / požadovaný sortiment
                  </label>
                  <textarea
                    id="c-msg"
                    rows={3}
                    placeholder="Např. rámcová smlouva OOPP pro 250 zaměstnanců, výdejní automat + 100% náhradní plnění..."
                    className="w-full px-3 py-2 text-sm rounded-md bg-gray-50 dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 text-gray-900 dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-sm bg-[#c93b0e] hover:bg-[#a82f09] text-white text-xs sm:text-sm font-semibold uppercase tracking-wide transition-colors cursor-pointer"
                >
                  Odeslat poptávku
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
