"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { RefreshCcw, Sparkles } from "lucide-react";
import { useGame, ACHIEVEMENTS } from "@/components/game/game-provider";

const ABILITIES = ["Ships end to end", "Gamifies everything", "Leads teams"];

export function PlayerCard() {
  const { unlock, sfx, unlocked } = useGame();
  const [flipped, setFlipped] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [12, -12]), { stiffness: 180, damping: 18 });
  const ry = useSpring(useTransform(px, [0, 1], [-14, 14]), { stiffness: 180, damping: 18 });
  const mx = useTransform(px, (v) => `${v * 100}%`);
  const my = useTransform(py, (v) => `${v * 100}%`);
  const bx = useTransform(px, (v) => `${30 + v * 40}%`);
  const by = useTransform(py, (v) => `${30 + v * 40}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${mx} ${my}, rgba(255,255,255,0.35), transparent 45%)`;
  const [hover, setHover] = useState(false);

  const xpPct = Math.round((unlocked.size / ACHIEVEMENTS.length) * 100);

  const flip = () => {
    setFlipped((f) => !f);
    sfx("flip");
    unlock("flip");
  };

  return (
    <div className="relative mx-auto w-[min(78vw,340px)] [perspective:1100px]">
      {/* glow */}
      <div className="absolute -inset-8 -z-10 rounded-[40px] bg-[radial-gradient(closest-side,rgba(200,255,46,0.25),transparent)] blur-2xl" />
      <motion.div
        ref={ref}
        role="button"
        tabIndex={0}
        aria-label={flipped ? "Player card, back side. Press to flip to the front." : "Player card. Press to flip it over."}
        aria-pressed={flipped}
        data-cursor="Flip"
        onClick={flip}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            flip();
          }
        }}
        onPointerMove={(e) => {
          if (!ref.current) return;
          const r = ref.current.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => {
          setHover(false);
          px.set(0.5);
          py.set(0.5);
        }}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative aspect-[3/4.2] w-full outline-none"
      >
        <motion.div
          className="absolute inset-0"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 16 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* FRONT */}
          <div className="absolute inset-0 overflow-hidden rounded-[22px] border border-white/15 bg-ink-800 p-2.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] [backface-visibility:hidden]">
            <div className="relative h-full w-full overflow-hidden rounded-[16px] bg-gradient-to-b from-[#1b1b28] to-ink">
              <Image
                src="/work/profile/formal-pens.webp"
                alt="Muhammad Zaidan in his PENS uniform in front of a blackboard"
                fill
                priority
                sizes="340px"
                className="object-cover object-top opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              {/* header */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
                <span className="rounded bg-ink/70 px-2 py-1 font-pixel text-[9px] uppercase text-xp backdrop-blur">Player 01</span>
                <span className="rounded bg-xp px-2 py-1 font-pixel text-[9px] uppercase text-ink" title="4th-year student">
                  LV.4
                </span>
              </div>
              {/* footer */}
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-pixel text-[9px] uppercase tracking-widest text-paper/60">Class · Full-Stack / PO</p>
                <p className="font-display text-[2rem] font-black uppercase leading-none text-paper">Zaidan</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {ABILITIES.map((a) => (
                    <span key={a} className="rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 text-[10px] text-paper/80 backdrop-blur">
                      {a}
                    </span>
                  ))}
                </div>
                <div className="mt-3">
                  <div className="flex justify-between font-pixel text-[8px] uppercase text-paper/50">
                    <span>Your XP here</span>
                    <span className="text-xp">{xpPct}%</span>
                  </div>
                  <div className="mt-1 flex gap-[2px]">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <span key={i} className={`h-1.5 flex-1 ${i < Math.round(xpPct / 5) ? "bg-xp" : "bg-white/15"}`} />
                    ))}
                  </div>
                </div>
              </div>
              {/* holo foil */}
              <motion.div
                className="holo pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: hover ? 0.55 : 0.18,
                  ["--mx" as string]: mx,
                  ["--my" as string]: my,
                  ["--bx" as string]: bx,
                  ["--by" as string]: by,
                }}
              />
              <motion.div className="pointer-events-none absolute inset-0 mix-blend-overlay" style={{ background: glare, opacity: hover ? 1 : 0 }} />
            </div>
          </div>

          {/* BACK */}
          <div className="absolute inset-0 overflow-hidden rounded-[22px] border border-white/15 bg-ink-800 p-2.5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="relative h-full w-full overflow-hidden rounded-[16px]">
              <Image src="/work/profile/casual-cafe.webp" alt="Zaidan working on a laptop in a café on a rainy evening" fill sizes="340px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
                <span className="rounded bg-hot px-2 py-1 font-pixel text-[9px] uppercase text-ink">Off-duty mode</span>
                <Sparkles className="h-4 w-4 text-sun" />
              </div>
              <div className="absolute inset-x-0 bottom-0 space-y-2.5 p-4 text-[12px] leading-snug text-paper/85">
                <Row k="Hobby" v="Building things to learn how they work" />
                <Row k="Learning" v="Deep learning for speech" />
                <Row k="Speaks" v="Indonesian · English (TOEFL 590) · Japanese (beginner)" />
                <Row k="Base" v="Surabaya, Indonesia" />
                <p className="flex items-center gap-1.5 pt-1 font-pixel text-[9px] uppercase text-paper/50">
                  <RefreshCcw className="h-3 w-3" /> Click to flip back
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
      <p className="mt-4 text-center font-pixel text-[9px] uppercase tracking-widest text-paper/40">
        <span className="text-xp">◆</span> Tilt me · click to flip
      </p>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex gap-3">
      <span className="w-16 shrink-0 font-pixel text-[9px] uppercase text-xp">{k}</span>
      <span>{v}</span>
    </div>
  );
}
