"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Keyboard as KeyboardIcon } from "lucide-react";
import { ALL_SKILLS, getProjectBySlug, SKILL_GROUPS, SKILL_KEYS, type SkillKey } from "@/lib/data";
import { softGlow } from "@/lib/utils";
import { ScrambleText, SectionHeading } from "@/components/fx/motion";
import { useGame } from "@/components/game/game-provider";

export function SkillKeyboard() {
  const [selected, setSelected] = useState<SkillKey>(ALL_SKILLS.find((k) => k.id === "next")!);
  const [pressed, setPressed] = useState<string | null>(null);
  const { sfx, bump } = useGame();
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { margin: "-35% 0px -35% 0px" });
  const tx = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });
  const ty = useSpring(useMotionValue(0), { stiffness: 120, damping: 18 });

  const press = useCallback(
    (k: SkillKey) => {
      setSelected(k);
      setPressed(k.id);
      sfx("key");
      bump("keys", 8, "keys");
      window.setTimeout(() => setPressed((p) => (p === k.id ? null : p)), 140);
    },
    [sfx, bump]
  );

  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const k = ALL_SKILLS.find((s) => s.hotkey === e.key.toUpperCase());
      if (k) press(k);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, press]);

  const group = SKILL_GROUPS[selected.group];

  return (
    <section ref={sectionRef} id="skills" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto -mt-[280px] h-[980px] max-w-[1456px] opacity-[0.053]" style={{ background: softGlow(group.color) }} />
      <div className="container relative">
        <SectionHeading
          index="03"
          kicker="Skill tree"
          title="Pick a key"
          sub="Each keycap is a skill. Click one, or type the letter on your own keyboard, to see where I've used it."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.45fr_1fr]">
          {/* keyboard */}
          <div
            className="[perspective:1400px]"
            onPointerMove={(e) => {
              if (e.pointerType !== "mouse" || !boardRef.current) return;
              const r = boardRef.current.getBoundingClientRect();
              tx.set(((e.clientX - r.left) / r.width - 0.5) * 8);
              ty.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
            }}
            onPointerLeave={() => {
              tx.set(0);
              ty.set(0);
            }}
          >
            <motion.div
              ref={boardRef}
              initial={{ opacity: 0, rotateX: 50, y: 60 }}
              whileInView={{ opacity: 1, rotateX: 18, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ rotateY: tx, rotateZ: -1.5, transformStyle: "preserve-3d" }}
              className="relative rounded-[26px] border border-white/10 bg-gradient-to-b from-[#1a1a24] to-[#0e0e15] p-3 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-4"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-pixel text-[9px] uppercase tracking-widest text-paper/40">zdann-65 · mechanical</span>
                <span className="flex gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-xp shadow-[0_0_8px_var(--xp)]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                </span>
              </div>
              {/* phones: a simple 4-column grid */}
              <div className="grid grid-cols-4 gap-2 sm:hidden">
                {ALL_SKILLS.map((k) => (
                  <Key key={k.id} k={k} active={selected.id === k.id} pressed={pressed === k.id} onPress={() => press(k)} />
                ))}
              </div>
              {/* larger screens: staggered keyboard rows */}
              <div className="hidden space-y-2 sm:block">
                {SKILL_KEYS.map((row, r) => (
                  <div key={r} className="flex gap-2">
                    {row.map((k) => (
                      <Key key={k.id} k={k} active={selected.id === k.id} pressed={pressed === k.id} onPress={() => press(k)} />
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
            <div className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2">
              {Object.entries(SKILL_GROUPS).map(([id, g]) => (
                <span key={id} className="flex items-center gap-1.5 text-xs text-paper/50">
                  <span className="h-2 w-2 rounded-sm" style={{ background: g.color }} />
                  {g.label}
                </span>
              ))}
            </div>
          </div>

          {/* readout */}
          <div className="panel relative min-h-[320px] overflow-hidden rounded-3xl p-6 md:p-8" aria-live="polite">
            <div className="absolute inset-x-0 top-0 h-1" style={{ background: group.color }} />
            <div className="flex items-center justify-between">
              <span className="font-pixel text-[10px] uppercase tracking-widest" style={{ color: group.color }}>
                {group.label}
              </span>
              <span className="flex items-center gap-1.5 font-pixel text-[9px] uppercase text-paper/40">
                <KeyboardIcon className="h-3.5 w-3.5" />
                key [{selected.hotkey}]
              </span>
            </div>
            <h3 className="mt-4 font-display text-4xl font-black uppercase tracking-tight text-paper md:text-5xl">
              <ScrambleText key={selected.id} text={selected.label} duration={450} />
            </h3>
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <p className="mt-4 text-pretty leading-relaxed text-paper/70">{selected.note}</p>
                <p className="mt-6 font-pixel text-[9px] uppercase tracking-widest text-paper/40">
                  {selected.projects.length ? `Used in ${selected.projects.length} level${selected.projects.length > 1 ? "s" : ""}` : "Proof"}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.projects.length ? (
                    selected.projects.map((slug) => {
                      const p = getProjectBySlug(slug);
                      if (!p) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/projects/${slug}`}
                          className="rounded-full border px-3 py-1.5 text-xs transition-transform hover:-translate-y-0.5"
                          style={{ borderColor: `${p.accent}66`, color: p.accent, background: `${p.accent}12` }}
                        >
                          ◆ {p.title}
                        </Link>
                      );
                    })
                  ) : (
                    <span className="text-sm text-paper/50">Certificates and coursework. Ask me about it.</span>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="absolute bottom-5 right-6 hidden font-pixel text-[9px] uppercase text-paper/30 md:block">
              <span className="animate-blink text-xp">▌</span> type a letter
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Key({ k, active, pressed, onPress }: { k: SkillKey; active: boolean; pressed: boolean; onPress: () => void }) {
  const color = SKILL_GROUPS[k.group].color;
  return (
    <button
      onClick={onPress}
      aria-pressed={active}
      aria-label={`${k.label} (key ${k.hotkey})`}
      className="group relative h-14 min-w-0 flex-1 rounded-[10px] text-left outline-none transition-[transform,box-shadow] duration-100 focus-visible:ring-2 focus-visible:ring-xp sm:h-16"
      style={{
        flexGrow: k.width ?? 1,
        transform: pressed ? "translateY(5px)" : undefined,
        background: active ? `linear-gradient(180deg, ${color}33, ${color}12)` : "linear-gradient(180deg,#262632,#181820)",
        boxShadow: pressed
          ? `0 1px 0 #0a0a0f, inset 0 1px 0 rgba(255,255,255,0.06)${active ? `, 0 0 0 1px ${color}` : ""}`
          : `0 6px 0 #0a0a0f, 0 8px 16px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)${active ? `, 0 0 0 1px ${color}, 0 0 24px -4px ${color}` : ""}`,
      }}
    >
      <span className="absolute left-2 top-1.5 font-pixel text-[8px] text-paper/35">{k.hotkey}</span>
      <span className="absolute bottom-1.5 right-2 h-1.5 w-1.5 rounded-sm" style={{ background: color, opacity: active ? 1 : 0.6 }} />
      <span
        className="absolute inset-x-2 bottom-2 truncate text-[11px] font-medium transition-colors sm:text-xs"
        style={{ color: active ? color : "rgba(244,241,234,0.78)" }}
      >
        {k.label}
      </span>
    </button>
  );
}
