"use client";

import { motion } from "framer-motion";
import { Counter, EASE } from "@/components/fx/motion";
import { PROFILE, STATS } from "@/lib/data";

export function Stats() {
  return (
    <section id="stats" className="relative py-24 md:py-32">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <p className="font-pixel text-xs uppercase tracking-[0.2em] text-xp">00 · Character stats</p>
            <p className="mt-5 max-w-xl text-pretty font-display text-xl font-medium leading-snug text-paper md:text-[1.6rem]">
              {PROFILE.summary}
            </p>
            <p className="mt-6 text-sm text-paper/50">
              D4 Informatics Engineering at PENS · GPA 3.75 / 4.00 · 4th year
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30, rotateX: -30 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                className={`panel group relative overflow-hidden rounded-2xl p-5 ${i === 0 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-xp/0 blur-2xl transition-colors duration-500 group-hover:bg-xp/25" />
                <p className="font-display text-3xl font-black text-paper md:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} prefix={s.prefix} decimals={s.decimals ?? 0} />
                </p>
                <p className="mt-2 font-pixel text-[10px] uppercase tracking-wider text-xp">{s.label}</p>
                <p className="mt-1 text-xs text-paper/45">{s.hint}</p>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.45, ease: EASE }}
              className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-xp p-5 text-ink"
            >
              <p className="font-pixel text-[10px] uppercase">Current quest</p>
              <p className="mt-3 font-display text-lg font-bold leading-tight">Growing ADIBASA with a government development grant</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
