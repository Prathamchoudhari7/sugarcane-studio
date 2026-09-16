"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Aperture } from "lucide-react";

// Plays once per tab session — a camera aperture that iris-closes over the
// stage, counts the load in, then iris-opens back out onto the real page.
export default function Preloader() {
  // `loading` defaults to true, matching the very first client paint
  // (before this effect has had a chance to run) — so there's nothing to
  // reconcile against the server render, and no separate "mounted" flag
  // is needed just to avoid a hydration mismatch.
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Already seen it this tab session (or the visitor prefers reduced
    // motion) — resolve on the very next frame instead of the site's usual
    // 2s count, rather than special-casing a separate setState-on-mount.
    const skip = !!sessionStorage.getItem("sc-intro-played") || !!reduceMotion;

    if (!skip) {
      document.body.style.overflow = "hidden";
    }

    const DURATION = skip ? 0 : 2000;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = DURATION === 0 ? 100 : Math.min(100, Math.round((elapsed / DURATION) * 100));
      setProgress(pct);

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("sc-intro-played", "1");
        window.setTimeout(() => {
          setLoading(false);
          document.body.style.overflow = "";
        }, skip ? 0 : 350);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ clipPath: "circle(150% at 50% 50%)" }}
          exit={{ clipPath: "circle(0% at 50% 50%)" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9000] flex flex-col items-center justify-center gap-8 bg-ink"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
          >
            <Aperture size={56} strokeWidth={1.1} className="text-gold" />
          </motion.div>

          <div className="flex flex-col items-center gap-4">
            <span className="font-display text-5xl font-light tabular-nums text-cream">
              {progress}
              <span className="text-gold">%</span>
            </span>

            <div className="h-[1.5px] w-40 overflow-hidden rounded-full bg-cream/10">
              <div
                className="h-full bg-gold transition-[width] duration-150 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-gold-muted">
              Sugarcane Films &amp; Studios
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
