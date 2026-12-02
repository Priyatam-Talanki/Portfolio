import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  textShape, sphereShape, latticeShape, documentShape, towerShape,
  linkShape, terrainShape, helixShape, galaxyShape,
} from './shapes';

const TAU = Math.PI * 2;

// Desktop (x, y, s, o) places sculptures beside copy; mobile (mx, my, ms, mo)
// keeps Hero PT in its dedicated upper stage above the name and softens inner sections.
const SCENES = [
  { x: 2.55, y: 0.08, s: 1.0,  o: 0.98, mx: 0,    my: 1.48, ms: 0.52, mo: 0.92, rx: 0,    spin: 0    }, // 0 hero — PT monogram
  { x: -2.9, y: 0,    s: 0.98, o: 0.92, mx: 0.45, my: 1.35, ms: 0.46, mo: 0.28, rx: 0.2,  spin: 0.12 }, // 1 about — sphere
  { x: 2.9,  y: 0,    s: 0.95, o: 0.85, mx: 0.5,  my: 1.35, ms: 0.46, mo: 0.28, rx: 0.5,  spin: 0.16 }, // 2 skills — lattice
  { x: 2.75, y: 0,    s: 0.95, o: 0.96, mx: 0.48, my: 1.38, ms: 0.46, mo: 0.32, rx: 0.1,  spin: 0    }, // 3 Legal Demystifier — pages
  { x: 2.75, y: 0,    s: 0.98, o: 0.96, mx: 0.48, my: 1.35, ms: 0.48, mo: 0.32, rx: 0.35, spin: 0.18 }, // 4 Webwright — tower
  { x: 2.75, y: 0,    s: 1.08, o: 0.96, mx: 0.48, my: 1.38, ms: 0.5,  mo: 0.32, rx: 0.3,  spin: 0.22 }, // 5 Swaplyone — linked rings
  { x: 0,    y: -1.6, s: 1.05, o: 0.75, mx: 0,    my: -1.7, ms: 0.62, mo: 0.3,  rx: 0.55, spin: 0.04 }, // 6 interests — terrain
  { x: 3.0,  y: 0,    s: 0.95, o: 0.9,  mx: 0.55, my: 1.25, ms: 0.46, mo: 0.28, rx: 0.15, spin: 0.25 }, // 7 journey — helix
  { x: 0,    y: -0.2, s: 1.12, o: 0.82, mx: 0,    my: 1.45, ms: 0.52, mo: 0.28, rx: 0.95, spin: 0.08 }, // 8 contact — galaxy
];

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uW[9];
  uniform vec3  uMouse;
  uniform float uTurb;
  uniform float uSize;
  uniform float uPR;
  attribute vec3 aS1; attribute vec3 aS2; attribute vec3 aS3; attribute vec3 aS4;
  attribute vec3 aS5; attribute vec3 aS6; attribute vec3 aS7; attribute vec3 aS8;
  attribute vec3 aRand;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    vec3 p = position * uW[0] + aS1 * uW[1] + aS2 * uW[2] + aS3 * uW[3] + aS4 * uW[4]
           + aS5 * uW[5] + aS6 * uW[6] + aS7 * uW[7] + aS8 * uW[8];
    float sum = uW[0] + uW[1] + uW[2] + uW[3] + uW[4] + uW[5] + uW[6] + uW[7] + uW[8];
    p /= max(sum, 0.0001);

    // Subtle micro-breathing when settled + dynamic scatter only during morph transitions
    float t = uTime * 0.45;
    vec3 drift = vec3(
      sin(t + aRand.x * 6.283 + p.y * 1.4),
      cos(t * 0.9 + aRand.y * 6.283 + p.x * 1.2),
      sin(t * 0.7 + aRand.z * 6.283 + p.z * 1.1)
    );
    p += drift * (0.008 + uTurb * 0.78 * aRand.x);

    vec4 world = modelMatrix * vec4(p, 1.0);

    // Cursor repulsion in world space
    vec2 d = world.xy - uMouse.xy;
    float dist = length(d);
    float force = smoothstep(1.25, 0.0, dist) * uMouse.z;
    world.xy += (d / max(dist, 0.0001)) * force * 0.55;
    world.z  += force * 0.45;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = max(1.5, uSize * (0.72 + aRand.y * 0.46) * uPR / -mv.z);

    vAlpha = 0.58 + 0.42 * aRand.z;
    vHeat  = clamp(force * 1.65 + step(0.965, aRand.x), 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  uniform vec3  uColA;
  uniform vec3  uColB;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vHeat;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    if (d > 1.0) discard;
    // Crisp crystalline granule: sharp bright core, tight anti-aliased edge, no muddy halo
    float core = smoothstep(1.0, 0.42, d);
    float pin  = smoothstep(0.45, 0.0, d);
    float alpha = (core * 0.62 + pin * 0.38) * vAlpha * uOpacity;
    vec3 col = mix(uColA, uColB, vHeat) + pin * 0.14;
    gl_FragColor = vec4(col, alpha);
  }
