"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useGame } from "./game-provider";

const LINES = [
  "ZDANN BIOS v26.12 · PENS INFORMATICS",
  "Checking memory ........ 12 projects OK",
  "Loading sprites ........ love-quest, adibasa, navika",
  "Mounting achievements .. 10 found",
  "Calibrating holo-card .. done",
];

/**
 * First-visit intro. It is server-rendered so there is no flash of content;
 * an inline script in <head> adds `html.booted` to skip it on later visits.
 */
export function BootScreen() {
  const { unlock, sfx } = useGame();
  const [phase, setPhase] = useState<"loading" | "ready" | "exit" | "done">("loading");
  const [progress, setProgress] = useState(0);
  const started = useRef(false);

  const finish = () => {
    if (phase === "exit" || phase === "done") return;
    sfx("start");
    setPhase("exit");
    try {
      sessionStorage.setItem("zdann.booted", "1");
    } catch {
      /* ignore */
    }
    window.setTimeout(() => {
      document.documentElement.classList.add("booted");
      setPhase("done");
      unlock("start");
    }, 900);
  };

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (document.documentElement.classList.contains("booted")) {
      setPhase("done");
      unlock("start");
      return;
    }
    const start = performance.now();
    const total = 1500;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setPhase("ready");
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== "ready") return;
    const t = window.setTimeout(finish, 900);
    const onKey = () => finish();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (phase === "done") return null;

  const shown = Math.min(LINES.length, Math.floor((progress / 100) * (LINES.length + 0.6)));
  const blocks = 24;
  const filled = Math.round((progress / 100) * blocks);

  return (
    <div
      className="boot-screen fixed inset-0 z-[200] select-none"
      onClick={phase === "ready" || phase === "loading" ? finish : undefined}
      role="dialog"
      aria-label="Loading"
    >
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-ink"
        animate={phase === "exit" ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
        animate={phase === "exit" ? { y: "100%" } : { y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute inset-0 flex items-center justify-center px-6"
        animate={phase === "exit" ? { opacity: 0, scale: 1.08 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        <div className="w-full max-w-xl font-mono text-[12px] leading-relaxed text-paper/70 sm:text-[13px]">
          <div className="mb-8 flex items-end justify-between">
            <span className="font-display text-4xl font-black tracking-tight text-paper sm:text-5xl">
              ZDANN<span className="text-xp">.</span>
            </span>
            <span className="font-pixel text-[10px] text-xp">PLAYER 01</span>
          </div>
          <div className="min-h-[7.5em]">
            {LINES.slice(0, shown).map((l) => (
              <p key={l}>
                <span className="text-xp">›</span> {l}
              </p>
            ))}
          </div>
          <div className="mt-6 flex gap-[3px]">
            {Array.from({ length: blocks }).map((_, i) => (
              <span key={i} className={`h-3 flex-1 ${i < filled ? "bg-xp" : "bg-white/10"}`} />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between font-pixel text-[10px] uppercase">
            <span>{progress}%</span>
            {phase === "ready" ? (
              <span className="animate-blink text-xp">Press any key</span>
            ) : (
              <span className="text-paper/40">Click to skip</span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
