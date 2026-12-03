import React, { useEffect, useRef, useState } from 'react';

interface BarRow {
  year: string;
  widthPct: number;
  highlight?: boolean;
}

interface StatItem {
  id: string;
  target: number;
  suffix: string;
  title: string;
  subtitle: string;
  bars: BarRow[];
}

const STATS: StatItem[] = [
  {
    id: 'produkty',
    target: 15000,
    suffix: '+',
    title: 'Počet produktů 2000–2022',
    subtitle: 'Kontinuální růst portfolia OOPP a značky DYKENO®',
    bars: [
      { year: '(2000)', widthPct: 15 },
      { year: '(2010)', widthPct: 35 },
      { year: '(2015)', widthPct: 47 },
      { year: '(2022)', widthPct: 63, highlight: true },
    ],
  },
  {
    id: 'zamestnanci',
    target: 100,
    suffix: '+',
    title: 'Počet zaměstnanců 2000–2022',
    subtitle: 'Stabilní český tým specialistů a logistiky',
    bars: [
      { year: '(2000)', widthPct: 5 },
      { year: '(2010)', widthPct: 24 },
      { year: '(2015)', widthPct: 58 },
      { year: '(2022)', widthPct: 77, highlight: true },
    ],
  },
  {
    id: 'plocha',
    target: 5000,
    suffix: ' m²',
    title: 'Skladová plocha 2000–2022',
    subtitle: 'Moderní distribuční centrum v Podbořanech',
    bars: [
      { year: '(2000)', widthPct: 15 },
      { year: '(2010)', widthPct: 32 },
      { year: '(2015)', widthPct: 45 },
      { year: '(2022)', widthPct: 62, highlight: true },
    ],
  },
];

const HUB = { x: 522, y: 154 }; // Podbořany, CZ

const ROUTES = [
  { id: 'de', x: 494, y: 148, label: 'DE' },
  { id: 'sk', x: 540, y: 158, label: 'SK' },
  { id: 'pl', x: 536, y: 140, label: 'PL' },
  { id: 'fr', x: 472, y: 164, label: 'FR' },
  { id: 'uk', x: 462, y: 138, label: 'UK' },
  { id: 'it', x: 514, y: 182, label: 'IT' },
  { id: 'us', x: 222, y: 176, label: 'USA' },
  { id: 'cn', x: 780, y: 204, label: 'Asie' },
];

