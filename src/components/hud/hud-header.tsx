"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Command, Menu, Trophy, Volume2, VolumeX, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/lib/data";
import { ACHIEVEMENTS, useGame } from "@/components/game/game-provider";
import { cn } from "@/lib/utils";

export function HudHeader() {
  const { soundOn, toggleSound, unlocked, xp, setPanelOpen, setPaletteOpen, sfx } = useGame();
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pct, setPct] = useState(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !menuOpen);
    setScrolled(y > 24);
  });
  useMotionValueEvent(scrollYProgress, "change", (p) => setPct(Math.round(p * 100)));

  useEffect(() => setMenuOpen(false), [pathname]);

  // number keys jump to sections
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") return;
      const link = NAV_LINKS.find((l) => l.key === e.key);
      if (link && pathname === "/") {
        const a = document.querySelector<HTMLAnchorElement>(`a[data-nav="${link.key}"]`);
        a?.click();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pathname]);

  const level = 1 + Math.floor(pct / 20);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "transition-colors duration-300",
            scrolled || menuOpen ? "border-b border-white/[0.06] bg-ink/75 backdrop-blur-xl" : "bg-transparent"
          )}
        >
          <div className="container flex h-16 items-center gap-4">
            <Link
              href="/"
              className="group flex items-center gap-2"
              aria-label={`${PROFILE.short}, home`}
              onMouseEnter={() => sfx("hover")}
            >
              <span className="grid h-8 w-8 place-items-center rounded-md bg-xp font-pixel text-sm text-ink transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110">
                Z
              </span>
              <span className="font-display text-sm font-bold tracking-tight text-paper">
                zdann<span className="animate-blink text-xp">_</span>
              </span>
            </Link>

            <nav className="mx-auto hidden items-center gap-1 lg:flex" aria-label="Main">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  data-nav={l.key}
                  onMouseEnter={() => sfx("hover")}
                  className="group relative flex items-center gap-1.5 rounded-md px-3 py-2 text-sm text-paper/70 transition-colors hover:text-paper"
                >
                  <span className="font-pixel text-[9px] text-paper/35 transition-colors group-hover:text-xp">0{l.key}</span>
                  {l.name}
                  <span className="absolute inset-x-3 -bottom-px h-px origin-left scale-x-0 bg-xp transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              ))}
            </nav>

            <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
              <button
                onClick={() => {
                  sfx("select");
                  setPanelOpen(true);
                }}
                className="flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-xl px-2.5 text-xs text-paper/80 transition-colors hover:border-xp/50 hover:text-paper"
                aria-label={`Achievements: ${unlocked.size} of ${ACHIEVEMENTS.length}`}
                data-cursor="Trophies"
              >
                <Trophy className="h-3.5 w-3.5 text-sun" />
                <span className="font-pixel text-[10px]">
                  {unlocked.size}/{ACHIEVEMENTS.length}
                </span>
                <span className="hidden font-pixel text-[10px] text-xp sm:inline">{xp} XP</span>
              </button>
              <button
                onClick={toggleSound}
                className={`grid h-9 w-9 place-items-center rounded-full border backdrop-blur-xl transition-colors ${
                  soundOn ? "border-xp bg-xp text-ink" : "border-white/10 bg-white/[0.06] text-paper/80 hover:border-xp/50 hover:text-paper"
                }`}
                aria-label={soundOn ? "Mute sound effects" : "Turn on sound effects"}
                aria-pressed={soundOn}
              >
                {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
              <button
                onClick={() => setPaletteOpen(true)}
                className="hidden h-9 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-xl px-2.5 text-xs text-paper/70 transition-colors hover:border-xp/50 hover:text-paper sm:flex"
                aria-label="Open command palette"
              >
                <Command className="h-3.5 w-3.5" />
                <span className="font-mono">K</span>
              </button>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-xl text-paper lg:hidden"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
          {/* XP / scroll bar */}
          <div className="relative h-[3px] w-full bg-white/[0.04]">
            <motion.div className="absolute inset-y-0 left-0 w-full origin-left bg-xp" style={{ scaleX: progress }} />
            <div className="container relative">
              <span
                className={cn(
                  "absolute right-4 top-1.5 font-pixel text-[9px] text-paper/40 transition-opacity sm:right-6 lg:right-10",
                  scrolled ? "opacity-100" : "opacity-0"
                )}
              >
                LV {level} · {pct}%
              </span>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col bg-ink px-6 pb-10 pt-28 lg:hidden"
            data-lenis-prevent
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 border-b border-white/[0.06] py-4"
                  >
                    <span className="font-pixel text-xs text-xp">0{l.key}</span>
                    <span className="font-display text-4xl font-bold uppercase text-paper">{l.name}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto flex gap-3">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setPaletteOpen(true);
                }}
                className="flex-1 rounded-lg border border-white/10 py-3 text-sm text-paper/80"
              >
                Command palette
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  setPanelOpen(true);
                }}
                className="flex-1 rounded-lg bg-xp py-3 text-sm font-semibold text-ink"
              >
                Achievements
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
