import { useEffect, useRef, useState } from 'react';

/** Adds `.in` to every [data-reveal] element as it approaches the viewport (including HMR/dynamic mounts). */
export function useReveal(deps = []) {
  useEffect(() => {
    const revealOrObserve = (io, root = document) => {
      const els = Array.from(root.querySelectorAll?.('[data-reveal]:not(.in)') || []);
      if (root.matches?.('[data-reveal]:not(.in)')) els.unshift(root);
      const vh = window.innerHeight;
      els.forEach((el) => {
        if (!io) {
          el.classList.add('in');
          return;
        }
        const r = el.getBoundingClientRect();
        if (r.top < vh + 40 && r.bottom > -40) {
          el.classList.add('in');
        } else {
          io.observe(el);
        }
      });
    };

    if (!('IntersectionObserver' in window)) {
      revealOrObserve(null);
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      }),
      { rootMargin: '0px 0px 40px 0px', threshold: 0.01 },
    );

    revealOrObserve(io);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node.nodeType === 1) revealOrObserve(io, node);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Character-split headline grouped by word so words never break mid-word. */
export function SplitText({ text, className = '', delay = 0, step = 0.035, as: Tag = 'span' }) {
  const words = text.split(' ');
  let idx = 0;
  return (
    <Tag className={`split ${className}`} aria-label={text}>
      {words.map((word, wi) => {
        const chars = Array.from(word).map((ch, ci) => {
          const charIndex = idx++;
          return (
            <span key={ci} className="split-mask" aria-hidden="true">
              <span className="split-char" style={{ transitionDelay: `${delay + charIndex * step}s` }}>
                {ch}
              </span>
            </span>
          );
        });
        idx++;
        return (
          <span key={wi} className="inline-block whitespace-nowrap">
            {chars}
            {wi < words.length - 1 ? '\u00A0' : null}
          </span>
        );
      })}
    </Tag>
  );
}

/** Words light up one by one as the paragraph scrolls through the viewport. */
export function ScrollWords({ text, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll('.sw'));
    let raf = 0, visible = false, last = -1;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * words.length);
      if (n === last) return;
      last = n;
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    };
    const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(update); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) update(); });
    io.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [text]);
  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((w, i) => <span key={i} className="sw">{w} </span>)}
    </p>
  );
}

/** Pulls its child toward the pointer while hovered. */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const onLeave = () => { ref.current.style.transform = ''; };
  return (
    <span ref={ref} className={`magnetic ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </span>
  );
}

/** Live local clock for the given IANA timezone. */
export function LocalTime({ timezone = 'Asia/Kolkata' }) {
  const fmt = () => new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: timezone,
  }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timezone]);
  return <span className="tabular-nums">{t}</span>;
}

/** Cycles through words with a vertical slide. */
export function RoleTicker({ words, interval = 2200 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="ticker" aria-live="polite">
      {words.map((w, k) => (
        <span key={w} className={`ticker-item ${k === i ? 'is-on' : k === (i - 1 + words.length) % words.length ? 'is-out' : ''}`}>
          {w}
        </span>
      ))}
    </span>
  );
}