export const KvalitaBezHranic: React.FC = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [mapInView, setMapInView] = useState(false);
  const [statsInView, setStatsInView] = useState(false);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  useEffect(() => {
    const mapEl = mapRef.current;
    const statsEl = statsRef.current;

    const mapObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMapInView(true);
          mapObserver.disconnect();
        }
      },
      { threshold: 0.45, rootMargin: '0px 0px -10% 0px' }
    );

    const statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsInView(true);
          statsObserver.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -8% 0px' }
    );

    if (mapEl) mapObserver.observe(mapEl);
    if (statsEl) statsObserver.observe(statsEl);

    return () => {
      mapObserver.disconnect();
      statsObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!statsInView) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setCounts(STATS.map((s) => s.target));
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCounts(STATS.map((s) => Math.round(s.target * eased)));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [statsInView]);

  const formatNum = (n: number) => new Intl.NumberFormat('cs-CZ').format(n);

  const getArcPath = (tx: number, ty: number) => {
    const mx = (HUB.x + tx) / 2;
    const dist = Math.hypot(tx - HUB.x, ty - HUB.y);
    const my = Math.min(HUB.y, ty) - Math.min(78, dist * 0.25);
    return `M ${HUB.x} ${HUB.y} Q ${mx} ${my} ${tx} ${ty}`;
  };

  return (
    <section
      id="kvalita-bez-hranic"
      className="py-16 sm:py-20 bg-white dark:bg-[#171a21] border-y border-gray-200 dark:border-zinc-800 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#e64d12]">
            KORUS EU • Mezinárodní dosah
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mt-1.5">
            Kvalita bez hranic
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-zinc-400 mt-2.5 leading-relaxed">
            Z centrálního logistického centra v Podbořanech zásobujeme výrobní závody po celé Evropě
            a spolupracujeme s předními světovými výrobci OOPP a průmyslových technologií.
          </p>
        </div>

        {/* Dotted World Map – triggers right when scrolled onto the map */}
        <div
          ref={mapRef}
          className={`relative rounded-sm border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-[#0f1115] p-4 sm:p-8 transition-all duration-1000 ease-out ${
            mapInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          <svg
            viewBox="0 0 1000 460"
            className="w-full h-auto"
            role="img"
            aria-label="Mapa světa KORUS – kvalita bez hranic a exportní trasy z Podbořan"
          >
            <defs>
              <pattern id="world-dots-unified" width="7" height="7" patternUnits="userSpaceOnUse">
                <circle cx="2.5" cy="2.5" r="1.4" className="fill-slate-300 dark:fill-zinc-700" />
              </pattern>

              <linearGradient id="route-grad-unified" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e64d12" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>

              <clipPath id="continents-clip-unified">
                <path d="M58,88 C85,68 135,58 188,64 C232,68 272,88 298,118 C312,135 288,158 268,175 C248,192 232,208 214,228 C202,242 182,248 168,236 C152,222 146,198 128,184 C104,166 72,142 58,114 Z" />
                <path d="M312,42 C338,34 374,38 394,58 C402,72 384,92 358,96 C332,98 308,76 312,42 Z" />
                <path d="M236,254 C264,248 296,262 322,288 C344,310 340,344 322,374 C306,400 284,428 266,424 C250,420 246,386 238,354 C230,322 218,274 236,254 Z" />
                <path d="M446,108 C468,86 504,76 544,82 C576,88 598,108 596,136 C594,158 572,174 548,180 C522,186 492,184 468,174 C448,164 436,132 446,108 Z" />
                <path d="M448,198 C478,188 524,192 558,208 C588,224 602,256 592,292 C582,328 558,366 534,382 C514,394 494,376 484,348 C472,316 456,286 442,254 C432,232 434,206 448,198 Z" />
                <path d="M588,88 C638,72 708,70 778,84 C832,94 878,116 894,148 C904,172 878,204 846,224 C812,244 768,256 724,254 C682,252 642,238 614,214 C592,194 584,158 588,88 Z" />
                <path d="M786,312 C816,298 858,304 884,324 C902,340 896,374 874,390 C848,406 806,398 784,378 C766,362 768,324 786,312 Z" />
              </clipPath>
            </defs>

            <g className="stroke-gray-200 dark:stroke-white/[0.05]" strokeWidth="1">
              <line x1="40" y1="154" x2="960" y2="154" />
              <line x1="40" y1="230" x2="960" y2="230" />
              <line x1="40" y1="306" x2="960" y2="306" />
            </g>

            <rect
              x="0"
              y="0"
              width="1000"
              height="460"
              fill="url(#world-dots-unified)"
              clipPath="url(#continents-clip-unified)"
            />

            {ROUTES.map((route, idx) => {
              const d = getArcPath(route.x, route.y);
              return (
                <g key={route.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke="url(#route-grad-unified)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray="100"
                    strokeDashoffset={mapInView ? 0 : 100}
                    style={{
                      transition: `stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 100}ms`,
                    }}
                  />
                  <circle
                    cx={route.x}
                    cy={route.y}
                    r={mapInView ? 4 : 0}
                    className="fill-[#e64d12] stroke-white dark:stroke-[#0f1115]"
                    strokeWidth="1.5"
                    style={{
                      transition: `r 0.4s ease-out ${520 + idx * 100}ms`,
                    }}
                  />
                  <text
                    x={route.x}
                    y={route.y - 10}
                    textAnchor="middle"
                    className="fill-gray-700 dark:fill-zinc-300 text-[10px] font-mono font-semibold"
                    style={{
                      opacity: mapInView ? 1 : 0,
                      transition: `opacity 0.5s ease-out ${620 + idx * 100}ms`,
                    }}
                  >
                    {route.label}
                  </text>
                </g>
              );
            })}

            <g transform={`translate(${HUB.x}, ${HUB.y})`}>
              <circle r="18" className="fill-[#e64d12]/20 map-node-pulse" />
              <circle r="10" className="fill-[#e64d12]/35" />
              <circle r="5.5" className="fill-[#e64d12] stroke-white dark:stroke-[#0f1115]" strokeWidth="2" />
              <text
                y="24"
                textAnchor="middle"
                className="fill-gray-900 dark:fill-white text-[11px] font-mono font-bold"
              >
                CZ • Podbořany
              </text>
            </g>
          </svg>
        </div>

        {/* 3 Animated Horizontal Bar Charts matching korus.eu (2000–2022) */}
        <div ref={statsRef} className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className={`eshop-card p-6 flex flex-col justify-between transition-all duration-700 ${
                statsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${150 + idx * 120}ms` }}
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#e64d12] mb-1">
                  {stat.title}
                </div>
                <div className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white tracking-tight font-mono">
                  {formatNum(counts[idx])}
                  <span className="text-[#e64d12]">{stat.suffix}</span>
                </div>
                <div className="text-xs text-gray-600 dark:text-zinc-400 mt-1 mb-6">
                  {stat.subtitle}
                </div>
              </div>

              {/* Animated Horizontal Bars (2000 / 2010 / 2015 / 2022) */}
              <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 space-y-3.5">
                {stat.bars.map((bar, bIdx) => (
                  <div
                    key={bar.year}
                    className="group flex items-center gap-3 py-0.5 rounded transition-colors"
                  >
                    <div className="flex-1 flex items-center gap-3">
                      <div
                        className={`h-4 rounded-[3px] transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          bar.highlight
                            ? 'bg-gradient-to-r from-[#6d0008] via-[#b80010] to-[#e60012] shadow-sm shadow-red-600/20'
                            : 'bg-gray-200 dark:bg-zinc-700 group-hover:bg-gray-300 dark:group-hover:bg-zinc-600'
                        }`}
                        style={{
                          width: statsInView ? `${bar.widthPct}%` : '0%',
                          transitionDelay: `${220 + idx * 120 + bIdx * 140}ms`,
                        }}
                      />
                      <span
                        className={`text-xs font-mono shrink-0 transition-all duration-500 ${
                          bar.highlight
                            ? 'text-gray-900 dark:text-white font-bold'
                            : 'text-gray-400 dark:text-zinc-500'
                        }`}
                        style={{
                          opacity: statsInView ? 1 : 0,
                          transform: statsInView ? 'translateX(0)' : 'translateX(-6px)',
                          transitionDelay: `${420 + idx * 120 + bIdx * 140}ms`,
                        }}
                      >
                        {bar.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
