import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DownloadModal } from './components/DownloadModal';
import { SearchModal } from './components/SearchModal';
import { PartnersMarquee } from './components/PartnersMarquee';

import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { ProductCatalogList } from './components/sections/ProductCatalogList';
import { Partners } from './components/sections/Partners';
import { Industries } from './components/sections/Industries';
import { About } from './components/sections/About';
import { KvalitaBezHranic } from './components/sections/KvalitaBezHranic';
import { Career } from './components/sections/Career';
import { Faq } from './components/sections/Faq';
import { Contact } from './components/sections/Contact';
import { SubpageView, type SubpageId } from './components/SubpageView';

const VALID_PAGES: SubpageId[] = [
  'sluzby',
  'sortiment',
  'nahradni-plneni',
  'o-nas',
  'kariera',
  'kontakt',
];

const getPageFromHash = (): SubpageId | null => {
  const clean = window.location.hash.replace(/^#\/?/, '');
  return VALID_PAGES.includes(clean as SubpageId) ? (clean as SubpageId) : null;
};

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activePage, setActivePage] = useState<SubpageId | null>(() => getPageFromHash());

  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigatePage = (page: SubpageId | null) => {
    if (page) {
      window.location.hash = `#/${page}`;
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.history.pushState(null, '', window.location.pathname);
      setActivePage(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Global scroll-reveal choreography for all sections
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll('.layered-sheet section')
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#f6f7f9] dark:bg-[#0f1115] text-gray-900 dark:text-zinc-100 font-sans transition-colors duration-200">
      <Navbar
        onOpenBrochure={() => setIsBrochureOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
      />

      {activePage ? (
        <main className="relative">
          <SubpageView page={activePage} onNavigate={handleNavigatePage} />
        </main>
      ) : (
        <main className="relative">
        {/* Layer 0: Sticky Hero with subtle depth recede animation */}
        <section id="hero" className="sticky top-0 z-10 w-full bg-white dark:bg-[#171a21]">
          <Hero onOpenBrochure={() => setIsBrochureOpen(true)} />
        </section>

        {/* Layer 1: Clean Content Sheet sliding smoothly over Sticky Hero */}
        <div className="layered-sheet relative z-20">
          {/* 1. Running Sponsor Marquee (Crisp White) */}
          <div className="bg-white dark:bg-[#13161c]">
            <PartnersMarquee />
          </div>

          {/* 2. Official KORUS Services (Regent Grey light tint) */}
          <div className="bg-[#f5f6f7] dark:bg-[#0f1014] border-t border-[#C6C9CA]/70 dark:border-zinc-800">
            <Services />
          </div>

          {/* 3. Basic B2B Product Assortment List (Pure White) */}
          <div className="bg-white dark:bg-[#131318] border-t border-[#C6C9CA]/70 dark:border-zinc-800">
            <ProductCatalogList />
          </div>

          {/* 4. B2B Partner Program & 100% Náhradní plnění (Mirage Light Steel Tint) */}
          <div className="bg-[#eceef0] dark:bg-[#1a1b22] border-t-2 border-[#131318] dark:border-zinc-700">
            <Partners />
          </div>

          {/* 4. Industrial Sectors (Crisp White) */}
          <div className="bg-white dark:bg-[#13161c] border-t border-gray-200 dark:border-zinc-800">
            <Industries />
          </div>

          {/* 5. About KORUS (Industrial Slate Gray) */}
          <div className="bg-[#eef1f5] dark:bg-[#0c0e12] border-t border-gray-200 dark:border-zinc-800">
            <About />
          </div>

          {/* 6. Kvalita bez hranic – Animated World Map + Growth Charts (Crisp White) */}
          <div className="bg-white dark:bg-[#13161c] border-t border-gray-200 dark:border-zinc-800">
            <KvalitaBezHranic />
          </div>

          {/* 7. Career & Benefits (Warm KORUS Tint) */}
          <div className="bg-[#fdf3ef] dark:bg-[#1b1412] border-t-2 border-[#c93b0e]/35">
            <Career />
          </div>

          {/* 8. FAQ (Crisp White) */}
          <div className="bg-white dark:bg-[#13161c] border-t border-gray-200 dark:border-zinc-800">
            <Faq />
          </div>

          {/* 9. Contact & Logistics Hub Podbořany (Cool Industrial Gray) */}
          <div className="bg-[#eceff4] dark:bg-[#0f1115] border-t border-gray-200 dark:border-zinc-800">
            <Contact />
          </div>
        </div>
      </main>
      )}

      <Footer onOpenBrochure={() => setIsBrochureOpen(true)} />

      <DownloadModal isOpen={isBrochureOpen} onClose={() => setIsBrochureOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Crisp Architectural Back-to-Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Zpět nahoru"
        className={`fixed bottom-6 right-6 z-40 w-10 h-10 rounded-sm border border-gray-300 dark:border-zinc-700 bg-white/95 dark:bg-[#13161c]/95 backdrop-blur-sm text-gray-800 dark:text-zinc-200 hover:border-[#c93b0e] hover:text-[#c93b0e] dark:hover:border-[#dc4a1a] dark:hover:text-[#dc4a1a] shadow-lg flex items-center justify-center transition-all duration-300 cursor-pointer ${
          showBackToTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 15l-6-6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

export default App;
