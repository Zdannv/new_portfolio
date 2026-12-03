"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { ACHIEVEMENTS, useGame } from "./game-provider";
import { AppIcon, BadgeRing } from "./ios";
import { useLenis } from "@/components/providers/smooth-scroll";

/** Achievements as an iOS Game Center sheet (bottom sheet on phones, card on desktop). */
export function AchievementsPanel() {
  const { panelOpen, setPanelOpen, unlocked, xp } = useGame();
  const lenis = useLenis();
  const drag = useDragControls();
  const total = ACHIEVEMENTS.length;
  const pct = unlocked.size / total;
  const R = 34;
  const C = 2 * Math.PI * R;
  const earned = ACHIEVEMENTS.filter((a) => unlocked.has(a.id));
  const locked = ACHIEVEMENTS.filter((a) => !unlocked.has(a.id));

  useEffect(() => {
    if (!panelOpen) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanelOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [panelOpen, setPanelOpen, lenis]);

  return (
    <AnimatePresence>
      {panelOpen && (
        <motion.div className="fixed inset-0 z-[95] flex items-end justify-center font-ios sm:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/55 backdrop-blur-[6px]" onClick={() => setPanelOpen(false)} />
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label="Achievements"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            drag="y"
            dragControls={drag}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => info.offset.y > 120 && setPanelOpen(false)}
            className="relative flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-[28px] border border-white/10 bg-[rgba(22,22,26,0.92)] shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl backdrop-saturate-150 sm:max-h-[80vh] sm:max-w-[440px] sm:rounded-[28px]"
            data-lenis-prevent
          >
            {/* grabber + nav bar (drag handle) */}
            <div onPointerDown={(e) => drag.start(e)} className="touch-none">
            <div className="flex justify-center pt-2.5 sm:hidden">
              <span className="h-[5px] w-9 rounded-full bg-white/25" />
            </div>
            <div className="flex items-center justify-between px-5 pb-1 pt-3">
              <div className="flex items-center gap-2 text-[13px] text-white/50">
                <AppIcon size={22} from="#FFFFFF" to="#C9C9D1">
                  <span className="text-[10px] font-black text-ink">Z</span>
                </AppIcon>
                Game Center
              </div>
              <button onClick={() => setPanelOpen(false)} className="-mr-1.5 rounded-lg px-1.5 text-[17px] font-semibold text-xp" autoFocus>
                Done
              </button>
            </div>
            </div>

            <div className="overflow-y-auto px-4 pb-6">
              <h2 className="px-1 pt-2 text-[34px] font-bold leading-tight tracking-tight text-white">Achievements</h2>

              {/* summary card */}
              <div className="mt-4 flex items-center gap-5 rounded-[20px] bg-white/[0.06] p-4">
                <div className="relative h-[84px] w-[84px] shrink-0">
                  <svg width="84" height="84" className="-rotate-90">
                    <circle cx="42" cy="42" r={R} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                    <motion.circle
                      cx="42"
                      cy="42"
                      r={R}
                      fill="none"
                      stroke="url(#gc-sum)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={C}
                      initial={{ strokeDashoffset: C }}
                      animate={{ strokeDashoffset: C * (1 - pct) }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                    />
                    <defs>
                      <linearGradient id="gc-sum" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#C8FF2E" />
                        <stop offset="55%" stopColor="#3DD6FF" />
                        <stop offset="100%" stopColor="#FF4D8D" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute inset-0 grid place-items-center text-[19px] font-bold text-white">{Math.round(pct * 100)}%</span>
                </div>
                <div>
                  <p className="text-[17px] font-semibold text-white">
                    {unlocked.size} of {total} completed
                  </p>
                  <p className="mt-0.5 text-[15px] text-white/55">{xp} XP earned on this visit</p>
                  <p className="mt-2 text-[12px] text-white/35">Saved in this browser only.</p>
                </div>
              </div>

              {earned.length > 0 && <Group title="Completed" items={earned} done />}
              {locked.length > 0 && <Group title="Locked" items={locked} done={false} />}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Group({ title, items, done }: { title: string; items: readonly (typeof ACHIEVEMENTS)[number][]; done: boolean }) {
  return (
    <div className="mt-6">
      <p className="px-4 pb-1.5 text-[13px] uppercase tracking-wide text-white/40">{title}</p>
      <ul className="overflow-hidden rounded-[16px] bg-white/[0.06]">
        {items.map((a, i) => (
          <motion.li
            key={a.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.03 }}
            className="relative flex items-center gap-3 px-4 py-3"
          >
            <BadgeRing id={a.id} done={done} />
            <div className="min-w-0 flex-1">
              <p className={`text-[16px] font-semibold ${done ? "text-white" : "text-white/55"}`}>{done ? a.title : "Hidden achievement"}</p>
              <p className="text-[13px] leading-snug text-white/45">{done ? a.desc : a.hint}</p>
            </div>
            <span className={`shrink-0 text-[13px] ${done ? "font-semibold text-xp" : "text-white/30"}`}>{done ? "+100" : "100 XP"}</span>
            {i < items.length - 1 && <span className="absolute bottom-0 left-[72px] right-0 h-px bg-white/[0.07]" />}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
