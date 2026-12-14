"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Gamepad2, Mail } from "lucide-react";
import { PixelField } from "@/components/fx/pixel-field";
import { EASE, Magnetic, Marquee, ScrambleText } from "@/components/fx/motion";
import { PlayerCard } from "./player-card";
import { PROFILE, TICKER } from "@/lib/data";
import { softGlow } from "@/lib/utils";
import { useGame } from "@/components/game/game-provider";

const VERBS = [
  { word: "buy", color: "#C9BEFF", project: "Cleanova", slug: "cleanova" },
  { word: "plan careers with", color: "#A98BFF", project: "Navika", slug: "navika" },
  { word: "play", color: "#FF4D8D", project: "Love Quest", slug: "love-quest" },
  { word: "learn from", color: "#A3C24A", project: "ADIBASA", slug: "adibasa" },
  { word: "wear", color: "#6C7BFF", project: "Batik Firda", slug: "batik-firda" },
];

function BouncyWord({ text, className, outline }: { text: string; className?: string; outline?: boolean }) {
  const { sfx } = useGame();
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className={`inline-block ${outline ? "stroke-text" : ""}`}
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.045 }}
          whileHover={{ y: "-12%", color: "#C8FF2E", transition: { type: "spring", stiffness: 500, damping: 12 } }}
          onHoverStart={() => sfx("hover")}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const yCard = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const t = window.setInterval(() => setI((v) => (v + 1) % VERBS.length), 2600);
    return () => window.clearInterval(t);
  }, []);

  const verb = VERBS[i];

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24">
      <PixelField className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_30%,var(--ink)_85%)]" />
      <div className="pointer-events-none absolute left-[-400px] top-1/3 -mt-[240px] h-[960px] w-[960px] opacity-[0.086]" style={{ background: softGlow("#FF4D8D") }} />
      <div className="pointer-events-none absolute right-[-320px] top-[-200px] h-[900px] w-[900px] opacity-[0.078]" style={{ background: softGlow("#C8FF2E") }} />

      <div className="container relative z-10 grid flex-1 items-center gap-12 pb-10 lg:grid-cols-[1.35fr_1fr]">
        <motion.div style={{ y: yText, opacity: fade }} className="min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 flex flex-wrap items-center gap-3 font-pixel text-[10px] uppercase tracking-widest text-paper/60"
          >
            <span className="flex items-center gap-2 rounded-full border border-xp/30 bg-xp/10 px-3 py-1.5 text-xp">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-xp opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-xp" />
              </span>
              Open to work & collabs
            </span>
            <span>{PROFILE.location}</span>
          </motion.div>

          {/* Sized in container units so both lines always fit the column exactly. */}
          <h1 className="font-display font-black uppercase leading-[0.86] tracking-[-0.03em] text-paper [container-type:inline-size]">
            <span className="sr-only">{PROFILE.name}</span>
            <span className="-mt-[0.14em] block overflow-hidden whitespace-nowrap pt-[0.14em] text-[11.3cqi] text-paper/25" aria-hidden>
              <BouncyWord text="Muhammad" />
            </span>
            <span className="-mt-[0.14em] block overflow-hidden whitespace-nowrap pt-[0.14em] text-[17.3cqi]" aria-hidden>
              <BouncyWord text="Zaidan" />
              <motion.span
                className="ml-1 inline-block h-[0.12em] w-[0.42em] translate-y-[-0.08em] bg-xp align-baseline"
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
              />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
            className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-paper/70 md:text-xl"
          >
            Full-stack developer & product owner who builds things people{" "}
            <span className="relative inline-flex min-w-[5ch] flex-col align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={verb.word}
                  initial={{ y: 18, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -18, opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.35 }}
                  className="font-semibold"
                  style={{ color: verb.color }}
                >
                  <ScrambleText text={verb.word} duration={420} />
                </motion.span>
              </AnimatePresence>
            </span>
            .
            <AnimatePresence mode="wait">
              <motion.span
                key={verb.slug}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="ml-2 inline-block align-middle"
              >
                <Link
                  href={`/projects/${verb.slug}`}
                  className="rounded-full border px-2.5 py-1 font-pixel text-[9px] uppercase tracking-wider transition-colors hover:bg-white/5"
                  style={{ borderColor: `${verb.color}66`, color: verb.color }}
                >
                  ↳ {verb.project}
                </Link>
              </motion.span>
            </AnimatePresence>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Link
                href="/#levels"
                className="group relative flex items-center gap-2.5 overflow-hidden rounded-xl bg-xp px-6 py-4 font-semibold text-ink shadow-[0_0_0_0_rgba(200,255,46,0.5)] transition-shadow hover:shadow-[0_0_40px_0_rgba(200,255,46,0.35)]"
                data-cursor="Go!"
              >
                <Gamepad2 className="h-5 w-5 transition-transform group-hover:rotate-12" />
                <span className="font-pixel text-xs uppercase">Start game</span>
                <span className="text-sm font-medium opacity-70">· see my work</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href="/#save"
                className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-ink/60 px-6 py-4 text-paper transition-colors hover:border-white/40"
              >
                <Mail className="h-5 w-5" />
                <span className="font-pixel text-xs uppercase">Co-op mode</span>
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: yCard }}
          initial={{ opacity: 0, scale: 0.9, rotate: 6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease: EASE }}
          className="relative"
        >
          <PlayerCard />
        </motion.div>
      </div>

      <div className="relative z-10 border-y border-white/[0.07] bg-ink/85 py-4">
        <Marquee duration={45}>
          {TICKER.map((t) => (
            <span key={t} className="mx-6 flex items-center gap-6 whitespace-nowrap font-pixel text-[11px] uppercase tracking-wider text-paper/70">
              {t}
              <span className="text-xp">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <a
        href="#levels"
        className="absolute bottom-24 right-6 z-10 hidden items-center gap-2 font-pixel text-[10px] uppercase tracking-widest text-paper/40 hover:text-xp md:flex"
      >
        Scroll <ArrowDownRight className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
