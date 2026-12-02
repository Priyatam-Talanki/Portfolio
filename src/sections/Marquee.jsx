import { useEffect, useRef } from 'react';

const WORDS = ['Three.js', 'WebGL', 'React', 'Creative Coding', 'Motion', 'TypeScript', 'Node.js', 'Shaders', 'UI / UX', 'Python'];

/** Infinite band whose speed and skew react to scroll velocity. */
export default function Marquee() {
  const track = useRef(null);
  const wrap = useRef(null);

  useEffect(() => {
    const el = track.current;
    let raf = 0, x = 0, lastY = window.scrollY, vel = 0, visible = false, dir = -1;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(wrap.current);

    function tick() {
      raf = 0;
      if (!visible) return;
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      vel += (dy - vel) * 0.1;
      if (Math.abs(dy) > 0.5) dir = dy > 0 ? -1 : 1;
      x += dir * (0.55 + Math.min(Math.abs(vel) * 0.35, 12));
      const half = el.scrollWidth / 2;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      const skew = Math.max(-8, Math.min(8, vel * -0.2));
      el.style.transform = `translate3d(${x}px,0,0) skewX(${skew}deg)`;
      raf = requestAnimationFrame(tick);
    }
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const row = WORDS.map((w, i) => (
    <span key={i} className="flex items-center gap-7 pr-7">
      <span className={i % 2 ? 'font-serif italic font-normal text-bone/70' : ''}>{w}</span>
      <span className="text-signal text-[0.5em]">✦</span>
    </span>
  ));

  return (
    <div ref={wrap} className="relative z-10 py-6 md:py-8 border-y border-line overflow-hidden select-none" aria-hidden="true">
      <div ref={track} className="flex w-max whitespace-nowrap font-display font-bold text-2xl md:text-4xl tracking-tight will-change-transform">
        {row}{row}
      </div>
    </div>
  );
}
