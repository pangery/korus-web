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

interface NavbarProps {
  onOpenBrochure: () => void;
  onOpenSearch: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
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

  const primaryLinks = [
    { name: 'Řešení', href: '#architektura' },
    { name: 'Služby', href: '#sluzby' },
    { name: 'Kvalita bez hranic', href: '#kvalita-bez-hranic' },
    { name: 'Odvětví', href: '#odvetvi' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  const secondaryLinks = [
    { name: 'Náhradní plnění (OZP)', desc: '100% náhradní plnění dle zák. č. 435/2004 Sb.', href: '#partneri' },
    { name: 'O společnosti & ISO 9001', desc: '25 let tradice, EKO-KOM a 200+ partnerů', href: '#about' },
    { name: 'Kariéra v KORUS', desc: 'Volná místa, benefity a firemní kultura', href: '#kariera' },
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

    const sectionIds = ['architektura', 'sluzby', 'kvalita-bez-hranic', 'odvetvi', 'kontakt'];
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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);

    if (href === '#' || href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('');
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
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-2 sm:pt-3 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto">
        <div
          className={`relative rounded-2xl transition-all duration-300 ${
            isScrolled
              ? 'bg-white/95 dark:bg-[#14171f]/95 backdrop-blur-2xl shadow-xl shadow-black/5 dark:shadow-black/50 border border-slate-200/90 dark:border-white/10 px-3.5 sm:px-5 py-2 sm:py-2.5'
              : 'bg-white/85 dark:bg-[#14171f]/85 backdrop-blur-xl shadow-md shadow-black/[0.03] dark:shadow-black/25 border border-slate-200/70 dark:border-white/[0.08] px-3.5 sm:px-5 py-2.5 sm:py-3'
          }`}
        >
          {/* Reading Progress Bar Animation */}
          <div className="absolute bottom-0 left-4 right-4 h-[2px] overflow-hidden rounded-full pointer-events-none">
            <div
              className="h-full bg-gradient-to-r from-[#e64d12] via-amber-400 to-[#e64d12] transition-all duration-75"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3">
            {/* Logo */}
            <a
              href="#top"
              onClick={(e) => handleNavClick(e, '#top')}
              className="flex items-center gap-2 transition-opacity hover:opacity-90 cursor-pointer shrink-0"
              aria-label="KORUS Safety & Industry Domů"
            >
              <KorusLogo theme={theme} className="h-6 sm:h-7 w-auto" />
            </a>

            {/* Center Pill Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5 bg-slate-100/80 dark:bg-zinc-900/70 p-1 rounded-full border border-slate-200/70 dark:border-white/[0.06] shrink-0">
              {primaryLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-white dark:bg-zinc-800 text-[#e64d12] font-semibold shadow-xs'
                        : 'text-slate-700 hover:text-slate-900 dark:text-zinc-300 dark:hover:text-white hover:bg-white/70 dark:hover:bg-zinc-800/60'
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
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-slate-700 hover:text-slate-900 dark:text-zinc-300 dark:hover:text-white hover:bg-white/70 dark:hover:bg-zinc-800/60 transition-all duration-200 cursor-pointer"
                  aria-expanded={moreDropdownOpen}
                >
                  <span>Více</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      moreDropdownOpen ? 'rotate-180 text-[#e64d12]' : 'text-slate-400'
                    }`}
                  />
                </button>

                {moreDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 p-2 bg-white dark:bg-[#171a21] rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-2xl z-50">
                    {secondaryLinks.map((sec) => (
                      <a
                        key={sec.name}
                        href={sec.href}
                        onClick={(e) => handleNavClick(e, sec.href)}
                        className="flex flex-col p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-zinc-800/70 text-slate-800 dark:text-zinc-200 transition-colors cursor-pointer"
                      >
                        <span className="text-xs font-bold leading-tight">{sec.name}</span>
                        <span className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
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
                className="p-2 rounded-full text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>

              <div className="relative hidden md:block" ref={phoneRef}>
                <button
                  type="button"
                  onClick={() => setPhoneOpen(!phoneOpen)}
                  aria-label="Zákaznická linka"
                  className="p-2 rounded-full text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                </button>
                {phoneOpen && (
                  <div className="absolute right-0 mt-2 w-56 p-3 bg-white dark:bg-[#171a21] rounded-xl border border-slate-200 dark:border-zinc-800 shadow-xl text-xs z-50">
                    <div className="font-bold text-slate-900 dark:text-white mb-1">Zákaznická linka</div>
                    <a href="tel:+420415210210" className="text-[#e64d12] font-semibold block mb-1">
                      +420 415 210 210
                    </a>
                    <div className="text-slate-500 dark:text-zinc-400">Po–Pá 7:00–15:30 • Podbořany</div>
                  </div>
                )}
              </div>

              <div className="relative hidden sm:block" ref={langRef}>
                <button
                  type="button"
                  onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                  className="flex items-center gap-1 px-2 py-1.5 rounded-full text-xs font-medium text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{currentLang}</span>
                </button>
                {langDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 p-1.5 bg-white dark:bg-[#171a21] rounded-xl border border-slate-200 dark:border-zinc-800 shadow-xl z-50">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          setCurrentLang(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                          currentLang === lang.code
                            ? 'bg-orange-50 dark:bg-orange-950/30 text-[#e64d12] font-semibold'
                            : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800'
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
                className="p-2 rounded-full text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={onOpenBrochure}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#e64d12] hover:bg-[#c93f0b] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Katalog PDF</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Otevřít menu"
                className="lg:hidden p-2 rounded-full text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t border-slate-200 dark:border-zinc-800 space-y-1">
              {primaryLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-800 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800"
                >
                  {link.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
