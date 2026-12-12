// ============================================================
// PixelFace: a portrait whose right side dissolves into violet
// "synthetic" pixels that drift away, with a slow scan line.
// Canvas 2D only. It never reads pixels back (no getImageData), so it
// also works with an image served from another domain. Static frame
// for reduced motion.
// ============================================================
import { useEffect, useRef } from "react";

const BG = "#ffffff";
const TINTS = ["#8814d6", "#5b3df5", "#e64db3", "#6a12b8", "#a855f7"];

type Props = { srcs: string[]; className?: string; label?: string };

export default function PixelFace({ srcs, className = "", label = "Portrait of a fictional person breaking into synthetic pixels" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, cell = 10, cols = 0, rows = 0;
    let img: HTMLImageElement | null = null;
    let raf = 0, visible = true;
    const t0 = performance.now();
    let seeds = new Float32Array(0);
    const fine = document.createElement("canvas");   // one pixel per cell
    const photo = document.createElement("canvas");  // full-res cover-cropped photo

    const cover = (c: CanvasRenderingContext2D, w: number, h: number) => {
      if (!img) return;
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
      c.fillStyle = BG; c.fillRect(0, 0, w, h);
      c.drawImage(img, (w - dw) / 2, (h - dh) * 0.35, dw, dh);
    };

    const layout = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      if (!W || !H) return;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = W < 380 ? 7 : W < 520 ? 9 : 11;
      cols = Math.ceil(W / cell); rows = Math.ceil(H / cell);
      seeds = new Float32Array(cols * rows);
      let s = 987654321;
      for (let i = 0; i < seeds.length; i++) { s = (s * 1664525 + 1013904223) >>> 0; seeds[i] = s / 4294967296; }
      if (!img) return;
      photo.width = Math.round(W * dpr); photo.height = Math.round(H * dpr);
      const pc = photo.getContext("2d")!; pc.setTransform(dpr, 0, 0, dpr, 0, 0); cover(pc, W, H);
      fine.width = cols; fine.height = rows;
      const fc = fine.getContext("2d")!; fc.imageSmoothingQuality = "high"; fc.drawImage(photo, 0, 0, cols, rows);
      draw(reduce ? 3 : (performance.now() - t0) / 1000);
    };

    const draw = (t: number) => {
      if (!img || !cols) return;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(photo, 0, 0, W, H);
      ctx.imageSmoothingEnabled = false;
      const front = 0.6 + Math.sin(t * 0.4) * 0.04;

      // 0) violet glow behind the dissolving side
      const glow = ctx.createRadialGradient(W * 0.82, H * 0.45, 0, W * 0.82, H * 0.45, W * 0.55);
      glow.addColorStop(0, "rgba(91,61,245,0.18)"); glow.addColorStop(1, "rgba(91,61,245,0)");
      // 1) the dissolving right side
      for (let j = 0; j < rows; j++) {
        const wob = Math.sin(j * 0.11 + t * 0.7) * 0.035;
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i, r = seeds[k];
          const u = i / cols + (r - 0.5) * 0.26 + wob;
          const over = u - front;
          if (over <= 0) continue;
          const x = i * cell, y = j * cell;
          ctx.globalAlpha = 1; ctx.fillStyle = BG; ctx.fillRect(x, y, cell, cell);
          const kk = Math.min(over / 0.42, 1);
          if (kk > 0.9 && r < 0.3) continue;
          const dx = kk * kk * W * 0.14 + Math.sin(t * 0.8 + r * 40) * kk * 4;
          const dy = Math.sin(t * 0.6 + r * 60) * kk * 6;
          const big = r > 0.93 ? 1.8 : 1;
          const size = cell * big * (1 - kk * 0.3);
          ctx.globalAlpha = 1 - kk * 0.4;
          ctx.drawImage(fine, i, j, 1, 1, x + dx, y + dy, size - 1, size - 1);
          // violet / blue wash: more of it the further a pixel has drifted
          ctx.globalAlpha = Math.min(0.95, 0.4 + kk * 0.6) * (r < 0.8 ? 1 : 0.55);
          ctx.fillStyle = TINTS[Math.floor(r * 997) % TINTS.length];
          ctx.fillRect(x + dx, y + dy, size - 1, size - 1);
        }
      }

      ctx.globalAlpha = 1; ctx.fillStyle = glow; ctx.fillRect(W * 0.4, 0, W * 0.6, H);

      // 3) scan line sweeping down the face
      const sy = ((t * 0.12) % 1) * H;
      const grad = ctx.createLinearGradient(0, sy - 30, 0, sy);
      grad.addColorStop(0, "rgba(136,20,214,0)"); grad.addColorStop(1, "rgba(136,20,214,0.22)");
      ctx.globalAlpha = 1; ctx.fillStyle = grad; ctx.fillRect(0, sy - 30, W * 0.75, 30);
      ctx.fillStyle = "rgba(136,20,214,0.55)"; ctx.fillRect(0, sy, W * 0.75, 1);
    };

    const loop = () => { if (visible) draw((performance.now() - t0) / 1000); raf = requestAnimationFrame(loop); };

    // try each source in order: local copy first, hosted copy second
    const load = (i: number) => {
      if (i >= srcs.length) return;
      const im = new Image();
      im.decoding = "async";
      im.onload = () => { img = im; layout(); };
      im.onerror = () => load(i + 1);
      im.src = srcs[i];
    };
    load(0);

    const ro = new ResizeObserver(layout); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(canvas);
    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
    };
  }, [srcs]);

  return <canvas ref={ref} role="img" aria-label={label} className={`block h-full w-full ${className}`} />;
}
