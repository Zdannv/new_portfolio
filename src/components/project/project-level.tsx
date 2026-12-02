"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Play } from "lucide-react";
import { CATEGORY_LABEL, getProjectBySlug, PROJECTS, projectIndex } from "@/lib/data";
import { EASE, Reveal, ScrambleText, SplitWords } from "@/components/fx/motion";
import { Lightbox } from "@/components/fx/lightbox";
import { ML_LAB_LINES, PhoneFrame, ShotView, TerminalCover } from "./frames";
import { useGame } from "@/components/game/game-provider";

export function ProjectLevel({ slug }: { slug: string }) {
  const p = getProjectBySlug(slug)!;
  const idx = projectIndex(slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const { unlock, sfx } = useGame();
  const [lb, setLb] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start end", "end start"] });
  const coverScale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const coverRotate = useTransform(scrollYProgress, [0, 0.5], [10, 0]);
  const phoneY = useTransform(scrollYProgress, [0.2, 1], [80, -60]);
  const onAccent = p.inkOnAccent ? "#07070B" : "#FFFFFF";

  useEffect(() => {
    unlock("level");
  }, [unlock]);

  const galleryImages = p.gallery.map((g) => ({ src: g.src, alt: g.alt }));

  return (
    <article style={{ ["--acc" as string]: p.accent, ["--acc2" as string]: p.accent2 }} className="relative overflow-hidden">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[120vh]">
        <div className="absolute -left-40 -top-40 h-[640px] w-[640px] rounded-full opacity-30 blur-[140px]" style={{ background: p.accent }} />
        <div className="absolute -right-40 top-40 h-[520px] w-[520px] rounded-full opacity-20 blur-[140px]" style={{ background: p.accent2 }} />
        <div className="grid-bg absolute inset-0 opacity-50 mask-fade-b" />
      </div>

      {/* HERO */}
      <header className="container relative pt-28 md:pt-36">
        <div className="flex items-center justify-between">
          <Link href="/#levels" className="group flex items-center gap-2 font-pixel text-[10px] uppercase text-paper/60 hover:text-paper">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Level select
          </Link>
          <span className="font-pixel text-[10px] uppercase text-paper/40">
            Level {String(idx + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
          </span>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-2">
          <span className="rounded px-2.5 py-1 font-pixel text-[10px] uppercase" style={{ background: p.accent, color: onAccent }}>
            {p.status}
          </span>
          <span className="rounded border border-white/10 px-2.5 py-1 font-mono text-[11px] text-paper/60">{p.year}</span>
          {p.categories.map((c) => (
            <span key={c} className="rounded border border-white/10 px-2.5 py-1 text-[11px] text-paper/60">
              {CATEGORY_LABEL[c]}
            </span>
          ))}
        </div>

        <h1 className="mt-6 font-display text-[clamp(2.8rem,10vw,9rem)] font-black uppercase leading-[0.85] tracking-[-0.03em] text-paper">
          <SplitWords text={p.title} stagger={0.08} />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: EASE }}
          className="mt-6 max-w-3xl text-pretty text-xl leading-relaxed text-paper/70 md:text-2xl"
        >
          {p.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8, ease: EASE }}
          className="mt-8 flex flex-wrap gap-3"
        >
          {p.links.live && (
            <a
              href={p.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-xl px-5 py-3.5 font-semibold transition-transform hover:-translate-y-0.5"
              style={{ background: p.accent, color: onAccent }}
              data-cursor="Play"
            >
              <Play className="h-4 w-4 fill-current" />
              <span className="font-pixel text-[11px] uppercase">{p.liveLabel ?? "Visit live"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {p.links.playStore && (
            <a
              href={p.links.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl px-5 py-3.5 font-semibold transition-transform hover:-translate-y-0.5"
              style={{ background: p.accent, color: onAccent }}
            >
              <Play className="h-4 w-4 fill-current" />
              <span className="font-pixel text-[11px] uppercase">Get it on Google Play</span>
            </a>
          )}
          {p.links.github && (
            <a
              href={p.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 text-sm text-paper/80 transition-colors hover:border-white/40 hover:text-paper"
            >
              <Github className="h-4 w-4" /> Source code
            </a>
          )}
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-4"
        >
          {[
            ["Role", p.role],
            ["Team", p.team],
            ["Timeline", p.year],
            ["Status", p.status],
          ].map(([k, v]) => (
            <div key={k} className="bg-ink-900 p-5">
              <dt className="font-pixel text-[9px] uppercase tracking-widest text-paper/40">{k}</dt>
              <dd className="mt-2 text-sm text-paper">{v}</dd>
            </div>
          ))}
        </motion.dl>
      </header>

      {/* COVER */}
      <div ref={heroRef} className="container relative mt-16 md:mt-24">
        <motion.div style={{ scale: coverScale, rotateX: coverRotate, transformPerspective: 1400 }} className="relative origin-top">
          {p.cover ? (
            <button className="block w-full text-left" onClick={() => p.gallery.length && setLb(-1)} data-cursor="Zoom" aria-label="Open screenshot">
              <ShotView shot={p.cover} url={p.links.live} priority />
            </button>
          ) : (
            <TerminalCover title="ml-lab — demo.py" lines={ML_LAB_LINES} className="aspect-[16/8] text-sm" />
          )}
          {p.phone && (
            <motion.div style={{ y: phoneY }} className="absolute -bottom-12 right-[4%] w-[22%] min-w-[120px] max-w-[240px]">
              <PhoneFrame src={p.phone.src} alt={p.phone.alt} />
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* METRICS */}
      {p.metrics.length > 0 && (
        <section className="container relative mt-24 md:mt-32">
          <div className={`grid gap-6 border-y border-white/[0.08] py-10 ${p.metrics.length >= 4 ? "grid-cols-2 md:grid-cols-4" : p.metrics.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
            {p.metrics.map((m, i) => (
              <Reveal key={m.label} delay={i * 0.08}>
                <p className="font-display text-3xl font-black md:text-5xl" style={{ color: p.accent }}>
                  <ScrambleText text={m.value} trigger="view" duration={900} />
                </p>
                <p className="mt-2 text-sm text-paper/55">{m.label}</p>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* BRIEF */}
      <section className="container relative mt-24 grid gap-12 md:mt-32 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="font-pixel text-[10px] uppercase tracking-[0.2em]" style={{ color: p.accent }}>
            Mission brief
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight text-paper md:text-4xl">
            <SplitWords text="The quest" />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 text-pretty leading-relaxed text-paper/65">{p.problem}</p>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <p className="text-pretty font-display text-xl font-medium leading-relaxed text-paper md:text-2xl">{p.summary}</p>
        </Reveal>
      </section>

      {/* FEATURES */}
      <section className="container relative mt-24 md:mt-32">
        <p className="font-pixel text-[10px] uppercase tracking-[0.2em]" style={{ color: p.accent }}>
          Abilities unlocked
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight text-paper md:text-4xl">
          <SplitWords text="What I built" />
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {p.features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: EASE }}
              className="panel group relative overflow-hidden rounded-2xl p-6 transition-colors hover:border-[color:var(--acc)]"
            >
              <span className="font-pixel text-xs" style={{ color: p.accent }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold leading-snug text-paper">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/60">{f.body}</p>
              <span className="absolute -bottom-10 -right-10 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40" style={{ background: p.accent }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      {p.gallery.length > 0 && (
        <section className="container relative mt-24 md:mt-32">
          <div className="flex items-end justify-between">
            <div>
              <p className="font-pixel text-[10px] uppercase tracking-[0.2em]" style={{ color: p.accent }}>
                Screenshots
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight text-paper md:text-4xl">
                <SplitWords text="Gameplay footage" />
              </h2>
            </div>
            <p className="hidden text-sm text-paper/40 md:block">Click to enlarge</p>
          </div>
          <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
            {p.gallery.map((g, i) => (
              <motion.button
                key={g.src + i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.07, ease: EASE }}
                onClick={() => {
                  setLb(i);
                  sfx("select");
                }}
                className={`block w-full break-inside-avoid text-left transition-transform duration-500 hover:-translate-y-1 ${g.frame === "mobile" ? "mx-auto max-w-[280px] px-6" : ""}`}
                data-cursor="Zoom"
                aria-label={`Enlarge: ${g.alt}`}
              >
                <ShotView shot={g} url={p.links.live} />
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {/* LOADOUT + STORY */}
      <section className="container relative mt-24 grid gap-12 md:mt-32 lg:grid-cols-2">
        <div>
          <p className="font-pixel text-[10px] uppercase tracking-[0.2em]" style={{ color: p.accent }}>
            Loadout
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-tight text-paper md:text-4xl">
            <SplitWords text="Tech stack" />
          </h2>
          <div className="mt-8 flex flex-wrap gap-2">
            {p.stack.map((s, i) => (
              <motion.span
                key={s}
                initial={{ opacity: 0, scale: 0.6 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 400, damping: 18, delay: i * 0.03 }}
                whileHover={{ y: -3 }}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-sm text-paper/80"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </div>
        {p.story && (
          <Reveal>
            <div className="relative rounded-3xl border border-white/[0.08] p-7 md:p-9" style={{ background: `linear-gradient(135deg, ${p.accent}18, transparent 60%)` }}>
              <p className="font-pixel text-[10px] uppercase tracking-[0.2em]" style={{ color: p.accent }}>
                Behind the scenes
              </p>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-paper/80">{p.story}</p>
            </div>
          </Reveal>
        )}
      </section>

      {/* NEXT LEVEL */}
      <section className="container relative mb-24 mt-28 md:mt-40">
        <div className="mb-4 flex items-center justify-between font-pixel text-[10px] uppercase text-paper/40">
          <Link href={`/projects/${prev.slug}`} className="flex items-center gap-2 hover:text-paper">
            <ArrowLeft className="h-3.5 w-3.5" /> {prev.title}
          </Link>
          <span>Next level</span>
        </div>
        <Link
          href={`/projects/${next.slug}`}
          className="group relative block overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900"
          data-cursor="Next"
          onMouseEnter={() => sfx("hover")}
        >
          <div className="absolute inset-0 opacity-30 transition-opacity duration-700 group-hover:opacity-60" style={{ background: `radial-gradient(80% 120% at 100% 50%, ${next.accent}, transparent 70%)` }} />
          <div className="relative grid items-center gap-8 p-8 md:grid-cols-[1fr_auto] md:p-12">
            <div>
              <p className="font-pixel text-[10px] uppercase text-paper/50">
                Level {String(((idx + 1) % PROJECTS.length) + 1).padStart(2, "0")} · {next.year}
              </p>
              <p className="mt-3 font-display text-[clamp(2.2rem,6vw,5rem)] font-black uppercase leading-[0.9] tracking-tight text-paper transition-transform duration-500 group-hover:translate-x-2">
                {next.title}
              </p>
              <p className="mt-3 max-w-xl text-paper/60">{next.tagline}</p>
            </div>
            <div className="flex items-center gap-6">
              {next.cover && (
                <div className="relative hidden h-36 w-56 overflow-hidden rounded-xl border border-white/10 md:block">
                  <Image src={next.cover.src} alt="" fill sizes="224px" className="object-cover object-top transition-transform duration-700 group-hover:scale-110" />
                </div>
              )}
              <span className="grid h-16 w-16 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-[-45deg]" style={{ background: next.accent, color: next.inkOnAccent ? "#07070B" : "#fff" }}>
                <ArrowRight className="h-6 w-6" />
              </span>
            </div>
          </div>
        </Link>
      </section>

      <Lightbox
        images={p.cover ? [{ src: p.cover.src, alt: p.cover.alt }, ...galleryImages] : galleryImages}
        index={lb === null ? null : p.cover ? lb + 1 : lb}
        onClose={() => setLb(null)}
        onIndex={(i) => setLb(p.cover ? i - 1 : i)}
      />
    </article>
  );
}
