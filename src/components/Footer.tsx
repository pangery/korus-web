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
              <li><a href="#partneri" className="hover:text-white transition-colors">100% Náhradní plnění (OZP)</a></li>
              <li><a href="#sluzby" className="hover:text-white transition-colors">Portfolio průmyslových služeb</a></li>
              <li><a href="#odvetvi" className="hover:text-white transition-colors">Řešení podle odvětví</a></li>
              <li><a href="#kvalita-bez-hranic" className="hover:text-white transition-colors">Kvalita bez hranic &amp; export</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Časté dotazy (B2B &amp; tendry)</a></li>
            </ul>
          </div>

          {/* Col 3: Enterprise B2B & Logistika */}
          <div>
            <h3 className="font-semibold text-white mb-3 text-sm">Logistika &amp; B2B servis</h3>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>Rámcové smlouvy &amp; výběrová řízení</li>
              <li>Konsignační sklady &amp; výdejní automaty</li>
              <li>Distribuční centrum 5 000 m² Podbořany</li>
              <li>Zakázkový potisk a strojní výšivka (90 °C)</li>
              <li>Audity pracovišť &amp; vzorkování velikostí</li>
              <li>Certifikace ISO 9001 &amp; systém EKO-KOM</li>
            </ul>
          </div>

          {/* Col 4: Kontakt & Katalog */}
          <div>
            <h3 className="font-semibold text-white mb-3 text-sm">Obchodní oddělení B2B</h3>
            <p className="text-xs text-gray-400 mb-1">
              Telefon: <a href="tel:+420415210210" className="text-white hover:underline font-mono">+420 415 210 210</a>
            </p>
            <p className="text-xs text-gray-400 mb-4">
              E-mail: <a href="mailto:korus@korus.eu" className="text-white hover:underline">korus@korus.eu</a>
            </p>
            <button
              type="button"
              onClick={onOpenBrochure}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#c93b0e] hover:bg-[#a82f09] text-white text-xs font-semibold uppercase tracking-wide transition-colors cursor-pointer"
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
