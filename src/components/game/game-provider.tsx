"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { playSfx } from "@/lib/sfx";
import { GameCenterBanner, type BannerData } from "./ios";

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
  /** Call once when the intro finishes: unlocks "start" or greets a returning player. */
  greet: () => void;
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

type Toast = { key: number; data: BannerData };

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

  const dismiss = useCallback((key: number) => setToasts((t) => t.filter((x) => x.key !== key)), []);

  const pushToast = useCallback(
    (data: BannerData) => {
      const key = Date.now() + Math.random();
      setToasts((t) => [{ key, data }, ...t].slice(0, 3));
      window.setTimeout(() => dismiss(key), 4200);
    },
    [dismiss]
  );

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
      const a = ACHIEVEMENTS.find((x) => x.id === id)!;
      pushToast({ kind: "achievement", id, title: a.title, desc: a.desc });
      if (soundRef.current) playSfx("unlock");
      if (next.size === ACHIEVEMENTS.length) {
        window.setTimeout(() => pushToast({ kind: "complete" }), 900);
      }
    },
    [pushToast]
  );

  const greeted = useRef(false);
  const greet = useCallback(() => {
    if (!hydrated.current) {
      window.setTimeout(greet, 120);
      return;
    }
    if (greeted.current) return;
    greeted.current = true;
    if (unlockedRef.current.has("start")) {
      pushToast({ kind: "welcome", count: unlockedRef.current.size, total: ACHIEVEMENTS.length });
    } else {
      unlock("start");
    }
  }, [pushToast, unlock]);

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
      greet,
      bump,
      xp: unlocked.size * 100,
      panelOpen,
      setPanelOpen,
      paletteOpen,
      setPaletteOpen,
      party,
      setParty,
    }),
    [soundOn, toggleSound, sfx, unlocked, unlock, greet, bump, panelOpen, paletteOpen, setPaletteOpen, party, setParty]
  );

  return (
    <Ctx.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <div className="pointer-events-none fixed inset-x-0 top-3 z-[98] flex flex-col items-center gap-2 px-3" aria-live="polite">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <GameCenterBanner key={t.key} data={t.data} onDismiss={() => dismiss(t.key)} />
          ))}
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
