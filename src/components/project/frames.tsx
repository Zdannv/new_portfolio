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
