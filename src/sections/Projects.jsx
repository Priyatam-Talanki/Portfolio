import { projects } from '../data/content';
import { SectionLabel } from './About';
import { Magnetic } from '../ui/motion';

const FIG = { 3: 'pages / clauses', 4: 'tiers / build', 5: 'link / exchange' };

export default function Projects() {
  return (
    <section id="work" className="relative">
      <span id="projects" className="sr-only" aria-hidden="true" />
      <div className="shell pt-20 md:pt-28">
        <div className="max-w-[1360px] mx-auto" data-reveal>
          <SectionLabel n="04" label="Selected work" />
          <h2 className="h-section mt-4">
            Three builds, <span className="font-serif italic font-normal text-bone/70">one obsession</span>
          </h2>
        </div>
      </div>

      {projects.map((p, i) => (
        <article key={p.id} id={p.id} data-morph={p.morph} className="relative min-h-[82svh] flex items-center shell py-16 md:py-20">
          <div className="max-w-[1360px] w-full mx-auto">
            <div className="lg:w-[56%]">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ash" data-reveal>
                <span className="text-signal">{String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                <span className="w-8 h-px bg-bone/30" />
                <span>{p.category}</span>
                <span className="text-bone/30">·</span>
                <span>{p.year}</span>
              </div>

              <h3 className="project-title mt-4" data-reveal style={{ '--d': '0.05s' }}>{p.title}</h3>

              <p className="mt-5 text-sm md:text-base text-bone/75 leading-relaxed max-w-[54ch]" data-reveal style={{ '--d': '0.1s' }}>
                {p.summary}
              </p>

              <ul className="mt-6 space-y-2 text-sm" data-reveal style={{ '--d': '0.15s' }}>
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-bone/70">
                    <span className="text-signal font-mono text-xs pt-0.5">→</span>{f}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2" data-reveal style={{ '--d': '0.2s' }}>
                {p.stack.map((s) => <span key={s} className="tag">{s}</span>)}
              </div>

              <div className="mt-8 flex flex-wrap gap-3" data-reveal style={{ '--d': '0.25s' }}>
                {p.demo && (
                  <Magnetic>
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-solid" data-cursor="OPEN">
                      <span>Visit live</span><span className="btn-arrow">↗</span>
                    </a>
                  </Magnetic>
                )}
                {p.code && (
                  <Magnetic>
                    <a href={p.code} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" data-cursor="CODE">
                      <span>Source</span><span className="btn-arrow">↗</span>
                    </a>
                  </Magnetic>
                )}
              </div>
            </div>
          </div>

          <span className="hidden lg:block absolute right-[6vw] bottom-12 font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
            fig. {String(i + 1).padStart(2, '0')} — {FIG[p.morph]}
          </span>
        </article>
      ))}
    </section>
  );
}
