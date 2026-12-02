"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Module-level flag: the very first mount is the initial page load (covered by
// the boot screen), every later mount is a client-side navigation.
let firstMount = true;

const COLS = 10;
const ROWS = 6;

export default function Template({ children }: { children: React.ReactNode }) {
  const [wipe] = useState(() => !firstMount);
  const [done, setDone] = useState(!wipe);

  useEffect(() => {
    firstMount = false;
    if (!wipe) return;
    const t = window.setTimeout(() => setDone(true), 900);
    return () => window.clearTimeout(t);
  }, [wipe]);

  return (
    <>
      {children}
      {wipe && !done && (
        <div
          className="pointer-events-none fixed inset-0 z-[150] grid"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
          aria-hidden
        >
          {Array.from({ length: COLS * ROWS }).map((_, i) => {
            const c = i % COLS;
            const r = Math.floor(i / COLS);
            const delay = (c + r) * 0.025 + Math.random() * 0.05;
            return (
              <motion.div
                key={i}
                className="bg-xp"
                initial={{ scale: 1.02, opacity: 1 }}
                animate={{ scale: 0, opacity: 0.6 }}
                transition={{ duration: 0.35, delay, ease: [0.65, 0, 0.35, 1] }}
              />
            );
          })}
        </div>
      )}
    </>
  );
}
