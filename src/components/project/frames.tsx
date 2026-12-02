import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Shot } from "@/lib/data";

export function BrowserFrame({
  src,
  alt,
  url,
  className,
  priority,
  sizes = "(min-width: 1024px) 60vw, 100vw",
}: {
  src: string;
  alt: string;
  url?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-white/10 bg-ink-800 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]", className)}>
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        {url ? (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-white/[0.05] px-3 py-0.5 font-mono text-[10px] text-paper/45">
            {url.replace(/^https?:\/\//, "")}
          </span>
        ) : null}
      </div>
      <div className="relative">
        <Image src={src} alt={alt} width={1440} height={900} sizes={sizes} priority={priority} className="h-auto w-full" />
      </div>
    </div>
  );
}

export function PhoneFrame({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 18vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={cn("relative rounded-[2.2rem] border border-white/15 bg-[#0c0c12] p-[7px] shadow-[0_40px_90px_-25px_rgba(0,0,0,0.95)]", className)}>
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.75rem] bg-ink">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
        <span className="absolute left-1/2 top-2 h-[18px] w-[30%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

export function PlainShot({ src, alt, className, sizes = "(min-width: 1024px) 60vw, 100vw", priority }: { src: string; alt: string; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-white/10 bg-ink-800", className)}>
      <Image src={src} alt={alt} width={1600} height={1000} sizes={sizes} priority={priority} className="h-auto w-full" />
    </div>
  );
}

export function ShotView({ shot, url, className, priority }: { shot: Shot; url?: string; className?: string; priority?: boolean }) {
  if (shot.frame === "mobile") return <PhoneFrame src={shot.src} alt={shot.alt} className={className} />;
  if (shot.frame === "desktop") return <BrowserFrame src={shot.src} alt={shot.alt} url={url} className={className} priority={priority} />;
  return <PlainShot src={shot.src} alt={shot.alt} className={className} priority={priority} />;
}

/** Generated cover for projects without screenshots. */
export function TerminalCover({ title, lines, className }: { title: string; lines: string[]; className?: string }) {
  return (
    <div className={cn("relative flex aspect-[16/10] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#08080c] p-5 font-mono text-[11px] leading-relaxed text-paper/70", className)}>
      <div className="mb-3 flex items-center gap-2 text-paper/40">
        <span className="h-2 w-2 rounded-full bg-xp" /> {title}
      </div>
      {lines.map((l, i) => (
        <p key={i} className={l.startsWith("$") ? "text-xp" : ""}>
          {l}
        </p>
      ))}
      <span className="mt-1 inline-block h-3 w-2 animate-blink bg-xp" />
      <div className="dot-bg pointer-events-none absolute inset-0 opacity-40" />
    </div>
  );
}

export const ML_LAB_LINES = [
  "$ python demo.py",
  "[1] Find-S        [5] Decision Tree ID3",
  "[2] Bayes · HMAP  [6] kNN + validation",
  "[3] Conditional   [7] Clustering",
  "[4] Naive Bayes   [8] JST seven-segment",
  "> 5",
  "Entropy(S) = 0.940 · Gain(Outlook) = 0.246",
  "Root → Outlook ✓",
];
