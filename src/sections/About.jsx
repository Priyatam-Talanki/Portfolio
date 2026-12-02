import { about, profile } from '../data/content';
import { ScrollWords } from '../ui/motion';
import PortraitFlip from '../ui/PortraitFlip';

export default function About() {
  return (
    <section id="about" data-morph="1" className="relative shell section">
      <div className="max-w-[1360px] mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-20" data-reveal>
          <SectionLabel n="02" label="About" />
          <div className="mt-8 max-w-[270px] mx-auto lg:mx-0">
            <PortraitFlip photo={profile.photo} avatar={profile.avatar} name={`${profile.first} ${profile.last}`} />
          </div>
        </div>

        <div className="lg:col-span-7">
          <ScrollWords
            text={about.statement}
            className="font-display font-semibold text-xl md:text-2xl lg:text-[1.65rem] leading-[1.35] tracking-[-0.015em]"
          />

          <ul className="mt-14 grid sm:grid-cols-2 gap-x-8">
            {about.pillars.map((p, i) => (
              <li key={p.title} className="pillar" data-reveal style={{ '--d': `${i * 0.08}s` }}>
                <span className="font-mono text-[11px] text-signal">0{i + 1}</span>
                <h3 className="mt-2 font-display text-base md:text-lg font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-sm text-bone/65 leading-relaxed">{p.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SectionLabel({ n, label }) {
  return (
    <p className="eyebrow">
      <span className="text-signal">({n})</span>
      <span className="w-8 h-px bg-bone/30" />
      {label}
    </p>
  );
}
