"use client";

import { useEffect, useRef } from "react";

const PHOTO =
  "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=2000&q=75&auto=format&fit=crop";
const CELL = 26;
const BASE = 1.3;

export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;

    const tiny = document.createElement("canvas");
    const tctx = tiny.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();

    let W = 0, H = 0, dpr = 1, cols = 0, rows = 0;
    let heat = new Float32Array(0);
    let zoom = BASE, zoomT = BASE, px = 0, py = 0, pxT = 0, pyT = 0;
    let mx = -1e3, my = -1e3, raf = 0, running = false, visible = true, inside = false;
    let disposed = false;

    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      cols = Math.ceil(W / CELL);
      rows = Math.ceil(H / CELL);
      heat = new Float32Array(cols * rows);
      tiny.width = cols;
      tiny.height = rows;
      kick();
    };

    const drawPhoto = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.imageSmoothingEnabled = true;
      const s = Math.max(W / img.width, H / img.height) * zoom;
      const w = img.width * s, h = img.height * s;
      ctx.drawImage(img, (W - w) / 2 + px, (H - h) * 0.62 + py, w, h);
    };

    const frame = () => {
      zoom += (zoomT - zoom) * 0.05;
      px += (pxT - px) * 0.06;
      py += (pyT - py) * 0.06;
      drawPhoto();
      let live = Math.abs(zoomT - zoom) > 0.0005 || Math.abs(pxT - px) > 0.1 || Math.abs(pyT - py) > 0.1;

      if (heat.some((v) => v > 0.01)) {
        tctx.imageSmoothingEnabled = true;
        tctx.drawImage(cv, 0, 0, cols, rows);
        ctx.imageSmoothingEnabled = false;
        ctx.strokeStyle = "#fff";
        ctx.fillStyle = "#fff";
        ctx.lineWidth = 1;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const i = r * cols + c, v = heat[i];
            if (v <= 0.01) { heat[i] = 0; continue; }
            const x = c * CELL, y = r * CELL;
            ctx.globalAlpha = Math.min(1, v * 1.3);
            ctx.drawImage(tiny, c, r, 1, 1, x, y, CELL, CELL);
            ctx.globalAlpha = v * 0.55;
            ctx.strokeRect(x + 0.5, y + 0.5, CELL - 1, CELL - 1);
            ctx.fillRect(x - 1, y - 1, 2, 2);
            heat[i] = v * 0.94 - 0.004;
          }
        }
        live = true;
      }

      if (live && visible && !disposed) raf = requestAnimationFrame(frame);
      else running = false;
    };

    function kick() {
      if (!running && img.complete && img.naturalWidth && W && !disposed) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    }

    const warm = () => {
      const c0 = Math.floor(mx / CELL), r0 = Math.floor(my / CELL);
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const c = c0 + dc, r = r0 + dr;
          if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
          const v = 1 - Math.hypot(dc, dr) / 2.6;
          if (v <= 0) continue;
          const i = r * cols + c;
          heat[i] = Math.max(heat[i], v);
        }
      }
    };

    const reset = () => { zoomT = BASE; pxT = 0; pyT = 0; kick(); };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = cv.getBoundingClientRect();
      mx = e.clientX - b.left;
      my = e.clientY - b.top;
      const now = mx >= 0 && mx < W && my >= 0 && my < H;
      if (now) {
        zoomT = BASE * 1.08;
        pxT = -(mx / W - 0.5) * 30;
        pyT = -(my / H - 0.5) * 16;
        warm();
        kick();
      } else if (inside) reset();
      inside = now;
    };
    const onLeave = () => { inside = false; reset(); };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
    io.observe(cv);

    img.onload = () => { if (disposed) return; resize(); cv.classList.add("ready"); };
    img.src = PHOTO;

    addEventListener("resize", resize);
    if (!still) {
      addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="hero-bg" aria-hidden>
      <canvas ref={ref} />
    </div>
  );
}
