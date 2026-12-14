import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * A soft glow that looks like a heavily blurred disc (`filter: blur(...)`) but is
 * just a radial gradient, so it costs nothing to scroll past. `color` is #rrggbb.
 */
export function softGlow(color: string) {
  return `radial-gradient(closest-side, ${color} 0%, ${color}94 50%, ${color}30 75%, ${color}00 100%)`;
}
