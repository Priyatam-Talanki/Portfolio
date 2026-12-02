import { useEffect, useRef, useState } from 'react';
import ParticleField from './three/ParticleField';
import Preloader from './ui/Preloader';
import Cursor from './ui/Cursor';
import DynamicIslandNav from './ui/DynamicIslandNav';
import { useReveal } from './ui/motion';
import Hero from './sections/Hero';
import Marquee from './sections/Marquee';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import { Interests, Journey } from './sections/Fields';
import Contact from './sections/Contact';

function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);
  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  useReveal();

  return (
    <>
      <Preloader ready={sceneReady} />
      <ParticleField onReady={() => setSceneReady(true)} />
      <div className="vignette" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <DynamicIslandNav />
      <Cursor />

      <main className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Interests />
        <Journey />
        <Contact />
      </main>
    </>
  );
}
