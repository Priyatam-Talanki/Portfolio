import { useEffect, useRef, useState } from 'react';

/**
 * Intro: a counter climbs to 100 while the 3D scene builds, then the curtain
 * lifts. Never blocks for more than ~2.2s, even if WebGL is slow.
 */
export default function Preloader({ ready, onDone }) {
  const [n, setN] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const startRef = useRef(null);

  useEffect(() => {
    if (startRef.current === null) startRef.current = performance.now();
    document.documentElement.classList.add('is-loading');
    let raf = 0;
    const tick = (now) => {
      const elapsed = now - startRef.current;
      const cap = ready ? 100 : 86;
      const target = Math.min(cap, (elapsed / (ready ? 850 : 1600)) * 100);
      setN((v) => {
        if (target <= v) return v;
        return Math.min(100, v + Math.max(1, Math.round((target - v) * 0.22)));
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const failSafe = setTimeout(() => setN(100), 2200);
    return () => { cancelAnimationFrame(raf); clearTimeout(failSafe); };
  }, [ready]);

  useEffect(() => () => {
    document.documentElement.classList.remove('is-loading');
  }, []);

  useEffect(() => {
    if (n < 100 || leaving) return undefined;
    setLeaving(true);
    const t1 = setTimeout(() => {
      document.documentElement.classList.remove('is-loading');
      document.documentElement.classList.add('is-ready');
      onDone?.();
    }, 320);
    const t2 = setTimeout(() => setGone(true), 1250);
    return () => { clearTimeout(t1); clearTimeout(t2); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  if (gone) return null;
  return (
    <div className={`preloader ${leaving ? 'is-leaving' : ''}`} role="status" aria-label="Loading">
      <div className="preloader-inner">
        <span className="font-serif italic text-bone/70 text-base md:text-lg">Priyatam Talanki</span>
        <span className="preloader-count font-display">{String(n).padStart(3, '0')}</span>
      </div>
      <div className="preloader-bar"><span style={{ transform: `scaleX(${n / 100})` }} /></div>
    </div>
  );
}
