import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Swords } from "lucide-react";
import { getProjectBySlug, getQuestBySlug, QUESTS } from "@/lib/data";
import { softGlow } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

const TYPE_COLOR: Record<string, string> = {
  "Main quest": "#C8FF2E",
  Founder: "#FF4D8D",
  "Side quest": "#3DD6FF",
  Guild: "#A98BFF",
};

export function generateStaticParams() {
  return QUESTS.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const q = getQuestBySlug(slug);
  if (!q) return {};
  return { title: `${q.role} · ${q.org}`, description: q.summary };
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const q = getQuestBySlug(slug);
  if (!q) notFound();
  const color = TYPE_COLOR[q.type];

  return (
    <article className="relative overflow-hidden pb-28 pt-28 md:pt-36">
      <div className="pointer-events-none absolute left-[-440px] top-[-440px] h-[1120px] w-[1120px] opacity-[0.17]" style={{ background: softGlow(color) }} />
      <div className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-[80vh] opacity-50 mask-fade-b" />
      <div className="container relative max-w-4xl">
        <Link href="/#quests" className="group inline-flex items-center gap-2 font-pixel text-[10px] uppercase text-paper/60 hover:text-paper">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Quest log
        </Link>
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <span className="rounded px-2.5 py-1 font-pixel text-[10px] uppercase text-ink" style={{ background: color }}>
            {q.type}
          </span>
          <span className="font-mono text-xs text-paper/50">{q.period}</span>
        </div>
        <h1 className="mt-6 font-display text-[clamp(2.2rem,6vw,4.5rem)] font-black uppercase leading-[0.95] tracking-tight text-paper">{q.role}</h1>
        <p className="mt-3 text-xl text-paper/60">{q.org}</p>
        <p className="mt-10 text-pretty font-display text-xl leading-relaxed text-paper md:text-2xl">{q.summary}</p>

        <h2 className="mt-14 font-pixel text-[10px] uppercase tracking-[0.2em]" style={{ color }}>
          Loot
        </h2>
        <ul className="mt-5 space-y-4">
          {q.loot.map((l) => (
            <li key={l} className="panel flex gap-4 rounded-2xl p-5 text-paper/80">
              <Swords className="mt-0.5 h-5 w-5 shrink-0" style={{ color }} />
              <span className="leading-relaxed">{l}</span>
            </li>
          ))}
        </ul>

        {q.images && q.images.length > 0 && (
          <>
            <h2 className="mt-14 font-pixel text-[10px] uppercase tracking-[0.2em]" style={{ color }}>
              Evidence
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {q.images.map((img) => (
                <figure key={img.src} className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900">
                  <div className="relative aspect-[4/3]">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="p-3 text-xs text-paper/55">{img.alt}</figcaption>
                </figure>
              ))}
            </div>
          </>
        )}

        {q.projects && q.projects.length > 0 && (
          <>
            <h2 className="mt-14 font-pixel text-[10px] uppercase tracking-[0.2em]" style={{ color }}>
              Levels from this quest
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {q.projects.map((s) => {
                const p = getProjectBySlug(s);
                if (!p) return null;
                return (
                  <Link key={s} href={`/projects/${s}`} className="group overflow-hidden rounded-2xl border border-white/10 bg-ink-900 transition-colors hover:border-white/30">
                    {p.cover && (
                      <div className="relative aspect-[16/9] overflow-hidden">
                        <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                      </div>
                    )}
                    <div className="p-4">
                      <p className="font-display text-lg font-bold text-paper">{p.title}</p>
                      <p className="mt-1 text-sm text-paper/55">{p.tagline}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </div>
    </article>
  );
}
