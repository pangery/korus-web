import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DownloadModal } from './components/DownloadModal';
import { SearchModal } from './components/SearchModal';
import { PartnersMarquee } from './components/PartnersMarquee';

import { Hero } from './components/sections/Hero';
import { ScrollStoryShowcase } from './components/sections/ScrollStoryShowcase';
import { Services } from './components/sections/Services';
import { Partners } from './components/sections/Partners';
import { Industries } from './components/sections/Industries';
import { About } from './components/sections/About';
import { KvalitaBezHranic } from './components/sections/KvalitaBezHranic';
import { Career } from './components/sections/Career';
import { Faq } from './components/sections/Faq';
import { Contact } from './components/sections/Contact';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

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
    const sections = Array.from(document.querySelectorAll('.layered-sheet > section'));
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
      />

      <main className="relative">
        {/* Layer 0: Sticky Hero with subtle depth recede animation */}
        <section id="hero" className="sticky top-0 z-10 w-full bg-white dark:bg-[#171a21]">
          <Hero onOpenBrochure={() => setIsBrochureOpen(true)} />
        </section>

        {/* Layer 1: Content sheet sliding smoothly over Hero, starting with running sponsor marquee */}
        <div className="layered-sheet relative z-20">
          {/* 1. Running Sponsor / Client Logo Marquee */}
          <PartnersMarquee />

          {/* 2. Scroll-Driven Sticky Showcase */}
          <ScrollStoryShowcase />

          {/* 3. Official KORUS Services from korus.eu */}
          <Services />

          {/* 4. B2B Partner Program & 100% Náhradní plnění */}
          <Partners />

          {/* 5. Industrial Sectors */}
          <Industries />

          {/* 6. About KORUS (25 let historie, ISO 9001, EKO-KOM) */}
          <About />

          {/* 7. Kvalita bez hranic – Animated World Map + Animated Growth Charts */}
          <KvalitaBezHranic />

          {/* 8. Career & Benefits from korus.eu */}
          <Career />

          {/* 9. FAQ */}
          <Faq />

          {/* 10. Contact & Logistics Hub Podbořany */}
          <Contact />
        </div>
      </main>

      <Footer onOpenBrochure={() => setIsBrochureOpen(true)} />

      <DownloadModal isOpen={isBrochureOpen} onClose={() => setIsBrochureOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
}

export default App;
