import { useEffect, useRef } from 'react';

/**
 * Custom cursor: a precise dot plus a lagging ring that expands and shows a
 * label over anything marked with data-cursor="LABEL". Disabled on touch.
 */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    document.documentElement.classList.add('has-cursor');
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const lag = { ...pos };
    let raf = 0;

    const move = (e) => {
      pos.x = e.clientX; pos.y = e.clientY;
      dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      const t = e.target.closest?.('[data-cursor], a, button, input, textarea');
      const r = ring.current;
      if (t) {
        const text = t.getAttribute('data-cursor') || '';
        label.current.textContent = text;
        r.classList.add('is-hover');
        r.classList.toggle('has-label', !!text);
        r.classList.toggle('is-text', t.matches('input, textarea'));
      } else {
        r.classList.remove('is-hover', 'has-label', 'is-text');
      }
    };
    const down = () => ring.current.classList.add('is-down');
    const up = () => ring.current.classList.remove('is-down');
    const hide = () => { dot.current.style.opacity = 0; ring.current.style.opacity = 0; };
    const show = () => { dot.current.style.opacity = 1; ring.current.style.opacity = 1; };

    const tick = () => {
      lag.x += (pos.x - lag.x) * 0.18;
      lag.y += (pos.y - lag.y) * 0.18;
      ring.current.style.transform = `translate3d(${lag.x}px, ${lag.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    tick();

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.addEventListener('pointerleave', hide);
    document.addEventListener('pointerenter', show);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerleave', hide);
      document.removeEventListener('pointerenter', show);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true"><span ref={label} className="cursor-label" /></div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
