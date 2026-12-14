"use client";

import { useEffect, useRef } from "react";

/**
 * A field of pixels that light up around the cursor. Clicking sends a ripple.
 * Pauses when off-screen or when the tab is hidden.
 */
export function PixelField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const GAP = 22;
    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    const ripples: { x: number; y: number; t: number }[] = [];
    let raf = 0;
    let visible = true;
    let start = performance.now();

    // Colour depends only on the energy `e`, so build the fill styles once instead of
    // formatting thousands of rgba() strings every frame (lime near the cursor, faint paper elsewhere).
    const LEVELS = 64;
    const E_MAX = 1.1; // past this both the hue and the alpha are clamped
    const PALETTE = Array.from({ length: LEVELS }, (_, k) => {
      const e = (k / (LEVELS - 1)) * E_MAX;
      const hot = Math.min(1, e);
      const r = Math.round(244 + (200 - 244) * hot);
      const g = Math.round(241 + (255 - 241) * hot);
      const b = Math.round(234 + (46 - 234) * hot);
      return `rgba(${r},${g},${b},${Math.min(0.9, 0.08 + e * 0.75)})`;
    });

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1;
      rows = Math.ceil(h / GAP) + 1;
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.18;
      mouse.y += (mouse.ty - mouse.y) * 0.18;
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(260, Math.max(160, w * 0.18));
      for (let i = 0; i < cols; i++) {
        const x = i * GAP + (GAP / 2) * 0;
        for (let j = 0; j < rows; j++) {
          const y = j * GAP;
          // ambient diagonal wave
          const wave = reduce ? 0 : (Math.sin(i * 0.35 + j * 0.25 - t * 1.4) + 1) * 0.5;
          let e = wave * 0.12;
          // cursor glow
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const near = mouse.active ? Math.max(0, 1 - d / R) : 0;
          e += near * near * 1.1;
          // ripples
          for (const rp of ripples) {
            const age = (now - rp.t) / 1000;
            const rr = age * 520;
            const rd = Math.abs(Math.hypot(x - rp.x, y - rp.y) - rr);
            if (rd < 28) e += (1 - rd / 28) * Math.max(0, 1 - age / 1.4) * 1.2;
          }
          if (e < 0.04) continue;
          const s = 1.5 + Math.min(1, e) * 3.2;
          ctx.fillStyle = PALETTE[Math.min(LEVELS - 1, Math.round((e / E_MAX) * (LEVELS - 1)))];
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
      for (let k = ripples.length - 1; k >= 0; k--) if (now - ripples[k].t > 1500) ripples.splice(k, 1);
      if (visible) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - r.left;
      mouse.ty = e.clientY - r.top;
      if (!mouse.active) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
      mouse.active = mouse.ty > -50 && mouse.ty < h + 50;
    };
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const y = e.clientY - r.top;
      if (y < 0 || y > h) return;
      ripples.push({ x: e.clientX - r.left, y, t: performance.now() });
    };
    const onLeave = () => (mouse.active = false);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting && !document.hidden;
      if (visible && !was) {
        start = performance.now() - 1000;
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(canvas);
    const onVis = () => {
      const was = visible;
      visible = !document.hidden;
      if (visible && !was) raf = requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
