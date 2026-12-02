// Crisp point-cloud shape generators. Every generator returns a Float32Array of
// `count * 3` positions so all shapes morph point-for-point on the GPU.

const TAU = Math.PI * 2;
const r = (a, b) => a + Math.random() * (b - a);

/** Extruded 3D text with razor-sharp edge contours and clean front/back faces. */
export function textShape(count, text = 'PT', width = 4.3) {
  const W = 1000, H = 460;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 380px Syne, "Arial Black", sans-serif';
  ctx.fillText(text, W / 2, H / 2 + 10);

  const data = ctx.getImageData(0, 0, W, H).data;
  const inside = (x, y) => x >= 0 && x < W && y >= 0 && y < H && data[(y * W + x) * 4 + 3] > 140;

  const edgePts = [];
  const fillPts = [];
  for (let y = 2; y < H - 2; y += 2) {
    for (let x = 2; x < W - 2; x += 2) {
      if (!inside(x, y)) continue;
      const isEdge = !inside(x - 3, y) || !inside(x + 3, y) || !inside(x, y - 3) || !inside(x, y + 3);
      if (isEdge) edgePts.push(x, y);
      else if ((x + y) % 4 === 0) fillPts.push(x, y);
    }
  }

  const out = new Float32Array(count * 3);
  const s = width / W;
  const nEdge = edgePts.length / 2;
  const nFill = fillPts.length / 2;
  const depth = 0.16;

  for (let i = 0; i < count; i++) {
    if (!nEdge && !nFill) {
      out[i * 3] = r(-2, 2); out[i * 3 + 1] = r(-1, 1); out[i * 3 + 2] = 0;
      continue;
    }
    const useEdge = nEdge > 0 && (Math.random() < 0.58 || !nFill);
    if (useEdge) {
      const k = (Math.random() * nEdge) | 0;
      out[i * 3]     = (edgePts[k * 2] - W / 2) * s + r(-0.004, 0.004);
      out[i * 3 + 1] = -(edgePts[k * 2 + 1] - H / 2) * s + r(-0.004, 0.004);
      out[i * 3 + 2] = r(-depth, depth);
    } else {
      const k = (Math.random() * nFill) | 0;
      const front = Math.random() < 0.5 ? 1 : -1;
      out[i * 3]     = (fillPts[k * 2] - W / 2) * s + r(-0.005, 0.005);
      out[i * 3 + 1] = -(fillPts[k * 2 + 1] - H / 2) * s + r(-0.005, 0.005);
      out[i * 3 + 2] = front * depth + r(-0.01, 0.01);
    }
  }
  return out;
}

/** Dual concentric Fibonacci shells — crisp geometric spiral pattern. */
export function sphereShape(count, radius = 1.85) {
  const out = new Float32Array(count * 3);
  const g = Math.PI * (3 - Math.sqrt(5));
  const outerCount = Math.floor(count * 0.82);
  for (let i = 0; i < count; i++) {
    const isOuter = i < outerCount;
    const idx = isOuter ? i : i - outerCount;
    const total = isOuter ? outerCount : count - outerCount;
    const rr = isOuter ? radius : radius * 0.52;
    const y = 1 - (idx / Math.max(1, total - 1)) * 2;
    const rad = Math.sqrt(Math.max(0, 1 - y * y));
    const th = g * idx;
    out[i * 3]     = Math.cos(th) * rad * rr;
    out[i * 3 + 1] = y * rr;
    out[i * 3 + 2] = Math.sin(th) * rad * rr;
  }
  return out;
}

/** Precision wireframe lattice cube along crisp grid beams. */
export function latticeShape(count, size = 1.68, steps = 4) {
  const out = new Float32Array(count * 3);
  const step = (size * 2) / steps;
  const q = () => -size + Math.round(Math.random() * steps) * step;
  for (let i = 0; i < count; i++) {
    const axis = i % 3;
    const v = [q(), q(), q()];
    v[axis] = r(-size, size);
    out[i * 3] = v[0]; out[i * 3 + 1] = v[1]; out[i * 3 + 2] = v[2];
  }
  return out;
}

/** Crisp stacked contract pages with sharp borders and clean clause lines. */
export function documentShape(count) {
  const out = new Float32Array(count * 3);
  const pages = 3;
  for (let i = 0; i < count; i++) {
    const p = i % pages;
    const front = p === pages - 1;
    let x, y;
    if (Math.random() < 0.36) {
      const side = (Math.random() * 4) | 0;
      x = side < 2 ? r(-1.22, 1.22) : (side === 2 ? -1.22 : 1.22);
      y = side < 2 ? (side === 0 ? 1.62 : -1.62) : r(-1.62, 1.62);
    } else {
      const row = (Math.random() * 12) | 0;
      y = 1.28 - row * 0.22;
      const len = front ? 0.65 + ((row * 37) % 10) / 10 * 1.35 : 2.05;
      x = -1.0 + Math.random() * len;
    }
    const off = (p - (pages - 1)) * 0.26;
    out[i * 3]     = x + off * 0.55;
    out[i * 3 + 1] = y - off * 0.38;
    out[i * 3 + 2] = off * 1.35;
  }
  return out;
}

