import { skills } from '../data/content';
import { SectionLabel } from './About';

export default function Skills() {
  return (
    <section id="skills" data-morph="2" className="relative shell section">
      <div className="max-w-[1360px] mx-auto">
        <div className="lg:w-[62%]">
          <div data-reveal><SectionLabel n="03" label="Toolkit" /></div>
          <h2 className="h-section mt-4" data-reveal>
            What I build <span className="font-serif italic font-normal text-bone/70">with</span>
          </h2>

          <div className="mt-12 space-y-10">
            {skills.map((g, gi) => (
              <div key={g.group} className="grid md:grid-cols-12 gap-5" data-reveal style={{ '--d': `${gi * 0.06}s` }}>
                <h3 className="md:col-span-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ash pt-3">
                  <span className="text-signal mr-2">{String(gi + 1).padStart(2, '0')}</span>{g.group}
                </h3>
                <ul className="md:col-span-8">
                  {g.items.map((s) => (
                    <li key={s.name} className="skill-row" data-cursor="">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm md:text-base font-medium">{s.name}</span>
                        <span className="flex gap-1.5 shrink-0" aria-label={`Level ${s.level} of 4`}>
                          {[1, 2, 3, 4].map((k) => <span key={k} className={`lvl ${k <= s.level ? 'on' : ''}`} />)}
                        </span>
                      </div>
                      <p className="skill-note">{s.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
