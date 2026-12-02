"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Copy, Gamepad2, Github, Hash, Linkedin, Music2, PartyPopper, Search, Trophy } from "lucide-react";
import { NAV_LINKS, PROFILE, PROJECTS } from "@/lib/data";
import { useGame } from "./game-provider";
import { scrollToTarget, useLenis } from "@/components/providers/smooth-scroll";

type Cmd = { id: string; group: string; label: string; hint?: string; icon: React.ReactNode; run: () => void };

export function CommandPalette() {
  const { paletteOpen, setPaletteOpen, toggleSound, soundOn, setPanelOpen, unlock, sfx, party, setParty } = useGame();
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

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
      ...NAV_LINKS.map((l) => ({
        id: `nav-${l.key}`,
        group: "Jump to",
        label: l.name,
        hint: `0${l.key}`,
        icon: <Hash className="h-4 w-4" />,
        run: () => goSection(l.href),
      })),
      ...PROJECTS.map((p) => ({
        id: `p-${p.slug}`,
        group: "Levels",
        label: p.title,
        hint: p.year,
        icon: <Gamepad2 className="h-4 w-4" />,
        run: () => {
          close();
          router.push(`/projects/${p.slug}`);
        },
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: PROFILE.email,
        icon: <Copy className="h-4 w-4" />,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          unlock("save");
          close();
        },
      },
      {
        id: "sound",
        group: "Actions",
        label: soundOn ? "Mute sound effects" : "Turn on sound effects",
        icon: <Music2 className="h-4 w-4" />,
        run: () => {
          toggleSound();
          close();
        },
      },
      {
        id: "achievements",
        group: "Actions",
        label: "Show achievements",
        icon: <Trophy className="h-4 w-4" />,
        run: () => {
          close();
          setPanelOpen(true);
        },
      },
      {
        id: "party",
        group: "Actions",
        label: party ? "Stop party mode" : "Party mode",
        hint: "secret-ish",
        icon: <PartyPopper className="h-4 w-4" />,
        run: () => {
          setParty(!party);
          close();
        },
      },
      {
        id: "github",
        group: "Links",
        label: "GitHub",
        hint: "Zdannv",
        icon: <Github className="h-4 w-4" />,
        run: () => {
          window.open(PROFILE.github, "_blank", "noopener");
          close();
        },
      },
      {
        id: "linkedin",
        group: "Links",
        label: "LinkedIn",
        icon: <Linkedin className="h-4 w-4" />,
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

  let lastGroup = "";

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          className="fixed inset-0 z-[96] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={close} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search className="h-4 w-4 text-paper/40" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search levels, sections, actions…"
                className="h-14 flex-1 bg-transparent text-sm text-paper placeholder:text-paper/35 focus:outline-none"
                aria-label="Search commands"
              />
              <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-paper/40">ESC</kbd>
            </div>
            <ul ref={listRef} className="max-h-[52vh] overflow-y-auto p-2" role="listbox" data-lenis-prevent>
              {filtered.length === 0 && <li className="p-6 text-center text-sm text-paper/40">No results. Try “love” or “skills”.</li>}
              {filtered.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null;
                lastGroup = c.group;
                return (
                  <li key={c.id}>
                    {header && <p className="px-3 pb-1 pt-3 font-pixel text-[9px] uppercase tracking-widest text-paper/35">{header}</p>}
                    <button
                      data-idx={i}
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => {
                        sfx("select");
                        c.run();
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        i === active ? "bg-xp text-ink" : "text-paper/80"
                      }`}
                    >
                      <span className={i === active ? "text-ink" : "text-paper/40"}>{c.icon}</span>
                      <span className="flex-1 truncate">{c.label}</span>
                      {c.hint && <span className={`truncate font-mono text-[11px] ${i === active ? "text-ink/70" : "text-paper/35"}`}>{c.hint}</span>}
                      {i === active && <ArrowRight className="h-3.5 w-3.5" />}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-4 border-t border-white/10 px-4 py-2.5 font-mono text-[10px] text-paper/35">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span className="ml-auto">⌘K / Ctrl K / “/”</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
