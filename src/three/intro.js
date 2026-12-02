// Intro choreography: nanites -> armored hand -> snap -> dust -> face prints in.
// Data: public/assets/intro-data.bin (built by tools/make_intro_data.py).

// Seconds after the loader curtain lifts.
export const T = { assemble: 2.0, snap: 2.75, d0: 2.8, d1: 4.5, g0: 5.5, reveal: 6.3, end: 7.6 };

const cl = (x) => Math.min(1, Math.max(0, x));
const sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const r = (a, b) => a + Math.random() * (b - a);

export async function loadIntroData(count) {
  try {
    const res = await fetch('/assets/intro-data.bin');
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    const [nf, nh] = new Uint32Array(buf, 0, 2);
    if (nf < count || nh < count) return null;
    const v = new Int16Array(buf, 8);
    const face = new Float32Array(count * 3);
    const hand = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) { face[i] = v[i] / 1000; hand[i] = v[nf * 3 + i] / 1000; }
    return { face, hand };
  } catch {
    return null;
  }
}

/** Per-particle drift used when the hand turns to dust (blows up and to the right). */
export function dustVectors(count) {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    out[i * 3] = r(0.6, 3.6);
    out[i * 3 + 1] = r(-0.4, 2.6);
    out[i * 3 + 2] = r(-1.6, 1.6);
  }
  return out;
}

// [time, colA, colC, colB] — cyan nanites, gold/red armor, ember dust, back to bone + signal orange.
const KEYS = [
  [0,    [0.22, 0.84, 1.0], [0.55, 0.75, 1.0], [1.0, 0.76, 0.29]],
  [2.0,  [0.30, 0.80, 1.0], [1.0, 0.76, 0.29], [1.0, 0.95, 0.80]],
  [2.75, [1.0, 0.78, 0.30], [0.95, 0.25, 0.18], [1.0, 0.95, 0.85]],
  [4.5,  [1.0, 0.45, 0.15], [0.90, 0.20, 0.12], [1.0, 0.70, 0.30]],
  [5.5,  [0.30, 0.84, 1.0], [0.55, 0.75, 1.0], [1.0, 0.76, 0.29]],
  [7.6,  [0.957, 0.941, 0.91], [0.957, 0.941, 0.91], [1.0, 0.30, 0.10]],
];
export const FINAL = { A: KEYS[5][1], C: KEYS[5][2], B: KEYS[5][3] };

/** Writes the palette for time t into three Color uniforms. */
export function applyPalette(t, uniforms) {
  let k = 0;
  while (k < KEYS.length - 2 && t >= KEYS[k + 1][0]) k++;
  const [t0, a0, c0, b0] = KEYS[k];
  const [t1, a1, c1, b1] = KEYS[k + 1];
  const u = sm((t - t0) / (t1 - t0));
  const mix = (p, q, col) => col.setRGB(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u);
  mix(a0, a1, uniforms.uColA.value);
  mix(c0, c1, uniforms.uColC.value);
  mix(b0, b1, uniforms.uColB.value);
}

export function introState(t) {
  const s = t - T.snap;
  return {
    a: cl(t / T.assemble),
    d: cl((t - T.d0) / (T.d1 - T.d0)),
    f: cl((t - T.g0) / (T.end - T.g0)),
    shock: s > 0 ? Math.exp(-s * 4.2) * sm(s / 0.05) : 0,
    flash: s > 0 ? Math.exp(-s * 5.5) * sm(s / 0.06) * 0.5 : 0,
  };
}
