"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_LABEL, PROJECTS, type Category, type Project } from "@/lib/data";
import { SectionHeading } from "@/components/fx/motion";
import { ML_LAB_LINES, TerminalCover } from "@/components/project/frames";
import { useGame } from "@/components/game/game-provider";

const FILTERS: ("all" | Category)[] = ["all", "web", "mobile", "ai", "game", "business"];

export function AllLevels() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const { sfx } = useGame();
  const list = PROJECTS.filter((p) => filter === "all" || p.categories.includes(filter));

  return (
    <section id="all-levels" className="relative py-24 md:py-32">
      <div className="container">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading index="01b" kicker="All levels" title={`Every level (${PROJECTS.length})`} sub="Games, apps, research and client work, from 2024 to now." />
          <LayoutGroup id="filters">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
              {FILTERS.map((f) => {
                const on = filter === f;
                const count = f === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(f)).length;
                return (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={on}
                    onClick={() => {
                      setFilter(f);
                      sfx("select");
                    }}
                    className={`relative rounded-full px-4 py-2 text-sm transition-colors ${on ? "text-ink" : "text-paper/60 hover:text-paper"}`}
                  >
                    {on && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-xp" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                    <span className="relative">
                      {f === "all" ? "All" : CATEGORY_LABEL[f]} <span className="font-mono text-[10px] opacity-60">{count}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </div>

        <motion.div layout className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.03, ease: [0.22, 1, 0.36, 1] }}
              >
                <LevelCard project={p} n={PROJECTS.findIndex((x) => x.slug === p.slug) + 1} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function LevelCard({ project: p, n }: { project: Project; n: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const { sfx } = useGame();
  const router = useRouter();

  return (
    <motion.a
      ref={ref}
      href={`/projects/${p.slug}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        router.push(`/projects/${p.slug}`);
      }}
      onMouseEnter={() => sfx("hover")}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, ["--acc" as string]: p.accent }}
      className="group relative block h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900 transition-[border-color,box-shadow] duration-300 hover:border-[color:var(--acc)] hover:shadow-[0_20px_60px_-20px_var(--acc)]"
      data-cursor="Enter"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-800">
        {p.cover ? (
          <Image
            src={p.cover.src}
            alt={p.cover.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
          />
        ) : (
          <TerminalCover title="ml-lab" lines={ML_LAB_LINES} className="h-full rounded-none border-0" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded bg-ink/80 px-2 py-1 font-pixel text-[9px] uppercase text-paper/80 backdrop-blur">
          Lv.{String(n).padStart(2, "0")}
        </span>
        <span
          className="absolute right-3 top-3 rounded px-2 py-1 font-pixel text-[9px] uppercase"
          style={{ background: p.accent, color: p.inkOnAccent ? "#07070B" : "#fff" }}
        >
          {p.status}
        </span>
      </div>
      <div className="relative p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-bold leading-tight text-paper">{p.title}</h3>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-paper/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--acc)]" />
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-paper/55">{p.tagline}</p>
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[11px] text-paper/40">{p.year}</span>
          <span className="text-paper/20">·</span>
          {p.categories.map((c) => (
            <span key={c} className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-paper/60">
              {CATEGORY_LABEL[c]}
            </span>
          ))}
        </div>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={{ background: p.accent }} />
    </motion.a>
  );
}
