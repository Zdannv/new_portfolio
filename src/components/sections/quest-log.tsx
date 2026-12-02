"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useScroll, useSpring } from "framer-motion";
import { ChevronDown, Swords } from "lucide-react";
import { getProjectBySlug, QUESTS, type Quest } from "@/lib/data";
import { SectionHeading } from "@/components/fx/motion";
import { useGame } from "@/components/game/game-provider";

const TYPE_STYLE: Record<Quest["type"], { color: string; label: string }> = {
  "Main quest": { color: "#C8FF2E", label: "Main quest" },
  Founder: { color: "#FF4D8D", label: "Founder" },
  "Side quest": { color: "#3DD6FF", label: "Side quest" },
  Guild: { color: "#A98BFF", label: "Guild" },
};

const TABS = ["All", "Main quest", "Founder", "Side quest", "Guild"] as const;

export function QuestLog() {
  const ref = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "-30% 0px -30% 0px" });
  const { unlock, sfx } = useGame();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");

  useEffect(() => {
    if (inView) unlock("explorer");
  }, [inView, unlock]);

  const list = QUESTS.filter((q) => tab === "All" || q.type === tab);

  return (
    <section ref={sectionRef} id="quests" className="relative py-24 md:py-32">
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading index="02" kicker="Quest log" title="Experience" sub="Jobs, businesses, teaching and the guilds I help run." />
          <div className="flex flex-wrap gap-1.5">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTab(t);
                  sfx("select");
                }}
                className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                  tab === t ? "border-transparent bg-paper text-ink" : "border-white/10 text-paper/60 hover:text-paper"
                }`}
                aria-pressed={tab === t}
              >
                {t !== "All" && <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: TYPE_STYLE[t].color }} />}
                {t}
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} className="relative mt-16">
          {/* rail */}
          <div className="absolute bottom-0 left-[11px] top-0 w-[2px] bg-white/[0.07] md:left-[calc(200px+11px)]" />
          <motion.div
            className="absolute left-[11px] top-0 h-full w-[2px] origin-top bg-gradient-to-b from-xp via-sky to-hot md:left-[calc(200px+11px)]"
            style={{ scaleY: line }}
          />
          <ol className="space-y-6">
            <AnimatePresence initial={false} mode="popLayout">
              {list.map((q) => (
                <QuestItem key={q.slug} quest={q} />
              ))}
            </AnimatePresence>
          </ol>
        </div>
      </div>
    </section>
  );
}

function QuestItem({ quest: q }: { quest: Quest }) {
  const [open, setOpen] = useState(false);
  const { sfx } = useGame();
  const s = TYPE_STYLE[q.type];

  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid gap-3 pl-10 md:grid-cols-[200px_1fr] md:gap-10 md:pl-0"
    >
      <div className="md:pt-5 md:text-right md:pr-12">
        <p className="font-mono text-xs text-paper/50">{q.period}</p>
      </div>
      {/* node */}
      <span
        className="absolute left-0 top-1 grid h-6 w-6 place-items-center rounded-md border-2 bg-ink md:left-[200px] md:top-5"
        style={{ borderColor: s.color }}
        aria-hidden
      >
        <span className="h-2 w-2" style={{ background: s.color }} />
      </span>
      <div className={`panel overflow-hidden rounded-2xl transition-colors ${open ? "border-white/20" : ""} md:ml-6`}>
        <button
          onClick={() => {
            setOpen((o) => !o);
            sfx(open ? "hover" : "select");
          }}
          className="flex w-full items-start gap-4 p-5 text-left md:p-6"
          aria-expanded={open}
        >
          <div className="min-w-0 flex-1">
            <span className="font-pixel text-[9px] uppercase tracking-widest" style={{ color: s.color }}>
              {s.label}
            </span>
            <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-paper md:text-xl">{q.role}</h3>
            <p className="text-sm text-paper/60">{q.org}</p>
            <p className="mt-3 text-pretty text-sm leading-relaxed text-paper/70">{q.summary}</p>
          </div>
          <span className="mt-1 flex shrink-0 items-center gap-1 font-pixel text-[9px] uppercase text-paper/40">
            <span className="hidden sm:inline">{open ? "Hide" : "Loot"}</span>
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
          </span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="border-t border-white/[0.07] px-5 pb-6 pt-5 md:px-6">
                <ul className="space-y-2.5">
                  {q.loot.map((l) => (
                    <li key={l} className="flex gap-3 text-sm text-paper/75">
                      <Swords className="mt-0.5 h-4 w-4 shrink-0" style={{ color: s.color }} />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
                {q.images && q.images.length > 0 && (
                  <div className="mt-5 flex gap-3 overflow-x-auto no-scrollbar">
                    {q.images.map((img) => (
                      <div key={img.src} className="relative h-28 w-44 shrink-0 overflow-hidden rounded-lg border border-white/10">
                        <Image src={img.src} alt={img.alt} fill sizes="176px" className="object-cover" />
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {q.projects?.map((slug) => {
                    const p = getProjectBySlug(slug);
                    if (!p) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/projects/${slug}`}
                        className="flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors hover:bg-white/5"
                        style={{ borderColor: `${p.accent}66`, color: p.accent }}
                      >
                        ◆ {p.title}
                      </Link>
                    );
                  })}
                  <Link href={`/experience/${q.slug}`} className="ml-auto text-xs text-paper/50 underline-offset-4 hover:text-paper hover:underline">
                    Full quest details →
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}