/** Architectural stepped tower with sharp structural edges & facade grid. */
export function towerShape(count) {
  const out = new Float32Array(count * 3);
  const tiers = [
    { w: 1.75, h: 0.68, y: -1.42 },
    { w: 1.32, h: 0.74, y: -0.71 },
    { w: 0.94, h: 0.80, y:  0.06 },
    { w: 0.56, h: 0.86, y:  0.89 },
  ];
  for (let i = 0; i < count; i++) {
    const t = tiers[i % tiers.length];
    const hh = t.h / 2;
    let x, y, z;
    if (Math.random() < 0.68) {
      // 12 crisp structural edges of the box tier
      const edge = (Math.random() * 12) | 0;
      const s1 = edge & 1 ? 1 : -1;
      const s2 = edge & 2 ? 1 : -1;
      if (edge < 4) { x = r(-t.w, t.w); y = s1 * hh; z = s2 * t.w; }
      else if (edge < 8) { x = s1 * t.w; y = s2 * hh; z = r(-t.w, t.w); }
      else { x = s1 * t.w; y = r(-hh, hh); z = s2 * t.w; }
    } else {
      // Clean architectural column ribs on facades
      const cols = 6;
      const colPos = -t.w + (Math.round(Math.random() * cols) / cols) * (t.w * 2);
      const side = (Math.random() * 4) | 0;
      y = r(-hh, hh);
      if (side === 0) { x = colPos; z = t.w; }
      else if (side === 1) { x = colPos; z = -t.w; }
      else if (side === 2) { x = t.w; z = colPos; }
      else { x = -t.w; z = colPos; }
    }
    out[i * 3] = x * 0.88;
    out[i * 3 + 1] = (y + t.y) * 1.04;
    out[i * 3 + 2] = z * 0.88;
  }
  return out;
}

/** Two crisp surface-shell interlocked torus rings — Swaplyone. */
export function linkShape(count) {
  const out = new Float32Array(count * 3);
  const R = 1.15, tube = 0.21;
  for (let i = 0; i < count; i++) {
    const second = i % 2 === 1;
    const u = (i / count) * TAU * 47;
    const v = ((i * 1.6180339) % 1) * TAU;
    let x = (R + tube * Math.cos(v)) * Math.cos(u);
    let y = (R + tube * Math.cos(v)) * Math.sin(u);
    let z = tube * Math.sin(v);
    if (second) { const tmp = y; y = z; z = tmp; x += R * 0.92; }
    else { x -= R * 0.52; }
    out[i * 3] = x - 0.18; out[i * 3 + 1] = y; out[i * 3 + 2] = z;
  }
  return out;
}

/** Ordered topographic wave grid — clean undulating 3D matrix. */
export function terrainShape(count) {
  const out = new Float32Array(count * 3);
  const cols = Math.max(1, Math.round(Math.sqrt(count * (9 / 5.2))));
  const rows = Math.max(1, Math.ceil(count / cols));
  for (let i = 0; i < count; i++) {
    const cx = i % cols;
    const cz = (i / cols) | 0;
    const x = -4.4 + (cx / Math.max(1, cols - 1)) * 8.8;
    const z = -2.5 + (cz / Math.max(1, rows - 1)) * 5.0;
    const y = Math.sin(x * 1.15) * 0.36 + Math.cos(z * 1.7 + x * 0.55) * 0.28;
    out[i * 3] = x; out[i * 3 + 1] = y; out[i * 3 + 2] = z;
  }
  return out;
}

/** Precision double helix with clean strands and quantized rungs. */
export function helixShape(count) {
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const t = i / count;
    const a = t * TAU * 3;
    if (i % 5 === 0) {
      const k = Math.round(t * 28) / 28;
      const aa = k * TAU * 3;
      const s = r(-1, 1);
      out[i * 3]     = Math.cos(aa) * 0.96 * s;
      out[i * 3 + 1] = (k - 0.5) * 4.5;
      out[i * 3 + 2] = Math.sin(aa) * 0.96 * s;
    } else {
      const ph = i % 2 === 0 ? 0 : Math.PI;
      out[i * 3]     = Math.cos(a + ph) * 0.96 + r(-0.02, 0.02);
      out[i * 3 + 1] = (t - 0.5) * 4.5;
      out[i * 3 + 2] = Math.sin(a + ph) * 0.96 + r(-0.02, 0.02);
    }
  }
  return out;
}

/** Crisp logarithmic spiral galaxy disc — Contact. */
export function galaxyShape(count) {
  const out = new Float32Array(count * 3);
  const arms = 3;
  for (let i = 0; i < count; i++) {
    const rad = Math.pow(Math.random(), 1.5) * 3.5 + 0.1;
    const arm = (i % arms) / arms * TAU;
    const spin = rad * 1.35;
    const sp = 0.22 * Math.pow(Math.random(), 2.2) * (Math.random() < 0.5 ? -1 : 1) * (1 + rad * 0.15);
    out[i * 3]     = Math.cos(arm + spin) * rad + sp;
    out[i * 3 + 1] = r(-0.035, 0.035) * (3.6 - rad);
    out[i * 3 + 2] = Math.sin(arm + spin) * rad + sp;
  }
  return out;
}
