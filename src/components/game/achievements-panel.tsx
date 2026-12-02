"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, X } from "lucide-react";
import { ACHIEVEMENTS, useGame } from "./game-provider";
import { AchievementIcon } from "./achievement-icon";

export function AchievementsPanel() {
  const { panelOpen, setPanelOpen, unlocked, xp } = useGame();
  const pct = Math.round((unlocked.size / ACHIEVEMENTS.length) * 100);

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanelOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panelOpen, setPanelOpen]);

  return (
    <AnimatePresence>
      {panelOpen && (
        <motion.div className="fixed inset-0 z-[95]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={() => setPanelOpen(false)} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Achievements"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-ink-900"
            data-lenis-prevent
          >
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <div>
                <p className="font-pixel text-[10px] uppercase tracking-widest text-xp">Save file</p>
                <h2 className="font-display text-2xl font-bold text-paper">Achievements</h2>
              </div>
              <button
                onClick={() => setPanelOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-paper/70 hover:text-paper"
                aria-label="Close achievements"
                autoFocus
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="border-b border-white/10 p-5">
              <div className="flex items-end justify-between">
                <span className="font-display text-4xl font-black text-paper">{pct}%</span>
                <span className="font-pixel text-xs text-paper/60">
                  {unlocked.size}/{ACHIEVEMENTS.length} · {xp} XP
                </span>
              </div>
              <div className="mt-3 flex gap-1">
                {ACHIEVEMENTS.map((a) => (
                  <span key={a.id} className={`h-2 flex-1 ${unlocked.has(a.id) ? "bg-xp" : "bg-white/10"}`} />
                ))}
              </div>
            </div>
            <ul className="flex-1 space-y-2 overflow-y-auto p-5">
              {ACHIEVEMENTS.map((a, i) => {
                const got = unlocked.has(a.id);
                return (
                  <motion.li
                    key={a.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.03 }}
                    className={`flex items-center gap-3 rounded-xl border p-3 ${
                      got ? "border-xp/30 bg-xp/[0.06]" : "border-white/[0.06] bg-white/[0.02]"
                    }`}
                  >
                    <div
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${
                        got ? "bg-xp text-ink" : "bg-white/[0.06] text-paper/30"
                      }`}
                    >
                      {got ? <AchievementIcon id={a.id} className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm font-semibold ${got ? "text-paper" : "text-paper/50"}`}>{got ? a.title : "???"}</p>
                      <p className="text-xs text-paper/50">{got ? a.desc : `Hint: ${a.hint}`}</p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
            <p className="border-t border-white/10 p-5 text-xs text-paper/40">
              Progress is saved in this browser only.
            </p>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
