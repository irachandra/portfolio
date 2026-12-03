import { useEffect, useRef } from "react";

/*
  Hero botanical: a Barnsley fern (iterated function system) rendered as a
  two-ink, 1-bit ordered-dither print. Decorative only.

  Motion, all on one canvas:
    1. On load the fern plots itself in, point by point.
    2. Idle: the dither threshold slowly drifts, so the print grain crawls;
       the second-ink offset drifts by a pixel or two.
    3. For the first ~20 seconds, a thin band of rows occasionally slips
       sideways for a moment; after that the print settles.
  Pauses off-screen and in background tabs; static for prefers-reduced-motion.
*/

const W = 360, H = 440;          // canvas size in CSS px; drawn at devicePixelRatio
const BLOCK = 2;                 // dither cell size in CSS px
const INK = "#2f4f73";           // blue
const INK2 = "#7d2027";          // oxblood offset
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Barnsley fern points, in grid cells, in the order they're generated.
function fernPoints(cols, rows, n) {
  const r = rng(7);
  const pts = new Uint32Array(n);
  const s = (rows / 10.4) * 0.97, rot = 0.1, c = Math.cos(rot), sn = Math.sin(rot);
  let x = 0, y = 0, k = 0;
  for (let i = 0; i < n; i++) {
    const p = r(); let nx, ny;
    if (p < 0.01) { nx = 0; ny = 0.16 * y; }
    else if (p < 0.86) { nx = 0.85 * x + 0.04 * y; ny = -0.04 * x + 0.85 * y + 1.6; }
    else if (p < 0.93) { nx = 0.2 * x - 0.26 * y; ny = 0.23 * x + 0.22 * y + 1.6; }
    else { nx = -0.15 * x + 0.28 * y; ny = 0.26 * x + 0.24 * y + 0.44; }
    x = nx; y = ny;
    const gx = Math.floor(cols * 0.5 + (x * c - y * sn) * s);
    const gy = Math.floor(rows * 0.995 - (x * sn + y * c) * s);
    if (gx >= 0 && gx < cols && gy >= 0 && gy < rows) pts[k++] = gy * cols + gx;
  }
  return pts.subarray(0, k);
}

export default function FernPrint({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr; canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const cols = W / BLOCK, rows = H / BLOCK;
    const pts = fernPoints(cols, rows, 360000);
    const density = new Float32Array(cols * rows);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let plotted = 0, phase = 0, raf = 0, last = 0, visible = true;
    let glitch = null, nextGlitch = 2500, settled = 0; // glitches run only for the first ~20 s, then the print settles
    let maxD = 1;

    function plot(upTo) {
      for (; plotted < upTo; plotted++) density[pts[plotted]] += 1;
      // normalise against the 90th percentile of inked cells, so the dense tip
      // doesn't wash out the fronds
      const vals = [];
      for (let i = 0; i < density.length; i++) if (density[i]) vals.push(density[i]);
      vals.sort((a, b) => a - b);
      maxD = vals.length ? vals[Math.floor(vals.length * 0.9)] : 1;
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      const ox = 3 + Math.sin(t / 2300) * 1.5, oy = 2 + Math.cos(t / 3100) * 1.2;
      const shift = Math.floor(phase) % 16;
      const norm = 1 / Math.log1p(maxD);
      const layer = (color, dx, dy) => {
        ctx.fillStyle = color;
        for (let gy = 0; gy < rows; gy++) {
          let rowShift = 0;
          if (glitch && gy >= glitch.y && gy < glitch.y + glitch.h) rowShift = glitch.dx;
          for (let gx = 0; gx < cols; gx++) {
            const d = density[gy * cols + gx];
            if (!d) continue;
            const a = Math.min(1, Math.log1p(d) * norm * 0.72);
            const th = (BAYER[((gy + (shift >> 2)) % 4) * 4 + ((gx + shift) % 4)] + 0.5) / 16;
            if (a > th * 0.92) ctx.fillRect(gx * BLOCK + dx + rowShift, gy * BLOCK + dy, BLOCK, BLOCK);
          }
        }
      };
      layer(INK2, ox, oy);
      layer(INK, 0, 0);
    }

    if (reduce) {
      plot(pts.length);
      draw(0);
      return;
    }

    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 70) return; // ~14 fps is plenty for print grain
      const dt = last ? t - last : 16;
      last = t;
      if (plotted < pts.length) plot(Math.min(pts.length, plotted + Math.ceil(pts.length / 26)));
      phase += dt / 260;
      nextGlitch -= dt;
      if (glitch && (glitch.ttl -= dt) <= 0) glitch = null;
      if (plotted >= pts.length) settled += dt;
      if (!glitch && nextGlitch <= 0 && plotted >= pts.length && settled < 20000) {
        glitch = { y: Math.floor(Math.random() * rows * 0.8), h: 3 + Math.floor(Math.random() * 9), dx: (Math.random() < 0.5 ? -1 : 1) * (4 + Math.random() * 10), ttl: 140 };
        nextGlitch = 3500 + Math.random() * 4000;
      }
      draw(t);
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    const onVis = () => { visible = !document.hidden; };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className={`fern-print ${className}`} style={{ width: W, height: H }} aria-hidden="true" />;
}
