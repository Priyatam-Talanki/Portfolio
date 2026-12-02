import { profile } from '../data/content';
import { SplitText, RoleTicker, Magnetic, LocalTime } from '../ui/motion';

export default function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" data-morph="0" className="relative min-h-[100svh] flex flex-col justify-end pb-8 md:pb-12 pt-20 md:pt-28 shell">
      {/* Dedicated unobstructed top stage on mobile (<900px) so the 3D PT sculpture floats cleanly above the name */}
      <div className="h-[34svh] min-h-[195px] lg:hidden shrink-0 pointer-events-none" aria-hidden="true" />

      <div className="max-w-[1360px] w-full mx-auto relative hero-mobile-shield">
        <p className="eyebrow hero-in" style={{ '--d': '0.1s' }}>
          <span className="dot-live" /> Portfolio · {new Date().getFullYear()} — Open to work
        </p>

        <h1 className="mt-4 md:mt-5 leading-[0.94] tracking-[-0.035em]">
          <SplitText
            text={profile.first}
            className="block font-display font-extrabold text-[clamp(2.2rem,6vw,4.9rem)] hero-split"
            delay={0.15}
          />
          <SplitText
            text={profile.last}
            className="block font-serif italic font-normal text-[clamp(2.3rem,6.3vw,5.1rem)] md:pl-12 text-bone/90 hero-split"
            delay={0.42}
          />
        </h1>

        <div className="mt-7 md:mt-8 grid md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-6 lg:col-span-5 hero-in" style={{ '--d': '0.85s' }}>
            <p className="text-sm md:text-base text-bone/80 leading-relaxed text-balance">{profile.intro}</p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ash flex items-center gap-3">
              <span className="w-7 h-px bg-signal shrink-0" />
              <RoleTicker words={profile.roles} />
            </p>
          </div>

          <div className="md:col-span-6 lg:col-span-7 flex flex-wrap gap-3 md:justify-end hero-in" style={{ '--d': '1s' }}>
            <Magnetic>
              <button type="button" onClick={() => go('work')} className="btn btn-solid" data-cursor="VIEW">
                <span>Selected work</span><span className="btn-arrow">↓</span>
              </button>
            </Magnetic>
            <Magnetic>
              <button type="button" onClick={() => go('contact')} className="btn btn-ghost" data-cursor="SAY HI">
                <span>Get in touch</span><span className="btn-arrow">→</span>
              </button>
            </Magnetic>
          </div>
        </div>

        <div className="mt-9 md:mt-10 pt-4 border-t border-line flex flex-wrap justify-between gap-4 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-ash hero-in" style={{ '--d': '1.15s' }}>
          <span>Based in {profile.location}</span>
          <span>Local time <span className="text-bone"><LocalTime timezone={profile.timezone} /></span> IST</span>
          <span className="scroll-cue">Scroll <span className="scroll-cue-line" /></span>
        </div>
      </div>
    </section>
  );
}
