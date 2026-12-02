import { useState } from 'react';
import { interests, journey } from '../data/content';
import { SectionLabel } from './About';

export function Interests() {
  const [open, setOpen] = useState(0);
  return (
    <section id="interests" data-morph="6" className="relative shell section">
      <div className="max-w-[1360px] mx-auto">
        <div data-reveal><SectionLabel n="05" label="Fields of interest" /></div>
        <h2 className="h-section mt-4" data-reveal>
          Where my <span className="font-serif italic font-normal text-bone/70">curiosity</span> lives
        </h2>

        <div className="mt-12 border-t border-line">
          {interests.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.title} className={`field ${isOpen ? 'is-open' : ''}`} data-reveal style={{ '--d': `${i * 0.06}s` }}>
                <button
                  type="button"
                  className="field-head"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  data-cursor={isOpen ? 'CLOSE' : 'OPEN'}
                >
                  <span className="font-mono text-[11px] text-signal w-8 shrink-0">0{i + 1}</span>
                  <span className="field-title">{it.title}</span>
                  <span className="field-plus" aria-hidden="true" />
                </button>
                <div className="field-body">
                  <div className="field-inner">
                    <div className="grid md:grid-cols-12 gap-5 pl-8 md:pl-12 pb-8">
                      <p className="md:col-span-5 text-bone/70 text-sm md:text-base leading-relaxed">{it.desc}</p>
                      <ul className="md:col-span-7 flex flex-wrap gap-2 content-start">
                        {it.points.map((p) => <li key={p} className="tag">{p}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" data-morph="7" className="relative shell section">
      <span id="education" className="sr-only" aria-hidden="true" />
      <div className="max-w-[1360px] mx-auto">
        <div className="lg:w-[58%]">
          <div data-reveal><SectionLabel n="06" label="Journey" /></div>
          <h2 className="h-section mt-4" data-reveal>
            The path <span className="font-serif italic font-normal text-bone/70">so far</span>
          </h2>

          <ol className="mt-12 relative timeline">
            {journey.map((j, i) => (
              <li key={j.title} className="relative pl-9 md:pl-12 pb-10 last:pb-0" data-reveal style={{ '--d': `${i * 0.1}s` }}>
                <span className="timeline-node" />
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">{j.period}</p>
                <h3 className="mt-2 font-display text-lg md:text-2xl font-semibold tracking-tight">{j.title}</h3>
                <p className="mt-0.5 font-serif italic text-base md:text-lg text-bone/70">{j.place}</p>
                <p className="mt-3 text-sm md:text-base text-bone/65 leading-relaxed max-w-[58ch]">{j.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
