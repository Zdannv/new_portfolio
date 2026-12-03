"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/lib/data";
import { Magnetic, SplitWords } from "@/components/fx/motion";
import { useGame } from "@/components/game/game-provider";

const SOCIALS = [
  { label: "GitHub", href: PROFILE.github, Icon: Github, handle: "@Zdannv" },
  { label: "LinkedIn", href: PROFILE.linkedin, Icon: Linkedin, handle: "Muhammad Zaidan" },
  { label: "Instagram", href: PROFILE.instagram, Icon: Instagram, handle: "@zdann_v" },
];

export function SavePoint() {
  const [copied, setCopied] = useState(false);
  const { unlock, sfx } = useGame();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      /* clipboard blocked: the address is visible anyway */
    }
    setCopied(true);
    sfx("coin");
    unlock("save");
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="save" className="relative overflow-hidden py-28 md:py-40">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-xp/10 blur-[120px]"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="container relative text-center">
        <div className="flex items-center justify-center gap-3">
          <span className="font-pixel text-xs text-xp">05</span>
          <span className="h-px w-10 bg-xp/60" />
          <span className="font-pixel text-xs uppercase tracking-[0.2em] text-paper/70">Save point</span>
        </div>
        <h2 className="mx-auto mt-6 max-w-5xl font-display text-[clamp(2.6rem,8vw,7rem)] font-black uppercase leading-[0.9] tracking-tight text-paper">
          <SplitWords text="Ready, player two?" />
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-paper/60">
          Internships, freelance work, or a product idea you want to build together. My inbox is open.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Magnetic strength={0.25}>
            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent("Hi Zaidan, let's talk")}`}
              className="group flex items-center gap-3 rounded-2xl bg-xp px-7 py-5 text-ink transition-shadow hover:shadow-[0_0_60px_-5px_rgba(200,255,46,0.6)]"
              data-cursor="Say hi"
              onMouseEnter={() => sfx("hover")}
            >
              <Mail className="h-5 w-5" />
              <span className="font-pixel text-sm uppercase">Send a message</span>
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <button
            onClick={copy}
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-5 font-mono text-sm text-paper/80 transition-colors hover:border-white/40 hover:text-paper"
            aria-label={`Copy email address ${PROFILE.email}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span key="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <Check className="h-4 w-4 text-xp" />
                </motion.span>
              ) : (
                <motion.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <Copy className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
            <span className="max-w-[70vw] truncate">{copied ? "Copied to clipboard!" : PROFILE.email}</span>
          </button>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-3 sm:grid-cols-3">
          {SOCIALS.map(({ label, href, Icon, handle }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08 }}
              onMouseEnter={() => sfx("hover")}
              className="panel group flex items-center gap-3 rounded-2xl p-4 text-left transition-colors hover:border-white/25"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.06] text-paper transition-colors group-hover:bg-xp group-hover:text-ink">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-paper">{label}</span>
                <span className="block truncate text-xs text-paper/50">{handle}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-paper/30 transition-colors group-hover:text-paper" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
