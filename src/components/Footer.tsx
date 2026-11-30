import React from 'react';
import { Download } from './Icons';
import { KorusLogo } from './KorusLogo';

interface FooterProps {
  onOpenBrochure: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBrochure }) => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800 pt-12 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-gray-800 text-xs sm:text-sm">
          {/* Col 1: Company Info */}
          <div>
            <div className="mb-4">
              <KorusLogo theme="dark" className="h-7 w-auto" />
            </div>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              Specialista na osobní ochranné pracovní pomůcky (OOPP), pracovní oděvy a obuv od roku 1999.
            </p>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              KORUS EU a.s.<br />
              Provozovna: 29. srpna 792, 441 01 Podbořany<br />
              Sídlo: Masarykova 1247/164, Ústí nad Labem<br />
              IČ: 27289095 • DIČ: CZ27289095
            </p>
          </div>

          {/* Col 2: Vše o nákupu (§22.2 & §22.5) */}
          <div>
            <h3 className="font-semibold text-white mb-3 text-sm">Vše o nákupu</h3>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#katalog" className="hover:text-white transition-colors">Katalog produktů</a></li>
              <li><a href="#b2b-vyhody" className="hover:text-white transition-colors">B2B velkoobchod a ceníky</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Návod na nákup & FAQ</a></li>
              <li><a href="#kontakt" className="hover:text-white transition-colors">Doprava a platba</a></li>
              <li><a href="#kontakt" className="hover:text-white transition-colors">Obchodní podmínky a reklamace</a></li>
              <li><a href="#kontakt" className="hover:text-white transition-colors">Ochrana osobních údajů (GDPR)</a></li>
            </ul>
          </div>

          {/* Col 3: Doprava a platby (§7 & §8) */}
          <div>
            <h3 className="font-semibold text-white mb-3 text-sm">Doprava a platby</h3>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>PPL (Privat, ParcelShop, ParcelBox)</li>
              <li>Zásilkovna & Balíkovna</li>
              <li>Osobní odběr Podbořany</li>
              <li>GP WebPay (kartou, Apple Pay, Google Pay)</li>
              <li>Bankovní převod, Dobírka</li>
              <li>B2B Faktura se splatností 14 dní</li>
            </ul>
          </div>

          {/* Col 4: Kontakt & Katalog */}
          <div>
            <h3 className="font-semibold text-white mb-3 text-sm">Zákaznická podpora</h3>
            <p className="text-xs text-gray-400 mb-1">
              Telefon: <a href="tel:+420415210210" className="text-white hover:underline">+420 415 210 210</a>
            </p>
            <p className="text-xs text-gray-400 mb-4">
              E-mail: <a href="mailto:eshop@korus.eu" className="text-white hover:underline">eshop@korus.eu</a>
            </p>
            <button
              type="button"
              onClick={onOpenBrochure}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#e64d12] hover:bg-[#c93f0b] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Stáhnout katalog (PDF)</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} KORUS EU a.s. Všechna práva vyhrazena.</span>
          <span>Korus-eshop.cz • Připraveno pro Upgates & ERP Altus Vario</span>
        </div>
      </div>
    </footer>
  );
};
