"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/data";
import { ShotView, PhoneFrame } from "@/components/project/frames";
import { Reveal, ScrambleText, SectionHeading } from "@/components/fx/motion";
import { useGame } from "@/components/game/game-provider";

const FEATURED = PROJECTS.filter((p) => p.featured);

export function LevelSelect() {
  return (
    <section id="levels" className="relative">
      <div className="hidden lg:block">
        <HorizontalLevels />
      </div>
      <div className="lg:hidden">
        <StackedLevels />
      </div>
    </section>
  );
}

function HorizontalLevels() {
  const ref = useRef<HTMLDivElement>(null);
  const n = FEATURED.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.04, 0.96], ["0%", `-${((n - 1) / n) * 100}%`]);
  const bar = useTransform(scrollYProgress, [0.04, 0.96], [0, 1]);
  const [active, setActive] = useState(0);
  const { sfx } = useGame();

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const p = Math.min(1, Math.max(0, (v - 0.04) / 0.92));
    const a = Math.round(p * (n - 1));
    if (a !== active) {
      setActive(a);
      sfx("hover");
    }
  });

  const accent = FEATURED[active].accent;

  return (
    <div ref={ref} style={{ height: `${n * 90}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* animated backdrop in the active level's colour */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          animate={{ background: `radial-gradient(70% 60% at 70% 55%, ${accent}26, transparent 70%)` }}
          transition={{ duration: 0.8 }}
        />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50 mask-fade-b" />

        {/* header */}
        <div className="container relative z-10 flex items-end justify-between pt-24">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-pixel text-xs text-xp">01</span>
              <span className="h-px w-10 bg-xp/60" />
              <span className="font-pixel text-xs uppercase tracking-[0.2em] text-paper/70">Level select</span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-paper xl:text-5xl">Featured worlds</h2>
          </div>
          <div className="text-right">
            <p className="font-pixel text-xs uppercase text-paper/50">
              World 1-<span className="text-xp">{active + 1}</span> / {n}
            </p>
            <div className="mt-3 flex justify-end gap-1.5">
              {FEATURED.map((p, i) => (
                <span
                  key={p.slug}
                  className="h-1.5 rounded-full transition-all duration-500"
                  style={{ width: i === active ? 28 : 10, background: i === active ? p.accent : "rgba(255,255,255,0.15)" }}
                />
              ))}
            </div>
          </div>
        </div>

        <motion.div style={{ x, width: `${n * 100}%` }} className="absolute inset-y-0 left-0 flex">
          {FEATURED.map((p, i) => (
            <LevelPanel key={p.slug} project={p} index={i} n={n} progress={scrollYProgress} />
          ))}
        </motion.div>

        {/* progress rail */}
        <div className="container absolute inset-x-0 bottom-8 z-10">
          <div className="flex items-center gap-4">
            <span className="font-pixel text-[10px] uppercase text-paper/40">Scroll to travel</span>
            <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.div className="absolute inset-y-0 left-0 w-full origin-left" style={{ scaleX: bar, background: accent }} />
            </div>
            <span className="font-pixel text-[10px] uppercase text-paper/40">{FEATURED[active].title}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LevelPanel({ project: p, index, n, progress }: { project: Project; index: number; n: number; progress: MotionValue<number> }) {
  const step = 0.92 / (n - 1);
  const center = 0.04 + index * step;
  const shift = useTransform(progress, [center - step, center, center + step], [140, 0, -140]);
  const tilt = useTransform(progress, [center - step, center, center + step], [8, 0, -8]);
  const phoneY = useTransform(progress, [center - step, center, center + step], [120, 0, -60]);
  const { sfx } = useGame();
  const url = p.links.live;

  return (
    <div className="relative flex h-full w-full items-center pt-16" style={{ width: `${100 / n}%` }}>
      <span
        className="pointer-events-none absolute left-[4%] top-[16%] select-none font-display text-[22vw] font-black leading-none opacity-[0.05]"
        style={{ WebkitTextStroke: `2px ${p.accent}`, color: "transparent" }}
        aria-hidden
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="container relative grid grid-cols-[1fr_1.3fr] items-center gap-14">
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded px-2 py-1 font-pixel text-[10px] uppercase" style={{ background: p.accent, color: p.inkOnAccent ? "#07070B" : "#fff" }}>
              World 1-{index + 1}
            </span>
            <span className="font-pixel text-[10px] uppercase text-paper/50">
              {p.year} · {p.status}
            </span>
          </div>
          <h3 className="mt-5 font-display text-[clamp(2.6rem,4.6vw,4.8rem)] font-black uppercase leading-[0.9] tracking-tight text-paper">
            {p.title}
          </h3>
          <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-paper/70">{p.tagline}</p>
          <p className="mt-3 text-sm text-paper/45">{p.role}</p>
          {p.metrics.length > 0 && (
            <div className="mt-7 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-5">
              {p.metrics.slice(0, 3).map((m) => (
                <div key={m.label}>
                  <p className="font-display text-xl font-bold" style={{ color: p.accent }}>
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-paper/50">{m.label}</p>
                </div>
              ))}
            </div>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/projects/${p.slug}`}
              onMouseEnter={() => sfx("hover")}
              className="group flex items-center gap-2 rounded-xl px-5 py-3.5 font-semibold transition-transform hover:-translate-y-0.5"
              style={{ background: p.accent, color: p.inkOnAccent ? "#07070B" : "#fff" }}
              data-cursor="Enter"
            >
              <span className="font-pixel text-[11px] uppercase">Enter level</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-3.5 text-sm text-paper/80 transition-colors hover:border-white/40 hover:text-paper"
              >
                {p.liveLabel ?? "Visit live"} <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
        <motion.div style={{ x: shift, rotateY: tilt }} className="relative [perspective:1200px]">
          <Link href={`/projects/${p.slug}`} data-cursor="Play" className="block" tabIndex={-1} aria-hidden>
            {p.cover && <ShotView shot={p.cover} url={url} className="transition-transform duration-700 hover:scale-[1.015]" />}
          </Link>
          {p.phone && (
            <motion.div style={{ y: phoneY }} className="absolute -bottom-10 -left-10 w-[24%] min-w-[130px]">
              <PhoneFrame src={p.phone.src} alt={p.phone.alt} />
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

function StackedLevels() {
  return (
    <div className="container py-24">
      <SectionHeading index="01" kicker="Level select" title="Featured worlds" sub="Six products I'm proudest of. Tap a level to enter." />
      <div className="mt-12 space-y-16">
        {FEATURED.map((p, i) => (
          <Reveal key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="group block">
              <div className="relative">
                <div className="absolute -inset-4 -z-10 rounded-3xl opacity-40 blur-2xl" style={{ background: `radial-gradient(closest-side, ${p.accent}55, transparent)` }} />
                {p.cover && <ShotView shot={p.cover} url={p.links.live} />}
                {p.phone && (
                  <div className="absolute -bottom-6 right-3 w-[28%]">
                    <PhoneFrame src={p.phone.src} alt={p.phone.alt} />
                  </div>
                )}
              </div>
              <div className="mt-8 flex items-center gap-3">
                <span className="rounded px-2 py-1 font-pixel text-[9px] uppercase" style={{ background: p.accent, color: p.inkOnAccent ? "#07070B" : "#fff" }}>
                  World 1-{i + 1}
                </span>
                <span className="font-pixel text-[9px] uppercase text-paper/50">
                  {p.year} · {p.status}
                </span>
              </div>
              <h3 className="mt-3 font-display text-4xl font-black uppercase leading-none tracking-tight text-paper">
                <ScrambleText text={p.title} trigger="view" />
              </h3>
              <p className="mt-3 text-pretty text-paper/65">{p.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-pixel text-[10px] uppercase" style={{ color: p.accent }}>
                Enter level <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
