"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useGame } from "./game-provider";

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path fill="currentColor" d="M8 8h16v4h-4v2h-4v2h-4v2h12v4H8v-4h4v-2h4v-2h4v-2H8z" />
    </svg>
  );
}

/**
 * First-visit intro, styled like an iPhone boot: logo + progress bar, then a
 * swipe-up "unlock". Server-rendered to avoid a flash of content; an inline
 * script in <head> adds `html.booted` to skip it on later visits.
 */
export function BootScreen() {
  const { greet, sfx } = useGame();
  const [phase, setPhase] = useState<"loading" | "ready" | "exit" | "done">("loading");
  const [progress, setProgress] = useState(0);
  const started = useRef(false);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const finish = () => {
    if (phaseRef.current === "exit" || phaseRef.current === "done") return;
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
      greet();
    }, 750);
  };

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (document.documentElement.classList.contains("booted")) {
      setPhase("done");
      greet();
      return;
    }
    const start = performance.now();
    const total = 1400;
    let raf = 0;
    const tick = (now: number) => {
      // ease-out so it feels like a real boot: quick start, slow finish
      const t = Math.min(1, (now - start) / total);
      setProgress(1 - Math.pow(1 - t, 2.2));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setPhase("ready");
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== "ready") return;
    const t = window.setTimeout(finish, 1100);
    const onKey = () => finish();
    const onWheel = (e: WheelEvent) => e.deltaY > 0 && finish();
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (phase === "done") return null;

  return (
    <motion.div
      className="boot-screen fixed inset-0 z-[200] select-none bg-black font-ios text-white"
      role="dialog"
      aria-label="Loading"
      onClick={finish}
      drag={phase === "ready" ? "y" : false}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.9, bottom: 0 }}
      onDragEnd={(_, info) => info.offset.y < -60 && finish()}
      animate={phase === "exit" ? { y: "-100%", borderBottomLeftRadius: 48, borderBottomRightRadius: 48 } : { y: 0 }}
      transition={{ type: "spring", stiffness: 210, damping: 30 }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.div
          animate={phase === "exit" ? { scale: 0.86, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center"
        >
          <Mark className="h-20 w-20 text-white" />
          <div className="mt-12 h-[5px] w-40 overflow-hidden rounded-full bg-white/20">
            <div className="h-full rounded-full bg-white" style={{ width: `${progress * 100}%` }} />
          </div>
        </motion.div>
      </div>

      {/* lock-screen style hint + home indicator */}
      <motion.div
        className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-3"
        initial={{ opacity: 0, y: 10 }}
        animate={phase === "ready" ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.35 }}
      >
        <motion.p
          className="mb-4 text-[15px] font-medium text-white/80"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        >
          Swipe up or click to start
        </motion.p>
        <span className="h-[5px] w-[134px] rounded-full bg-white/70" />
      </motion.div>
    </motion.div>
  );
}
