"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function NotFound() {
  const [n, setN] = useState(9);

  useEffect(() => {
    if (n <= 0) return;
    const t = window.setTimeout(() => setN((v) => v - 1), 1000);
    return () => window.clearTimeout(t);
  }, [n]);

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 text-center">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative">
        <p className="font-pixel text-xs uppercase tracking-[0.3em] text-hot">Error 404</p>
        <motion.h1
          className="mt-6 font-display text-[clamp(3.5rem,14vw,10rem)] font-black uppercase leading-[0.85] text-paper"
          animate={{ x: [0, -3, 3, -1, 0], skewX: [0, 4, -4, 0, 0] }}
          transition={{ duration: 0.4, repeat: Infinity, repeatDelay: 2.2 }}
        >
          Game
          <br />
          over
        </motion.h1>
        <p className="mx-auto mt-6 max-w-md text-paper/60">This level doesn&apos;t exist. Maybe it was a secret area, or maybe it was never built.</p>
        <p className="mt-10 font-pixel text-sm uppercase text-paper/70">
          Continue? <span className="text-4xl text-xp">{n}</span>
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="rounded-xl bg-xp px-6 py-3.5 font-pixel text-xs uppercase text-ink">
            ▶ Continue
          </Link>
          <Link href="/#levels" className="rounded-xl border border-white/15 px-6 py-3.5 font-pixel text-xs uppercase text-paper/80 hover:border-white/40">
            Level select
          </Link>
        </div>
      </div>
    </section>
  );
}