`;

export default function ParticleField({ onReady }) {
  const mountRef = useRef(null);
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    let disposed = false;
    let raf = 0;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = () => window.innerWidth < 900;
    const count = isMobile() ? 8500 : 16000;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      readyRef.current?.();
      return undefined;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 50);
    camera.position.set(0, 0, 7.5);

    const uniforms = {
      uTime: { value: 0 },
      uW: { value: [1, 0, 0, 0, 0, 0, 0, 0, 0] },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uTurb: { value: 1 },
      uSize: { value: isMobile() ? 14.5 : 16.5 },
      uPR: { value: renderer.getPixelRatio() },
      uColA: { value: new THREE.Color('#f4f0e8') },
      uColB: { value: new THREE.Color('#ff4d1a') },
      uOpacity: { value: 0 },
    };

    const group = new THREE.Group();
    scene.add(group);

    const initMob = isMobile();
    group.position.set(initMob ? SCENES[0].mx : SCENES[0].x, initMob ? SCENES[0].my : SCENES[0].y, 0);
    group.scale.setScalar(initMob ? SCENES[0].ms : SCENES[0].s);

    const state = {
      target: 0,
      mouse: new THREE.Vector2(0, 0),
      mouseActive: 0,
      spin: 0,
      tilt: new THREE.Vector2(),
      lastY: window.scrollY,
      vel: 0,
      sections: [],
    };

    const refreshSections = () => {
      state.sections = Array.from(document.querySelectorAll('[data-morph]'));
    };

    const pickTarget = () => {
      if (!state.sections.length || !state.sections.every((s) => s.isConnected)) {
        refreshSections();
      }
      const mid = window.innerHeight * 0.5;
      for (const el of state.sections) {
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          state.target = Number(el.dataset.morph) || 0;
          return;
        }
      }
    };

    const build = async () => {
      try {
        await Promise.race([
          document.fonts.load('800 380px Syne'),
          new Promise((res) => setTimeout(res, 1500)),
        ]);
      } catch { /* fall back to system font */ }
      if (disposed) return;

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(textShape(count, 'PT'), 3));
      const gens = [sphereShape, latticeShape, documentShape, towerShape, linkShape, terrainShape, helixShape, galaxyShape];
      gens.forEach((g, i) => geo.setAttribute(`aS${i + 1}`, new THREE.BufferAttribute(g(count), 3)));
      const rnd = new Float32Array(count * 3);
      for (let i = 0; i < rnd.length; i++) rnd[i] = Math.random();
      geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 3));

      const mat = new THREE.ShaderMaterial({
        uniforms, vertexShader: vertex, fragmentShader: fragment,
        transparent: true, depthWrite: false, blending: THREE.NormalBlending,
      });
      const points = new THREE.Points(geo, mat);
      points.frustumCulled = false;
      group.add(points);

      refreshSections();
      pickTarget();
      readyRef.current?.();
      loop();
    };

    const clock = new THREE.Clock();
    const ndc = new THREE.Vector3();
    const dir = new THREE.Vector3();

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const time = clock.elapsedTime;
      uniforms.uTime.value = reduced ? time * 0.3 : time;

      // Morph weights
      const k = 1 - Math.exp(-dt * 2.8);
      const w = uniforms.uW.value;
      let maxW = 0;
      for (let i = 0; i < w.length; i++) {
        w[i] += ((i === state.target ? 1 : 0) - w[i]) * k;
        if (w[i] > maxW) maxW = w[i];
      }
      uniforms.uTurb.value += ((1 - maxW) * 1.25 - uniforms.uTurb.value) * k * 2.2;

      // Placement (dedicated non-overlapping coordinates for mobile vs desktop)
      const cfg = SCENES[state.target];
      const mob = isMobile();
      const tx = mob ? cfg.mx : cfg.x;
      const ty = mob ? cfg.my : cfg.y;
      const ts = mob ? cfg.ms : cfg.s;
      const to = mob ? cfg.mo : cfg.o;
      const kp = 1 - Math.exp(-dt * 2.4);
      group.position.x += (tx - group.position.x) * kp;
      group.position.y += (ty - group.position.y) * kp;
      const sc = group.scale.x + (ts - group.scale.x) * kp;
      group.scale.setScalar(sc);
      uniforms.uOpacity.value += (to - uniforms.uOpacity.value) * kp;

      // Rotation: spin, scroll inertia, pointer tilt
      state.vel += ((window.scrollY - state.lastY) - state.vel) * 0.2;
      state.lastY = window.scrollY;
      if (cfg.spin > 0) {
        state.spin += dt * cfg.spin + state.vel * 0.0005;
      } else {
        const home = Math.round(state.spin / TAU) * TAU;
        state.spin += (home - state.spin) * kp;
      }
      state.tilt.x += (state.mouse.y * 0.16 - state.tilt.x) * 0.05;
      state.tilt.y += (state.mouse.x * 0.26 - state.tilt.y) * 0.05;
      const sway = cfg.spin === 0 ? Math.sin(time * 0.35) * 0.1 : 0;
      group.rotation.y = state.spin + state.tilt.y + sway;
      group.rotation.x += (cfg.rx + state.tilt.x - group.rotation.x) * kp;

      // Cursor in world space (plane z = 0)
      ndc.set(state.mouse.x, state.mouse.y, 0.5).unproject(camera);
      dir.copy(ndc).sub(camera.position).normalize();
      const dist = -camera.position.z / dir.z;
      const m = uniforms.uMouse.value;
      m.x = camera.position.x + dir.x * dist;
      m.y = camera.position.y + dir.y * dist;
      m.z += (state.mouseActive - m.z) * 0.08;

      renderer.render(scene, camera);
    };

    const onPointer = (e) => {
      state.mouse.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      state.mouseActive = e.pointerType === 'mouse' ? 1 : 0;
    };
    const onLeave = () => { state.mouseActive = 0; };
    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => { scrollRaf = 0; pickTarget(); });
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uPR.value = renderer.getPixelRatio();
      uniforms.uSize.value = isMobile() ? 14.5 : 16.5;
      refreshSections();
      pickTarget();
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    build();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      group.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />;
}
