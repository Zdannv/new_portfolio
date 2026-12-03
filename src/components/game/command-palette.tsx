"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Copy, Github, Hash, Linkedin, Music2, PartyPopper, Search, Trophy, X } from "lucide-react";
import { NAV_LINKS, PROFILE, PROJECTS } from "@/lib/data";
import { useGame } from "./game-provider";
import { AppIcon } from "./ios";
import { scrollToTarget, useLenis } from "@/components/providers/smooth-scroll";

type Cmd = { id: string; group: string; label: string; hint?: string; icon: React.ReactNode; run: () => void };

/** ⌘K palette styled after iOS / macOS Spotlight. */
export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, toggleSound, soundOn, setPanelOpen, unlock, sfx, party, setParty } = useGame();
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA")) {
        e.preventDefault();
        setPaletteOpen(!paletteOpen);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen, setPaletteOpen]);

  useEffect(() => {
    if (paletteOpen) {
      setQ("");
      setActive(0);
      lenis?.stop();
      window.setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      lenis?.start();
    }
  }, [paletteOpen, lenis]);

  const close = () => setPaletteOpen(false);

  const goSection = (href: string) => {
    close();
    const id = href.replace("/", "");
    if (pathname === "/") window.setTimeout(() => scrollToTarget(lenis, id), 60);
    else router.push(href);
  };

  const commands = useMemo<Cmd[]>(
    () => [
      ...PROJECTS.map((p) => ({
        id: `p-${p.slug}`,
        group: "Levels",
        label: p.title,
        hint: p.tagline,
        icon: (
          <AppIcon size={34} from={p.accent} to={p.accent2}>
            <span className={`font-display text-[13px] font-black ${p.inkOnAccent ? "text-ink" : "text-white"}`}>{p.title[0]}</span>
          </AppIcon>
        ),
        run: () => {
          close();
          router.push(`/projects/${p.slug}`);
        },
      })),
      ...NAV_LINKS.map((l) => ({
        id: `nav-${l.key}`,
        group: "Sections",
        label: l.name,
        hint: `Press ${l.key}`,
        icon: (
          <AppIcon size={34} from="#3A3A44" to="#1E1E26">
            <Hash className="h-4 w-4 text-white" />
          </AppIcon>
        ),
        run: () => goSection(l.href),
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: PROFILE.email,
        icon: (
          <AppIcon size={34} from="#5AC8FA" to="#007AFF">
            <Copy className="h-4 w-4 text-white" />
          </AppIcon>
        ),
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          unlock("save");
          close();
        },
      },
      {
        id: "achievements",
        group: "Actions",
        label: "Game Center: achievements",
        icon: (
          <AppIcon size={34} from="#FFD66B" to="#FF9F1C">
            <Trophy className="h-4 w-4 text-ink" />
          </AppIcon>
        ),
        run: () => {
          close();
          setPanelOpen(true);
        },
      },
      {
        id: "sound",
        group: "Actions",
        label: soundOn ? "Mute sound effects" : "Turn on sound effects",
        icon: (
          <AppIcon size={34} from="#FF6B8B" to="#FF2D55">
            <Music2 className="h-4 w-4 text-white" />
          </AppIcon>
        ),
        run: () => {
          toggleSound();
          close();
        },
      },
      {
        id: "party",
        group: "Actions",
        label: party ? "Stop party mode" : "Party mode",
        icon: (
          <AppIcon size={34} from="#BF5AF2" to="#5E5CE6">
            <PartyPopper className="h-4 w-4 text-white" />
          </AppIcon>
        ),
        run: () => {
          setParty(!party);
          close();
        },
      },
      {
        id: "github",
        group: "Links",
        label: "GitHub",
        hint: "@Zdannv",
        icon: (
          <AppIcon size={34} from="#2B2B33" to="#0D0D12">
            <Github className="h-4 w-4 text-white" />
          </AppIcon>
        ),
        run: () => {
          window.open(PROFILE.github, "_blank", "noopener");
          close();
        },
      },
      {
        id: "linkedin",
        group: "Links",
        label: "LinkedIn",
        icon: (
          <AppIcon size={34} from="#3B9CFF" to="#0A66C2">
            <Linkedin className="h-4 w-4 text-white" />
          </AppIcon>
        ),
        run: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener");
          close();
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [soundOn, party, pathname, lenis]
  );

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return commands;
    return commands.filter((c) => (c.label + " " + c.group + " " + (c.hint ?? "")).toLowerCase().includes(s));
  }, [q, commands]);

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-idx="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(filtered.length - 1, a + 1));
      sfx("hover");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
      sfx("hover");
    } else if (e.key === "Enter") {
      e.preventDefault();
      const c = filtered[active];
      if (c) {
        sfx("select");
        c.run();
      }
    } else if (e.key === "Escape") {
      close();
    }
  };

  // Spotlight shows the first match as a larger "Top Hit" when searching.
  const topHit = q.trim() ? filtered[0] : null;
  const rest = topHit ? filtered.slice(1) : filtered;
  let lastGroup = "";

  const row = (c: Cmd, i: number) => (
    <button
      key={c.id}
      data-idx={i}
      role="option"
      aria-selected={i === active}
      onMouseEnter={() => setActive(i)}
      onClick={() => {
        sfx("select");
        c.run();
      }}
      className={`flex w-full items-center gap-3 rounded-[12px] px-2.5 py-2 text-left transition-colors ${i === active ? "bg-white/[0.14]" : ""}`}
    >
      {c.icon}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] text-white">{c.label}</span>
        {c.hint && <span className="block truncate text-[12px] text-white/45">{c.hint}</span>}
      </span>
    </button>
  );

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          className="fixed inset-0 z-[96] flex items-start justify-center px-3 pt-[10vh] font-ios"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/45 backdrop-blur-md" onClick={close} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Spotlight search"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            className="relative w-full max-w-[620px]"
          >
            {/* search field */}
            <div className="flex items-center gap-3 rounded-[18px] border border-white/[0.12] bg-[rgba(38,38,44,0.78)] px-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl backdrop-saturate-150">
              <Search className="h-5 w-5 text-white/55" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Spotlight Search"
                className="h-14 flex-1 bg-transparent text-[20px] text-white placeholder:text-white/35 focus:outline-none"
                aria-label="Search levels, sections and actions"
              />
              {q ? (
                <button onClick={() => setQ("")} className="grid h-5 w-5 place-items-center rounded-full bg-white/25 text-ink" aria-label="Clear search">
                  <X className="h-3 w-3" strokeWidth={3} />
                </button>
              ) : (
                <kbd className="rounded-md bg-white/10 px-1.5 py-0.5 text-[11px] text-white/45">⌘K</kbd>
              )}
            </div>

            {/* results */}
            <div
              ref={listRef}
              role="listbox"
              data-lenis-prevent
              className="mt-2 max-h-[58vh] overflow-y-auto rounded-[18px] border border-white/[0.12] bg-[rgba(30,30,36,0.78)] p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl backdrop-saturate-150"
            >
              {filtered.length === 0 && <p className="p-8 text-center text-[15px] text-white/40">No results for “{q}”</p>}

              {topHit && (
                <div className="mb-1">
                  <p className="px-2.5 pb-1 pt-1.5 text-[12px] font-semibold text-white/45">Top Hit</p>
                  <button
                    data-idx={0}
                    role="option"
                    aria-selected={active === 0}
                    onMouseEnter={() => setActive(0)}
                    onClick={() => {
                      sfx("select");
                      topHit.run();
                    }}
                    className={`flex w-full items-center gap-3.5 rounded-[14px] p-3 text-left transition-colors ${active === 0 ? "bg-white/[0.14]" : "bg-white/[0.04]"}`}
                  >
                    <span className="scale-[1.3] px-1.5">{topHit.icon}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[18px] font-semibold text-white">{topHit.label}</span>
                      {topHit.hint && <span className="block truncate text-[13px] text-white/50">{topHit.hint}</span>}
                    </span>
                  </button>
                </div>
              )}

              {rest.map((c, j) => {
                const i = topHit ? j + 1 : j;
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                return (
                  <div key={c.id}>
                    {header && <p className="px-2.5 pb-1 pt-3 text-[12px] font-semibold text-white/45">{header}</p>}
                    {row(c, i)}
                  </div>
                );
              })}
            </div>
            <p className="mt-2 text-center text-[11px] text-white/35">↑↓ to move · return to open · esc to close</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
