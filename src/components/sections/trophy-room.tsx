"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Award, ExternalLink, Images, Medal, Trophy as TrophyIcon } from "lucide-react";
import { INVENTORY, TROPHIES, type Item, type Trophy } from "@/lib/data";
import { Counter, SectionHeading } from "@/components/fx/motion";
import { Lightbox, type LightboxImage } from "@/components/fx/lightbox";
import { useGame } from "@/components/game/game-provider";

const TIER = {
  gold: { color: "#FFB938", label: "Gold", Icon: TrophyIcon },
  silver: { color: "#D7DCE5", label: "Silver", Icon: Medal },
  bronze: { color: "#E0915A", label: "Bronze", Icon: Award },
};

const RARITY = {
  legendary: { color: "#FFB938", label: "Legendary" },
  epic: { color: "#A98BFF", label: "Epic" },
  rare: { color: "#3DD6FF", label: "Rare" },
};

export function TrophyRoom() {
  const [lb, setLb] = useState<{ images: LightboxImage[]; index: number } | null>(null);
  const { unlock, sfx } = useGame();

  const openEvidence = (t: Trophy) => {
    if (!t.images?.length) return;
    setLb({ images: t.images, index: 0 });
    unlock("trophy");
    sfx("select");
  };

  return (
    <section id="trophies" className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading index="04" kicker="Trophy room" title="Achievements" sub="Competitions, funding and certifications, with the evidence behind them." />

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {TROPHIES.map((t, i) => (
            <TrophyCard key={t.id} trophy={t} index={i} onOpen={() => openEvidence(t)} />
          ))}
        </div>

        {/* Inventory */}
        <div className="mt-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-pixel text-[10px] uppercase tracking-[0.2em] text-xp">Inventory</p>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-paper md:text-3xl">Certificates & stats</h3>
            </div>
            <p className="hidden text-sm text-paper/40 md:block">Hover an item to inspect it</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {INVENTORY.map((it, i) => (
              <InventorySlot key={it.name} item={it} index={i} />
            ))}
          </div>
        </div>
      </div>
      <Lightbox images={lb?.images ?? []} index={lb ? lb.index : null} onClose={() => setLb(null)} onIndex={(index) => setLb((l) => (l ? { ...l, index } : l))} />
    </section>
  );
}

function TrophyCard({ trophy: t, index, onOpen }: { trophy: Trophy; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 20 });
  const [shine, setShine] = useState({ x: 50, y: 50 });
  const tier = TIER[t.tier];
  const clickable = !!t.images?.length;
  const isGrant = t.id === "grant";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        ry.set((x - 0.5) * 8);
        rx.set(-(y - 0.5) * 8);
        setShine({ x: x * 100, y: y * 100 });
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      onClick={clickable ? onOpen : undefined}
      onKeyDown={(e) => clickable && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen())}
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      data-cursor={clickable ? "Inspect" : undefined}
      className={`group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900 ${
        t.big ? "min-h-[420px] md:col-span-2 lg:row-span-2" : "min-h-[200px]"
      } ${isGrant ? "md:col-span-2" : ""} ${isGrant || t.id === "ctf" || t.id === "design" ? "lg:col-span-2" : ""}`}
    >
      {t.big && t.images?.[0] && (
        <>
          <Image src={t.images[0].src} alt={t.images[0].alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover opacity-60 transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
        </>
      )}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, ${tier.color}22, transparent 50%)` }}
      />
      <div className="relative flex h-full flex-col p-6 md:p-7">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 rounded-full px-2.5 py-1 font-pixel text-[9px] uppercase" style={{ background: `${tier.color}22`, color: tier.color }}>
            <tier.Icon className="h-3.5 w-3.5" /> {tier.label}
          </span>
          <span className="font-mono text-xs text-paper/40">{t.date}</span>
        </div>
        <div className="mt-auto pt-10">
          {isGrant && (
            <p className="font-display text-5xl font-black md:text-6xl" style={{ color: tier.color }}>
              <Counter value={116.7} prefix="Rp" suffix="M" decimals={1} />
            </p>
          )}
          <h3 className={`font-display font-bold leading-tight text-paper ${t.big ? "text-3xl md:text-4xl" : "mt-2 text-lg"}`}>{t.title}</h3>
          <p className="mt-1 text-sm text-paper/55">{t.subtitle}</p>
          {(t.big || isGrant) && <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-paper/70">{t.body}</p>}
          {clickable && (
            <span className="mt-5 inline-flex items-center gap-2 font-pixel text-[10px] uppercase text-paper/60 transition-colors group-hover:text-xp">
              <Images className="h-3.5 w-3.5" /> View evidence ({t.images!.length})
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function InventorySlot({ item, index }: { item: Item; index: number }) {
  const r = RARITY[item.rarity];
  const { sfx } = useGame();
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative"
      onMouseEnter={() => {
        setOpen(true);
        sfx("hover");
      }}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-expanded={open}
        className="relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-2 bg-ink-900 transition-transform duration-300 group-hover:-translate-y-1"
        style={{ borderColor: `${r.color}55`, boxShadow: open ? `0 0 30px -6px ${r.color}, inset 0 0 30px -10px ${r.color}` : undefined }}
      >
        <div className="dot-bg absolute inset-0 opacity-40" />
        <span className="relative font-pixel text-3xl md:text-4xl" style={{ color: r.color, textShadow: `0 0 18px ${r.color}88` }}>
          {item.glyph}
        </span>
        <span className="relative mt-3 px-2 text-center text-[11px] leading-tight text-paper/70 md:text-xs">{item.name}</span>
        <span className="absolute left-2 top-2 font-pixel text-[8px] uppercase" style={{ color: r.color }}>
          {r.label}
        </span>
      </button>
      <motion.div
        initial={false}
        animate={{ opacity: open ? 1 : 0, y: open ? 0 : 8, pointerEvents: open ? "auto" : "none" }}
        transition={{ duration: 0.18 }}
        className="absolute inset-x-0 top-full z-20 mt-2 rounded-xl border bg-ink-800/95 p-3 text-xs shadow-xl backdrop-blur"
        style={{ borderColor: `${r.color}55` }}
        role="tooltip"
      >
        <p className="font-semibold text-paper">{item.name}</p>
        <p className="text-paper/55">
          {item.issuer}
          {item.year ? ` · ${item.year}` : ""}
        </p>
        {item.note && <p className="mt-1.5 text-paper/70">{item.note}</p>}
        {item.url && (
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xp hover:underline">
            Verify <ExternalLink className="h-3 w-3" />
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}
