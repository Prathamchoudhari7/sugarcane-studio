"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Aperture } from "lucide-react";

const AF_BRACKETS = [
  "top-0 left-0 border-t-2 border-l-2",
  "top-0 right-0 border-t-2 border-r-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
];

const AUDIO_BARS = [
  { peak: "90%", duration: 1.1 },
  { peak: "60%", duration: 1.35 },
  { peak: "100%", duration: 0.95 },
  { peak: "45%", duration: 1.2 },
  { peak: "75%", duration: 1.5 },
];

// Plays once per tab session. Built as an actual camera/camcorder
// viewfinder HUD — rule-of-thirds grid, blinking REC, autofocus brackets
// that lock on completion, exposure readout, running timecode, battery
// and audio meter — rather than a single spinning icon, then hands off
// to the real page with a shutter flash and an iris-close wipe.
export default function Preloader() {
  // `loading` defaults to true, matching the very first client paint
  // (before this effect has had a chance to run) — so there's nothing to
  // reconcile against the server render, and no separate "mounted" flag
  // is needed just to avoid a hydration mismatch.
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [flash, setFlash] = useState(false);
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
        if (!skip) setFlash(true); // the shutter fires, focus locks
        window.setTimeout(() => {
          setLoading(false);
          document.body.style.overflow = "";
        }, skip ? 0 : 350);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  // Fake running timecode, derived from progress across the ~2s load.
  const clipSeconds = (progress / 100) * 2;
  const tcSecs = Math.floor(clipSeconds);
  const tcFrames = Math.floor((clipSeconds - tcSecs) * 24);
  const timecode = `00:00:0${tcSecs}:${String(tcFrames).padStart(2, "0")}`;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ clipPath: "circle(150% at 50% 50%)" }}
          exit={{ clipPath: "circle(0% at 50% 50%)" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9000] overflow-hidden bg-ink"
        >
          {/* RULE-OF-THIRDS GRID */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-1/3 top-0 h-full w-px bg-cream/[0.07]" />
            <div className="absolute left-2/3 top-0 h-full w-px bg-cream/[0.07]" />
            <div className="absolute top-1/3 left-0 w-full h-px bg-cream/[0.07]" />
            <div className="absolute top-2/3 left-0 w-full h-px bg-cream/[0.07]" />
          </div>

          {/* REC INDICATOR */}
          <div className="absolute top-6 left-6 flex items-center gap-2 sm:top-10 sm:left-10">
            <motion.span
              animate={{ opacity: [1, 0.25, 1] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              className="h-2 w-2 rounded-full bg-red-500"
            />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cream/70">
              Rec
            </span>
          </div>

          {/* RESOLUTION + BATTERY */}
          <div className="absolute top-6 right-6 hidden items-center gap-3 sm:top-10 sm:right-10 sm:flex">
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-cream/40">
              4K · 24fps
            </span>
            <div className="relative h-3 w-6 rounded-[2px] border border-cream/40">
              <div className="absolute -right-[3px] top-1/2 h-1.5 w-[2px] -translate-y-1/2 bg-cream/40" />
              <div
                className="h-full bg-gold transition-[width] duration-150 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* EXPOSURE READOUT */}
          <span className="absolute bottom-6 left-6 hidden text-[9px] font-medium uppercase tracking-[0.25em] text-cream/40 tabular-nums sm:bottom-10 sm:left-10 sm:block">
            F/2.8 · 1/125 · ISO 100
          </span>

          {/* AUDIO METER */}
          <div className="absolute bottom-6 right-6 hidden h-4 items-end gap-[3px] sm:bottom-10 sm:right-10 sm:flex">
            {AUDIO_BARS.map((bar, i) => (
              <motion.span
                key={i}
                animate={{ height: ["25%", bar.peak, "40%", bar.peak, "25%"] }}
                transition={{ duration: bar.duration, repeat: Infinity, ease: "easeInOut" }}
                className="w-[2px] rounded-full bg-gold-muted"
              />
            ))}
          </div>

          {/* CENTER — AUTOFOCUS BOX */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-7">
            <div className="relative flex h-24 w-24 items-center justify-center">
              {AF_BRACKETS.map((pos) => (
                <div
                  key={pos}
                  className={`absolute h-5 w-5 transition-colors duration-300 ${pos} ${
                    flash ? "border-gold" : "border-cream/50"
                  }`}
                />
              ))}

              <motion.div
                animate={{ rotate: 360, scale: [1, 0.82, 1.08, 1] }}
                transition={{
                  rotate: { duration: 3.2, repeat: Infinity, ease: "linear" },
                  scale: { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <Aperture size={44} strokeWidth={1.1} className="text-gold" />
              </motion.div>
            </div>

            <div className="flex flex-col items-center gap-3">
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

              <span className="text-[9px] font-medium tracking-[0.3em] text-cream/30 tabular-nums">
                {timecode}
              </span>
            </div>
          </div>

          {/* SHUTTER FLASH */}
          {flash && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.4, times: [0, 0.2, 1], ease: "easeOut" }}
              className="pointer-events-none absolute inset-0 bg-cream"
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
