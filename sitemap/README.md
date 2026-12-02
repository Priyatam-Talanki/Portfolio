# Priyatam Talanki — Portfolio Sitemap & Architecture

This directory documents the complete route structure, 9-stage GPU particle morph engine, and SEO sitemap files for **Priyatam Talanki's Personal Portfolio** (`https://talanki.in/`).

---

## 1. Site Structure & Deep-Link Anchors

The portfolio is an editorial single-page experience over a continuous GPU-accelerated 3D point-cloud sculpture (`16,000` points on desktop, `7,000` on mobile) with zero navigation chrome or framing boxes:

```
https://talanki.in/
│
├── #hero                 → Landing Typography, Live Status, Role Ticker & PT Sculpture
├── #about                → Statement (Scroll-Scrubbed Words), 3D Flip Portrait & 4 Pillars
├── #skills               → Toolkit Matrix (Creative & 3D, Engineering, Tools & Systems)
├── #work / #projects     → Selected Work (Full-Viewport Sculptural Case Showcases)
│   ├── #legal-demystifier   → 01 · Legal Demystifier (AI · Legal Tech)
│   ├── #webwright-studio    → 02 · Webwright Studio (Freelance Studio · Web)
│   └── #swaplyone           → 03 · Swaplyone (Full-Stack · Skill Exchange)
├── #interests            → Fields of Curiosity (Interactive Accordion)
├── #journey / #education → Experience & Academic Timeline
└── #contact              → Direct Copy-Email, Social Channels & Mail Composer
```

---

## 2. 9-Stage 3D GPU Particle Morph Targets

As the visitor scrolls through `[data-morph]` sections, custom GLSL vertex/fragment shaders smoothly morph every point in 3D space while reacting to cursor repulsion and scroll inertia:

| Morph Index | Section / Anchor | 3D Point-Cloud Sculpture | World Placement $(X, Y)$ |
|---|---|---|---|
| `0` | `#hero` | Extruded 3D **PT** Monogram | `(2.5, 0.1)` |
| `1` | `#about` | Breathing **Fibonacci Sphere** | `(-2.9, 0.0)` |
| `2` | `#skills` | Rotating **Wireframe Lattice Cube** | `(2.9, 0.0)` |
| `3` | `#legal-demystifier` | Stacked **Document Pages & Clauses** | `(2.7, 0.0)` |
| `4` | `#webwright-studio` | Architectural **Stepped Tower** | `(2.7, 0.0)` |
| `5` | `#swaplyone` | Interlocked **Torus Exchange Rings** | `(2.7, 0.0)` |
| `6` | `#interests` | Undulating **3D Wave Terrain** | `(0.0, -1.6)` |
| `7` | `#journey` | Rotating **Double Helix** | `(3.0, 0.0)` |
| `8` | `#contact` | **Spiral Galaxy** Disc | `(0.0, -0.2)` |

---

## 3. Selected Work

1. **Legal Demystifier** (`#legal-demystifier`) — *AI · Legal Tech*
   - Simplifies dense legal contracts into plain language, extracting obligations, flagging risky clauses, and answering document-specific questions.
2. **Webwright Studio** (`#webwright-studio`) — *Freelance Studio · Web* (`https://webwright-studio.talanki.in`)
   - Bespoke, high-performance websites for brands with crafted layouts, fluid motion, and fast production builds.
3. **Swaplyone** (`#swaplyone`) — *Full-Stack · Skill Exchange*
   - Peer-to-peer skill exchange platform matching collaborators by complementary skills, interests, and availability.

---

## 4. Direct Channels

- **Email**: `talankipriyatam2006@gmail.com`
- **Freelance Studio**: `https://webwright-studio.talanki.in`
- **GitHub**: [github.com/priyatam-talanki](https://github.com/priyatam-talanki)
- **LinkedIn**: [linkedin.com/in/priyatam-talanki](https://linkedin.com/in/priyatam-talanki)

---

## 5. Files in `sitemap/`

- `sitemap/README.md` — Architectural overview and morph map.
- `sitemap/sitemap.json` — Machine-readable JSON schema of sections, projects, and metadata.
- `sitemap/sitemap.xml` — Search-engine XML sitemap (mirrored at `public/sitemap.xml`).
- `sitemap/sitemap.html` — Visual HTML sitemap (mirrored at `public/sitemap.html`).
