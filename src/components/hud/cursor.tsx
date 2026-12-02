"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

/** Pixel crosshair cursor. Elements can set data-cursor="Label" to show a label. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const t = e.target as HTMLElement | null;
      const labelled = t?.closest<HTMLElement>("[data-cursor]");
      setLabel(labelled?.dataset.cursor || null);
      setHovering(!!t?.closest("a, button, [role='button'], input, textarea, select, label, [data-cursor]"));
    };
    const leave = () => setHidden(true);
    const pdown = () => setDown(true);
    const pup = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", pdown);
    window.addEventListener("pointerup", pup);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", pdown);
      window.removeEventListener("pointerup", pup);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[1000]" aria-hidden style={{ opacity: hidden ? 0 : 1 }}>
      {/* trailing frame */}
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2"
          animate={{
            width: label ? 92 : hovering ? 46 : 30,
            height: label ? 92 : hovering ? 46 : 30,
            rotate: hovering ? 45 : 0,
            scale: down ? 0.82 : 1,
          }}
          transition={{ type: "spring", stiffness: 380, damping: 26 }}
        >
          <div
            className="relative h-full w-full"
            style={{
              borderRadius: label ? "999px" : "4px",
              background: label ? "var(--xp)" : "transparent",
              border: label ? "none" : "1.5px solid rgba(200,255,46,0.7)",
              transition: "border-radius .25s, background .25s",
            }}
          >
            {!label && (
              <>
                <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 bg-xp" />
                <span className="absolute -right-[3px] -top-[3px] h-1.5 w-1.5 bg-xp" />
                <span className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 bg-xp" />
                <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 bg-xp" />
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
      {/* label */}
      <motion.div className="absolute left-0 top-0" style={{ x: rx, y: ry }}>
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-pixel text-[11px] uppercase text-ink"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
      {/* exact dot */}
      <motion.div className="absolute left-0 top-0" style={{ x, y }}>
        <div className="h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 bg-xp" style={{ opacity: label ? 0 : 1 }} />
      </motion.div>
    </div>
  );
}
