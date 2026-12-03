"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { ACHIEVEMENTS, useGame } from "@/components/game/game-provider";
import { scrollToTarget, useLenis } from "@/components/providers/smooth-scroll";

export function SiteFooter() {
  const { unlocked, setPanelOpen } = useGame();
  const lenis = useLenis();

  return (
    <footer className="relative border-t border-white/[0.06] bg-ink">
      <div className="container flex flex-col gap-6 py-10 text-sm text-paper/50 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="text-paper/80">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p className="text-xs">Built with Next.js, Framer Motion and Lenis. Every sound is synthesised in your browser.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <button onClick={() => setPanelOpen(true)} className="font-pixel text-[10px] uppercase hover:text-xp">
            Achievements {unlocked.size}/{ACHIEVEMENTS.length}
          </button>
          <span className="hidden font-mono text-[11px] text-paper/30 sm:inline" title="Try it">
            ↑↑↓↓←→←→BA
          </span>
          <Link href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
            GitHub
          </Link>
          <Link href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
            LinkedIn
          </Link>
          <button
            onClick={() => scrollToTarget(lenis, 0)}
            className="grid h-9 w-9 place-items-center rounded-md border border-white/10 text-paper/70 transition-colors hover:border-xp/60 hover:text-xp"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
