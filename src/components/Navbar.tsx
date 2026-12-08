import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  Sun,
  Moon,
  Download,
  Menu,
  X,
  Search,
  Globe,
  ChevronDown,
} from './Icons';
import { KorusLogo } from './KorusLogo';
import type { SubpageId } from './SubpageView';

interface NavbarProps {
  onOpenBrochure: () => void;
  onOpenSearch: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  activePage?: SubpageId | null;
  onNavigatePage?: (page: SubpageId | null) => void;
}

const LANGUAGES = [
  { code: 'CZ', label: 'Česko (CZ)' },
  { code: 'SK', label: 'Slovensko (SK)' },
  { code: 'DE', label: 'Deutschland (DE)' },
  { code: 'PL', label: 'Polska (PL)' },
  { code: 'HU', label: 'Magyarország (HU)' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBrochure,
  onOpenSearch,
  theme,
  onToggleTheme,
  activePage = null,
  onNavigatePage,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [currentLang, setCurrentLang] = useState('CZ');
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  const primaryLinks: { name: string; href: string; page: SubpageId }[] = [
    { name: 'Služby', href: '#/sluzby', page: 'sluzby' },
    { name: 'Sortiment', href: '#/sortiment', page: 'sortiment' },
    { name: 'Náhradní plnění', href: '#/nahradni-plneni', page: 'nahradni-plneni' },
    { name: 'O nás', href: '#/o-nas', page: 'o-nas' },
    { name: 'Kontakt', href: '#/kontakt', page: 'kontakt' },
  ];

  const secondaryLinks: { name: string; desc: string; href: string; page?: SubpageId }[] = [
    { name: 'Náhradní plnění (OZP)', desc: '100% náhradní plnění dle zák. č. 435/2004 Sb.', href: '#/nahradni-plneni', page: 'nahradni-plneni' },
    { name: 'O společnosti & ISO 9001', desc: '25 let tradice, EKO-KOM a 200+ partnerů', href: '#/o-nas', page: 'o-nas' },
    { name: 'Kariéra v KORUS', desc: 'Volná místa, benefity a firemní kultura', href: '#/kariera', page: 'kariera' },
    { name: 'Časté dotazy (FAQ)', desc: 'B2B spolupráce, logistika a dodávky', href: '#faq' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      setScrollProgress(progress);

      if (scrollY < 180) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const sectionIds = ['sluzby', 'sortiment', 'partneri', 'odvetvi', 'kontakt'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangDropdownOpen(false);
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreDropdownOpen(false);
      if (phoneRef.current && !phoneRef.current.contains(e.target as Node)) setPhoneOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    page?: SubpageId
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);

    if (href === '#' || href === '#top') {
      if (onNavigatePage) onNavigatePage(null);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('');
      return;
    }

    if (page && onNavigatePage) {
      onNavigatePage(page);
      return;
    }

    if (activePage && onNavigatePage) {
      onNavigatePage(null);
      setTimeout(() => {
        const target = document.querySelector(href);
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const offset = 88;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
      setActiveSection(href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-white/95 dark:bg-[#0f1116]/95 backdrop-blur-md border-gray-200 dark:border-zinc-800 shadow-md'
          : 'bg-white dark:bg-[#0f1116] border-gray-200 dark:border-zinc-800'
      }`}
    >
      {/* Top Corporate Utility Strip (smoothly collapses on scroll) */}
      <div
        className={`hidden md:block bg-[#0f1116] dark:bg-[#080a0d] text-zinc-300 border-b border-white/10 transition-all duration-300 overflow-hidden ${
          isScrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[11px] tracking-wide">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-white">KORUS EU a.s.</span>
            <span className="text-zinc-600">|</span>
            <span>Český výrobce a distributor OOPP od roku 1999</span>
            <span className="hidden lg:inline text-zinc-600">|</span>
            <span className="hidden lg:inline text-zinc-400">ISO 9001 • 100% Náhradní plnění</span>
          </div>
          <div className="flex items-center gap-4 font-mono">
            <span className="text-zinc-400 hidden lg:inline">Sklad Podbořany • Expedice 24 h</span>
            <a
              href="tel:+420415210210"
              className="inline-flex items-center gap-1.5 text-white hover:text-[#dc4a1a] transition-colors font-semibold"
            >
              <Phone className="w-3 h-3 text-[#dc4a1a]" />
              <span>+420 415 210 210</span>
            </a>
          </div>
        </div>
      </div>

      {/* Crisp 2px Reading Progress Bar along bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#c93b0e] transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? 'h-16' : 'h-20'
          }`}
        >
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, '#top')}
            className="flex items-center transition-opacity hover:opacity-85 cursor-pointer shrink-0"
            aria-label="KORUS Safety & Industry Domů"
          >
            <KorusLogo
              theme={theme}
              className={`w-auto transition-all duration-300 ${isScrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-12'}`}
            />
          </a>

          {/* Center Architectural Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5 shrink-0">
            {primaryLinks.map((link) => {
              const isActive = activePage === link.page || (!activePage && activeSection === link.href);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.page)}
                  className={`px-3.5 py-2.5 text-[13px] font-semibold uppercase tracking-wide transition-colors cursor-pointer border-b-2 ${
                    isActive
                      ? 'border-[#c93b0e] text-[#c93b0e] dark:text-[#dc4a1a]'
                      : 'border-transparent text-gray-800 hover:text-[#c93b0e] dark:text-zinc-200 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                className="flex items-center gap-1 px-3.5 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-gray-800 hover:text-[#c93b0e] dark:text-zinc-200 dark:hover:text-white transition-colors cursor-pointer"
                aria-expanded={moreDropdownOpen}
              >
                <span>Více</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    moreDropdownOpen ? 'rotate-180 text-[#c93b0e]' : 'text-gray-400'
                  }`}
                />
              </button>

              {moreDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-72 p-1.5 bg-white dark:bg-[#13161c] rounded-sm border border-gray-200 dark:border-zinc-800 shadow-xl z-50">
                  {secondaryLinks.map((sec) => (
                    <a
                      key={sec.name}
                      href={sec.href}
                      onClick={(e) => handleNavClick(e, sec.href, sec.page)}
                      className="flex flex-col px-3 py-2.5 rounded-xs hover:bg-gray-50 dark:hover:bg-zinc-800/70 text-gray-900 dark:text-zinc-100 transition-colors cursor-pointer"
                    >
                      <span className="text-xs font-semibold leading-tight">{sec.name}</span>
                      <span className="text-[11px] text-gray-500 dark:text-zinc-400 mt-0.5">
                        {sec.desc}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Vyhledat"
              className="p-2 rounded-sm text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>

            <div className="relative hidden md:block" ref={phoneRef}>
              <button
                type="button"
                onClick={() => setPhoneOpen(!phoneOpen)}
                aria-label="Zákaznická linka"
                className="p-2 rounded-sm text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4" />
              </button>
              {phoneOpen && (
                <div className="absolute right-0 mt-2 w-56 p-3.5 bg-white dark:bg-[#13161c] rounded-sm border border-gray-200 dark:border-zinc-800 shadow-xl text-xs z-50">
                  <div className="font-semibold text-gray-900 dark:text-white mb-1">Zákaznická linka</div>
                  <a href="tel:+420415210210" className="text-[#c93b0e] font-mono font-semibold block mb-1">
                    +420 415 210 210
                  </a>
                  <div className="text-gray-500 dark:text-zinc-400">Po–Pá 7:00–15:30 • Podbořany</div>
                </div>
              )}
            </div>

            <div className="relative hidden sm:block" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1 px-2 py-1.5 rounded-sm text-xs font-mono font-medium text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{currentLang}</span>
              </button>
              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 p-1 bg-white dark:bg-[#13161c] rounded-sm border border-gray-200 dark:border-zinc-800 shadow-xl z-50">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => {
                        setCurrentLang(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-xs text-xs transition-colors cursor-pointer ${
                        currentLang === lang.code
                          ? 'bg-gray-100 dark:bg-zinc-800 text-[#c93b0e] font-semibold'
                          : 'text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Přepnout světlý a tmavý režim"
              className="p-2 rounded-sm text-gray-600 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenBrochure}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#c93b0e] hover:bg-[#a82f09] text-white text-xs font-semibold uppercase tracking-wider shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Katalog PDF</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Otevřít menu"
              className="lg:hidden p-2 rounded-sm text-gray-700 dark:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden py-3 border-t border-gray-200 dark:border-zinc-800 space-y-1">
            {primaryLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.page)}
                className="block px-3 py-2 text-xs font-semibold uppercase tracking-wide text-gray-800 dark:text-zinc-200 hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
};
