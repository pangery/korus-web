import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, CheckCircle2 } from '../Icons';

const STATS = [
  { target: 25, suffix: '+ let', label: 'Na českém a evropském trhu od roku 1999' },
  { target: 6500, suffix: '+', label: 'Položek OOPP, oděvů, obuvi a brusiva' },
  { target: 200, suffix: '+', label: 'Mezinárodních průmyslových partnerů' },
  { target: 5000, suffix: ' m²', label: 'Distribuční a logistické centrum Podbořany' },
];

const formatNumber = (n: number) =>
  n >= 1000 ? n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : n.toString();

const AnimatedStatValue: React.FC<{ target: number; suffix: string; active: boolean }> = ({
  target,
  suffix,
  active,
}) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {formatNumber(active ? value : target)}
      {suffix}
    </span>
  );
};

export const About: React.FC = () => {
  const statsRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="py-14 sm:py-16 bg-white dark:bg-[#13161c] border-y border-gray-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#c93b0e] dark:text-[#dc4a1a]">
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
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800">
                <ShieldCheck className="w-4 h-4 text-[#c93b0e] dark:text-[#dc4a1a]" /> Certifikace ISO 9001
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800">
                <CheckCircle2 className="w-4 h-4 text-[#c93b0e] dark:text-[#dc4a1a]" /> Systém EKO-KOM
              </span>
            </div>
          </div>

          <div ref={statsRef} className="lg:col-span-6 grid grid-cols-2 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="eshop-card p-5 bg-gray-50 dark:bg-zinc-900">
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
                  <AnimatedStatValue target={s.target} suffix={s.suffix} active={inView} />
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
