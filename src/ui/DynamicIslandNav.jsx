import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const NAV_ITEMS = [
  { id: 'hero', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'skills', num: '03', label: 'Skills' },
  { id: 'work', num: '04', label: 'Work' },
  { id: 'interests', num: '05', label: 'Interests' },
  { id: 'journey', num: '06', label: 'Journey' },
  { id: 'contact', num: '07', label: 'Contact' },
];

export default function DynamicIslandNav() {
  const [active, setActive] = useState('hero');
  const [compact, setCompact] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [pillStyle, setPillStyle] = useState({ x: 0, w: 0, ready: false });
  const [islandWidth, setIslandWidth] = useState(null);

  const shellRef = useRef(null);
  const expandedRef = useRef(null);
  const compactRef = useRef(null);
  const btnRefs = useRef({});

  const desktopExpanded = !compact || hovered;
  const activeItem = NAV_ITEMS.find((item) => item.id === active) || NAV_ITEMS[0];

  const updateGlider = useCallback((targetId = active) => {
    const el = btnRefs.current[targetId];
    if (!el) return;
    setPillStyle({ x: el.offsetLeft, w: el.offsetWidth, ready: true });
  }, [active]);

  const measureWidths = useCallback(() => {
    if (window.innerWidth < 768) {
      setIslandWidth(null);
      return;
    }
    const targetEl = desktopExpanded ? expandedRef.current : compactRef.current;
    if (targetEl) {
      setIslandWidth(targetEl.offsetWidth);
    }
  }, [desktopExpanded]);

  useLayoutEffect(() => {
    updateGlider(active);
    measureWidths();
  }, [active, desktopExpanded, updateGlider, measureWidths]);

  useEffect(() => {
    let raf = 0;
    let lastY = window.scrollY;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const dy = y - lastY;
        lastY = y;

        // Scroll progress 0..1
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

        // Dynamic Island contract on scroll down, expand on scroll up or near top
        if (y <= 90) {
          setCompact(false);
        } else if (dy > 7 && y > 140) {
          setCompact(true);
        } else if (dy < -9) {
          setCompact(false);
        }

        // Active section detection
        const probe = window.innerHeight * 0.38;
        if (max > 0 && y >= max - 40) {
          setActive('contact');
          return;
        }
        for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
          const sec = document.getElementById(NAV_ITEMS[i].id);
          if (!sec) continue;
          const r = sec.getBoundingClientRect();
          if (r.top <= probe) {
            setActive(NAV_ITEMS[i].id);
            break;
          }
        }
      });
    };

    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
      updateGlider();
      measureWidths();
    };

    const onPointerDownOutside = (e) => {
      if (mobileOpen && shellRef.current && !shellRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('pointerdown', onPointerDownOutside);
    window.addEventListener('keydown', onKey);
    onScroll();

    // Re-measure once web fonts settle so pill widths are exact
    document.fonts?.ready?.then(() => {
      updateGlider();
      measureWidths();
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('pointerdown', onPointerDownOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen, updateGlider, measureWidths]);

  const navigate = (id) => {
    setActive(id);
    setMobileOpen(false);
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const circumference = 2 * Math.PI * 7;

  return (
    <header
      ref={shellRef}
      className="fixed top-3.5 md:top-4 left-1/2 -translate-x-1/2 z-50 max-w-[95vw]"
      aria-label="Primary navigation"
    >
      {/* ─── DESKTOP DYNAMIC ISLAND (>= 768px) ───────────────────── */}
      <nav
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => {
          setHovered(false);
          updateGlider(active);
        }}
        style={islandWidth ? { width: `${islandWidth}px` } : undefined}
        className={`hidden md:flex items-center justify-center island-glass island-desktop ${
          desktopExpanded ? 'is-expanded' : 'is-compact'
        }`}
      >
        {/* Expanded full-sections row */}
        <div
          ref={expandedRef}
          className={`island-row ${desktopExpanded ? 'is-visible' : 'is-hidden'}`}
          aria-hidden={!desktopExpanded}
        >
          <button
            type="button"
            onClick={() => navigate('hero')}
            className="island-brand"
            data-cursor="HOME"
            title="Priyatam Talanki"
          >
            <span className="dot-live" />
            <span>PT</span>
          </button>

          <span className="w-px h-4 bg-white/15 mx-1 shrink-0" aria-hidden="true" />

          <div className="relative flex items-center gap-0.5">
            {pillStyle.ready && (
              <span
                className="island-glider"
                style={{
                  width: `${pillStyle.w}px`,
                  transform: `translate3d(${pillStyle.x}px, 0, 0)`,
                }}
                aria-hidden="true"
              />
            )}

            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => { btnRefs.current[item.id] = el; }}
                  type="button"
                  onClick={() => navigate(item.id)}
                  onPointerEnter={() => updateGlider(item.id)}
                  className={`island-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Dynamic Island capsule (shown on scroll down, blooms on hover) */}
        <div
          ref={compactRef}
          onClick={() => setCompact(false)}
          className={`island-capsule ${!desktopExpanded ? 'is-visible' : 'is-hidden'}`}
          aria-hidden={desktopExpanded}
        >
          <span className="dot-live shrink-0" />
          <span className="font-mono text-[10.5px] text-signal tracking-[0.16em]">{activeItem.num}</span>
          <span className="font-sans text-[13px] font-semibold text-white tracking-tight whitespace-nowrap">
            {activeItem.label}
          </span>
          <svg className="w-4 h-4 -rotate-90 shrink-0 ml-1" viewBox="0 0 18 18" aria-hidden="true">
            <circle cx="9" cy="9" r="7" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.75" />
            <circle
              cx="9"
              cy="9"
              r="7"
              fill="none"
              stroke="#ff4d1a"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
            />
          </svg>
        </div>
      </nav>

      {/* ─── MOBILE DYNAMIC ISLAND (< 768px) ─────────────────────── */}
      <nav className={`md:hidden island-glass island-mobile ${mobileOpen ? 'is-open' : ''}`}>
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="w-full flex items-center justify-between gap-3 px-4 py-2.5"
        >
          <span className="flex items-center gap-2">
            <span className="dot-live shrink-0" />
            <span className="font-display font-bold text-xs tracking-wider text-white">PT</span>
          </span>

          <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-bone/90">
            <span className="text-signal">{activeItem.num}</span>
            <span className="text-white/30">·</span>
            <span>{activeItem.label}</span>
          </span>

          <span className={`island-burger ${mobileOpen ? 'is-open' : ''}`} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        <div className="island-mobile-drawer">
          <div className="overflow-hidden">
            <div className="px-3 pb-3 pt-1 border-t border-white/10 grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`island-mobile-link ${isActive ? 'is-active' : ''} ${
                      item.id === 'contact' ? 'col-span-2 justify-center' : ''
                    }`}
                  >
                    <span className="font-mono text-[10px] text-signal">{item.num}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
