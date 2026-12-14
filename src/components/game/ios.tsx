"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AchievementIcon } from "./achievement-icon";

/** iOS-style app icon (squircle-ish corner radius). */
export function AppIcon({
  size = 40,
  from = "#D8FF5C",
  to = "#7FD600",
  className,
  children,
}: {
  size?: number;
  from?: string;
  to?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn("relative grid shrink-0 place-items-center overflow-hidden text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_12px_-4px_rgba(0,0,0,0.6)]", className)}
      style={{ width: size, height: size, borderRadius: size * 0.2237, background: `linear-gradient(160deg, ${from}, ${to})` }}
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
      <span className="relative">{children}</span>
    </span>
  );
}

/** Circular Game Center-style badge with a progress ring. */
export function BadgeRing({ id, done, size = 44 }: { id: string; done: boolean; size?: number }) {
  const r = size / 2 - 2.5;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#gc-ring)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: done ? 0 : c }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="gc-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C8FF2E" />
            <stop offset="50%" stopColor="#3DD6FF" />
            <stop offset="100%" stopColor="#FF4D8D" />
          </linearGradient>
        </defs>
      </svg>
      <span
        className={cn(
          "grid place-items-center rounded-full",
          done ? "bg-gradient-to-br from-[#2a2f12] to-[#141418] text-xp" : "bg-white/[0.06] text-white/30"
        )}
        style={{ width: size - 10, height: size - 10 }}
      >
        <AchievementIcon id={done ? id : "lock"} className="h-4 w-4" />
      </span>
    </span>
  );
}

export type BannerData =
  | { kind: "achievement"; title: string; desc: string; id: string }
  | { kind: "complete" }
  | { kind: "welcome"; count: number; total: number };

/** Notification banner styled after iOS Game Center. */
export function GameCenterBanner({ data, onDismiss }: { data: BannerData; onDismiss: () => void }) {
  return (
    <motion.div
      layout
      initial={{ y: -110, opacity: 0, scale: 0.94 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: -110, opacity: 0, scale: 0.94 }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.6, bottom: 0.1 }}
      onDragEnd={(_, info) => info.offset.y < -24 && onDismiss()}
      onClick={onDismiss}
      role="status"
      className="pointer-events-auto flex w-[min(92vw,380px)] cursor-pointer select-none items-center gap-3 rounded-[24px] border border-white/10 bg-[rgba(32,32,38,0.72)] px-3.5 py-3 font-ios shadow-[0_22px_50px_-14px_rgba(0,0,0,0.8)] backdrop-blur-2xl backdrop-saturate-150"
    >
      {data.kind === "welcome" ? (
        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-xp/70">
          <Image src="/work/profile/formal-pens.webp" alt="" fill sizes="40px" className="object-cover object-top" />
        </span>
      ) : (
        <AppIcon size={40} from={data.kind === "complete" ? "#FFD66B" : "#D8FF5C"} to={data.kind === "complete" ? "#FF9F1C" : "#6FC400"}>
          <AchievementIcon id={data.kind === "complete" ? "complete" : data.id} className="h-5 w-5" />
        </AppIcon>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-[13px] font-semibold text-white">
            {data.kind === "welcome" ? "Welcome back, Player Two" : data.kind === "complete" ? "All achievements earned" : "Achievement Unlocked"}
          </p>
          <span className="shrink-0 text-[11px] text-white/40">now</span>
        </div>
        <p className="truncate text-[13px] leading-snug text-white/70">
          {data.kind === "welcome"
            ? `${data.count} of ${data.total} achievements · ${data.count * 100} XP`
            : data.kind === "complete"
              ? "100% complete. Thanks for playing!"
              : `${data.title} · ${data.desc}`}
        </p>
      </div>
      {data.kind === "achievement" && <span className="shrink-0 rounded-full bg-xp/15 px-2 py-0.5 text-[11px] font-semibold text-xp">+100</span>}
    </motion.div>
  );
}
