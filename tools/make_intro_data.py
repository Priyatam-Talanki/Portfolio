"""Builds public/assets/intro-data.bin for the particle intro.

  python tools/make_intro_data.py path/to/your-photo.jpg

Needs: numpy, pillow, scipy.  Photo: front-facing, plain wall behind you, head + shoulders.
Output: face point pool + armored-hand point pool (int16 xyz, world units * 1000).
"""
import sys, struct, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi

N = 16000
rng = np.random.default_rng(7)
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'assets', 'intro-data.bin')


def smooth(a, lo, hi):
    t = np.clip((a - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def face_points(path, height=3.3):
    im = Image.open(path).convert('RGB')
    W, H = im.size
    # head + shoulders crop (relative so any similar selfie works)
    x0, x1, y0, y1 = int(.10 * W), int(.89 * W), int(.145 * H), int(.71 * H)
    im = im.crop((x0, y0, x1, y1))
    a = np.asarray(im).astype(np.float32)
    lum = a @ np.array([.299, .587, .114], np.float32)
    wall = np.median(a[:40].reshape(-1, 3), axis=0)
    dist = np.linalg.norm(a - wall, axis=2)
    fg = (dist > 48) & (lum < 168)
    fg = ndi.binary_opening(fg, iterations=4)
    fg = ndi.binary_closing(fg, iterations=6)
    fg = ndi.binary_fill_holes(fg)
    lab, n = ndi.label(fg)
    if n > 1:
        sizes = ndi.sum(fg, lab, range(1, n + 1))
        fg = lab == (1 + int(np.argmax(sizes)))
    h, w = fg.shape
    yy, xx = np.mgrid[0:h, 0:w]
    fg &= ~((xx < .185 * w) & (yy > .615 * h) & (yy < .86 * h))   # stray cable left of the jaw
    fg = ndi.binary_opening(fg, iterations=3)
    ys, xs = np.where(fg)
    top, bot, left, right = ys.min(), ys.max(), xs.min(), xs.max()

    g = ndi.gaussian_filter(lum, 1.2)
    p2, p98 = np.percentile(g[fg], [2, 98])
    base = np.clip((g - p2) / (p98 - p2), 0, 1) ** 0.75
    detail = np.clip(1.7 * (g - ndi.gaussian_filter(g, 28)) / 255, -.35, .35)
    edge = fg & ~ndi.binary_erosion(fg, iterations=5)
    tone = np.clip(.10 + .62 * base + 1.5 * detail + .5 * edge, .04, 1.0)
    fade = 1 - smooth(yy, top + .72 * (bot - top), bot)     # shoulders dissolve downward
    dens = tone * fg * fade
    dens = dens / dens.sum()

    idx = rng.choice(dens.size, size=N, p=dens.ravel())
    py, px = np.divmod(idx, w)
    px = px + rng.random(N); py = py + rng.random(N)
    s = height / (bot - top)
    cx = (left + right) / 2
    cy = top + .46 * (bot - top)
    X = (px - cx) * s
    Y = -(py - cy) * s
    t = tone.ravel()[idx]
    dome = .42 * np.sqrt(np.clip(1 - (X / 1.55) ** 2 - (Y / 2.0) ** 2, 0, 1))
    Z = dome + (t - .5) * .16 + rng.normal(0, .012, N)
    prev = np.zeros((h, w), np.uint8)
    return np.stack([X, Y, Z], 1), fg


def hand_points(count=N):
    S = 1000
    base = Image.new('L', (S, S + 120), 0)
    d = ImageDraw.Draw(base)

    def cap(pts, wd):
        d.line(pts, fill=255, width=wd, joint='curve')
        r = wd / 2
        for (x, y) in (pts[0], pts[-1]):
            d.ellipse([x - r, y - r, x + r, y + r], fill=255)

    # forearm + armored cuff
    d.polygon([(330, 1120), (680, 1120), (640, 800), (400, 800)], fill=255)
    d.polygon([(380, 820), (655, 820), (650, 760), (388, 760)], fill=255)
    # palm / fist block with three curled fingers stacked on the right
    d.ellipse([320, 580, 690, 880], fill=255)
    for box in ([600, 540, 790, 650], [615, 625, 800, 735], [620, 715, 780, 805]):
        d.rounded_rectangle(box, radius=48, fill=255)
    # thumb + middle finger rise and press together (the snap)
    cap([(395, 650), (330, 530), (360, 400), (450, 320), (540, 300)], 74)
    cap([(505, 610), (520, 470), (560, 380), (560, 300)], 70)
    # armor plate gaps across forearm + finger joints
    gaps = Image.new('L', base.size, 0)
    g = ImageDraw.Draw(gaps)
    for y in (880, 960, 1040):
        g.line([(300, y), (720, y - 10)], fill=255, width=9)
    for (x, y) in ((345, 470), (520, 470)):
        g.ellipse([x - 40, y - 6, x + 40, y + 6], fill=255)
    m = np.asarray(base).astype(np.float32) / 255 * (1 - np.asarray(gaps) / 255)
    inside = m > .5
    edge = inside & ~ndi.binary_erosion(inside, iterations=4)
    ey, ex = np.where(edge); fy, fx = np.where(inside & ~edge)
    k = int(count * .6)
    ei = rng.integers(0, len(ex), k); fi = rng.integers(0, len(fx), count - k)
    px = np.concatenate([ex[ei], fx[fi]]) + rng.random(count)
    py = np.concatenate([ey[ei], fy[fi]]) + rng.random(count)
    s = 3.3 / 1000
    X = (px - 540) * s
    Y = -(py - 600) * s
    Z = np.concatenate([rng.uniform(-.14, .14, k), rng.choice([-1, 1], count - k) * .14]) + rng.normal(0, .01, count)
    perm = rng.permutation(count)
    return np.stack([X, Y, Z], 1)[perm], inside


def scatter_png(pts, name, scale=140, size=(560, 560)):
    im = Image.new('RGB', size, (10, 10, 11))
    px = im.load()
    for x, y, z in pts:
        i, j = int(size[0] / 2 + x * scale), int(size[1] / 2 - y * scale)
        if 0 <= i < size[0] and 0 <= j < size[1]:
            px[i, j] = (240, 232, 220)
    im.save(name)


if __name__ == '__main__':
    photo = sys.argv[1]
    f, mask = face_points(photo)
    hnd, hmask = hand_points()
    to16 = lambda p: np.round(p * 1000).astype('<i2').tobytes()
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'wb') as fh:
        fh.write(struct.pack('<II', N, N)); fh.write(to16(f)); fh.write(to16(hnd))
    print('wrote', os.path.getsize(OUT), 'bytes')
    if len(sys.argv) > 2:
        scatter_png(f, sys.argv[2] + '_face.png'); scatter_png(hnd, sys.argv[2] + '_hand.png')
        Image.fromarray((mask * 255).astype(np.uint8)).save(sys.argv[2] + '_mask.png')
