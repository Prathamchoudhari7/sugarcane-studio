"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], .cursor-pointer, .cursor-zoom-in';

function subscribeFinePointer(callback: () => void) {
  const mq = window.matchMedia(FINE_POINTER_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

// A little sugarcane stalk instead of a plain dot — a stem, three node
// ticks, and two fanned leaves at the top, tilted like it's leaning in
// the wind. Colors are hardcoded (brand hex, not Tailwind classes) since
// this is raw SVG, not a styled element.
function SugarcaneCursorIcon() {
  return (
    <svg
      width="22"
      height="27"
      viewBox="0 0 24 27"
      fill="none"
      style={{ filter: "drop-shadow(0 1px 3px rgba(18,25,13,0.4))" }}
    >
      {/* leaves */}
      <path d="M12 9 C 8 6 4 5 1 6 C 4 8 8 9 12 11 Z" fill="#527a3d" />
      <path d="M12 9 C 16 6 20 5 23 6 C 20 8 16 9 12 11 Z" fill="#527a3d" />
      {/* stalk */}
      <rect x="10.5" y="8" width="3" height="17" rx="1.5" fill="#f4d03e" />
      {/* node ticks */}
      <line x1="9" y1="12.5" x2="15" y2="12.5" stroke="#c4a10c" strokeWidth="1" />
      <line x1="9" y1="17" x2="15" y2="17" stroke="#c4a10c" strokeWidth="1" />
      <line x1="9" y1="21.5" x2="15" y2="21.5" stroke="#c4a10c" strokeWidth="1" />
    </svg>
  );
}

// A tilted sugarcane stalk tracks the pointer exactly; a difference-blended
// ring trails behind it and blooms open over anything clickable — works on
// both the dark "stage" and cream "gallery" sections without a contrast
// fix-up, since mix-blend-mode: difference inverts against whatever sits
// under it.
export default function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot
  );
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 300, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let pendingTarget: EventTarget | null = null;

    const move = (e: MouseEvent) => {
      // Cheap, every event: just move the dot.
      x.set(e.clientX);
      y.set(e.clientY);
      pendingTarget = e.target;

      // The hover-target lookup used to run getComputedStyle() on every
      // single mousemove, which forces a synchronous style recalc — real
      // main-thread cost, and enough of it to visibly compete with scroll
      // rendering. Coalesce it to once per animation frame instead, and
      // match via a plain selector (no style computation at all).
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          const el = pendingTarget as HTMLElement | null;
          const isInteractive = !!el?.closest(INTERACTIVE_SELECTOR);
          setHovering((prev) => (prev === isInteractive ? prev : isInteractive));
        });
      }
    };

    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        animate={{ scale: hovering ? 1.35 : 1, rotate: hovering ? 8 : -12 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      >
        <SugarcaneCursorIcon />
      </motion.div>
      <motion.div
        aria-hidden
        animate={{ width: hovering ? 60 : 32, height: hovering ? 60 : 32 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border border-cream mix-blend-difference"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
      />
    </>
  );
}
