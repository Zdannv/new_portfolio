"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { playSfx } from "@/lib/sfx";
import { AchievementIcon } from "./achievement-icon";

export const ACHIEVEMENTS = [
  { id: "start", title: "Press Start", desc: "Booted up the portfolio.", hint: "Just show up." },
  { id: "flip", title: "Two Sides", desc: "Flipped the player card.", hint: "Every card has a back." },
  { id: "explorer", title: "Explorer", desc: "Reached the quest log.", hint: "Keep scrolling." },
  { id: "level", title: "Level Select", desc: "Entered a project level.", hint: "Pick a level." },
  { id: "keys", title: "Keyboard Warrior", desc: "Pressed 8 skill keys.", hint: "Those keycaps press." },
  { id: "trophy", title: "Trophy Hunter", desc: "Inspected a trophy.", hint: "Trophies have stories." },
  { id: "palette", title: "Power User", desc: "Opened the command palette.", hint: "Try ⌘K or Ctrl+K." },
  { id: "sound", title: "Chiptune", desc: "Turned the sound on.", hint: "Where's the volume?" },
  { id: "konami", title: "Old School", desc: "Entered the Konami code.", hint: "↑ ↑ ↓ ↓ ← → ← → B A" },
  { id: "save", title: "Save Point", desc: "Copied the email address.", hint: "Find the save point." },
] as const;

export type AchievementId = (typeof ACHIEVEMENTS)[number]["id"];
type SfxName = Parameters<typeof playSfx>[0];

type GameCtx = {
  soundOn: boolean;
  toggleSound: () => void;
  sfx: (name: SfxName) => void;
  unlocked: Set<AchievementId>;
  unlock: (id: AchievementId) => void;
  bump: (counter: string, threshold: number, id: AchievementId) => void;
  xp: number;
  panelOpen: boolean;
  setPanelOpen: (v: boolean) => void;
  paletteOpen: boolean;
  setPaletteOpen: (v: boolean) => void;
  party: boolean;
  setParty: (v: boolean) => void;
};

const Ctx = createContext<GameCtx | null>(null);

const STORE_KEY = "zdann.achievements.v1";
const SOUND_KEY = "zdann.sound.v1";
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeStore(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable: progress just isn't remembered */
  }
}

type Toast = { key: number; id: AchievementId | "complete" };

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [soundOn, setSoundOn] = useState(false);
  const [unlocked, setUnlocked] = useState<Set<AchievementId>>(new Set());
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [paletteOpen, setPaletteOpenState] = useState(false);
  const [party, setPartyState] = useState(false);
  const counters = useRef<Record<string, number>>({});
  const soundRef = useRef(false);
  const unlockedRef = useRef<Set<AchievementId>>(new Set());
  const hydrated = useRef(false);

  useEffect(() => {
    const saved = new Set(readStore<AchievementId[]>(STORE_KEY, []));
    unlockedRef.current = saved;
    setUnlocked(saved);
    const s = readStore<boolean>(SOUND_KEY, false);
    soundRef.current = s;
    setSoundOn(s);
    hydrated.current = true;
  }, []);

  const sfx = useCallback((name: SfxName) => {
    if (soundRef.current) playSfx(name);
  }, []);

  const pushToast = useCallback((id: Toast["id"]) => {
    const key = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-2), { key, id }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.key !== key)), 4200);
  }, []);

  const unlock = useCallback(
    (id: AchievementId) => {
      if (!hydrated.current) {
        // wait for storage to load so we don't toast things already earned
        window.setTimeout(() => unlock(id), 120);
        return;
      }
      if (unlockedRef.current.has(id)) return;
      const next = new Set(unlockedRef.current);
      next.add(id);
      unlockedRef.current = next;
      setUnlocked(next);
      writeStore(STORE_KEY, [...next]);
      pushToast(id);
      if (soundRef.current) playSfx("unlock");
      if (next.size === ACHIEVEMENTS.length) {
        window.setTimeout(() => pushToast("complete"), 900);
      }
    },
    [pushToast]
  );

  const bump = useCallback(
    (counter: string, threshold: number, id: AchievementId) => {
      counters.current[counter] = (counters.current[counter] ?? 0) + 1;
      if (counters.current[counter] >= threshold) unlock(id);
    },
    [unlock]
  );

  const toggleSound = useCallback(() => {
    const next = !soundRef.current;
    soundRef.current = next;
    setSoundOn(next);
    writeStore(SOUND_KEY, next);
    if (next) {
      playSfx("coin");
      unlock("sound");
    }
  }, [unlock]);

  const setPaletteOpen = useCallback(
    (v: boolean) => {
      setPaletteOpenState(v);
      if (v) unlock("palette");
    },
    [unlock]
  );

  const setParty = useCallback((v: boolean) => {
    setPartyState(v);
    document.documentElement.classList.toggle("party", v);
  }, []);

  // Konami code
  useEffect(() => {
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = k === KONAMI[pos] ? pos + 1 : k === KONAMI[0] ? 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        unlock("konami");
        setParty(!document.documentElement.classList.contains("party"));
        if (soundRef.current) playSfx("start");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [unlock, setParty]);

  const value = useMemo<GameCtx>(
    () => ({
      soundOn,
      toggleSound,
      sfx,
      unlocked,
      unlock,
      bump,
      xp: unlocked.size * 100,
      panelOpen,
      setPanelOpen,
      paletteOpen,
      setPaletteOpen,
      party,
      setParty,
    }),
    [soundOn, toggleSound, sfx, unlocked, unlock, bump, panelOpen, paletteOpen, setPaletteOpen, party, setParty]
  );

  return (
    <Ctx.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <div
        className="pointer-events-none fixed bottom-4 left-4 right-4 z-[90] flex flex-col items-start gap-2 sm:right-auto"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((t) => {
            const a = t.id === "complete" ? null : ACHIEVEMENTS.find((x) => x.id === t.id);
            return (
              <motion.div
                key={t.key}
                layout
                initial={{ opacity: 0, x: -40, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                className="pointer-events-auto flex w-full max-w-[340px] items-center gap-3 rounded-xl border border-white/10 bg-ink-800/95 p-3 pr-4 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-xp text-ink">
                  <AchievementIcon id={t.id} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-pixel text-[10px] uppercase tracking-wider text-xp">
                    {a ? "Achievement unlocked · +100 XP" : "100% complete"}
                  </p>
                  <p className="truncate text-sm font-semibold text-paper">{a ? a.title : "You found everything. Thanks for playing!"}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}

export function useGame() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useGame must be used inside GameProvider");
  return ctx;
}
